/**
 * Fit Health - Payment Gateway & Membership Verification Code Service
 * Integrates official Razorpay SDK with server-side signature & payment API verification,
 * Cash desk collection tracking, idempotent Firestore persistence, and code generation.
 */

require('../config/envLoader');
const crypto = require('crypto');
const Razorpay = require('razorpay');
const db = require('../data/dbStorage');
const { getFirestore } = require('../config/firebase');

let injectedTestClient = null;

const setTestGatewayClient = (client) => {
  injectedTestClient = client;
};

const getRazorpayKeyId = () => (process.env.RAZORPAY_KEY_ID || '').trim() || null;
const getRazorpayKeySecret = () => (process.env.RAZORPAY_KEY_SECRET || '').trim() || null;
const getRazorpayWebhookSecret = () => (process.env.RAZORPAY_WEBHOOK_SECRET || '').trim() || null;

const isRazorpayConfigured = () => {
  if (injectedTestClient) return true;
  return Boolean(getRazorpayKeyId() && getRazorpayKeySecret());
};

const getRazorpayClient = () => {
  if (injectedTestClient) return injectedTestClient;
  const keyId = getRazorpayKeyId();
  const keySecret = getRazorpayKeySecret();
  if (!keyId || !keySecret) {
    return null;
  }
  return new Razorpay({
    key_id: keyId,
    key_secret: keySecret
  });
};

/**
 * Generates a unique 6-digit membership verification code (FH-MEM-XXXXXX).
 */
const generateMembershipVerificationCode = () => {
  const pendingList = db.getCollection('pendingMembers') || [];
  const membersList = db.getCollection('gymMembers') || [];

  for (let i = 0; i < 30; i++) {
    const code = `FH-MEM-${crypto.randomInt(100000, 1000000)}`;
    const collision =
      pendingList.some(p => (p.verificationCode || '').toUpperCase() === code) ||
      membersList.some(m => (m.verificationCode || '').toUpperCase() === code);
    if (!collision) return code;
  }
  return `FH-MEM-${String(Date.now()).slice(-6)}`;
};

/**
 * Creates a Razorpay Order strictly using server-computed INR amount.
 */
const createRazorpayOrder = async ({ amountInInr, receipt, notes = {} }) => {
  const client = getRazorpayClient();
  if (!client) {
    throw new Error('Razorpay API keys (RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET) are not configured.');
  }

  const amountPaise = Math.round(Number(amountInInr) * 100);
  if (isNaN(amountPaise) || amountPaise <= 0) {
    throw new Error('Online payment requires an amount greater than ₹0.');
  }

  const order = await client.orders.create({
    amount: amountPaise,
    currency: 'INR',
    receipt: String(receipt).slice(0, 40),
    payment_capture: 1,
    notes
  });

  return order;
};

/**
 * Verifies Razorpay Checkout signature using HMAC-SHA256.
 */
const verifyRazorpaySignature = ({ orderId, paymentId, signature }) => {
  const secret = injectedTestClient?.keySecret || getRazorpayKeySecret();
  if (!secret || !orderId || !paymentId || !signature) return false;

  const expected = crypto
    .createHmac('sha256', secret)
    .update(`${orderId}|${paymentId}`)
    .digest('hex');

  try {
    const bufA = Buffer.from(String(expected), 'hex');
    const bufB = Buffer.from(String(signature).trim(), 'hex');
    if (bufA.length !== bufB.length) return false;
    return crypto.timingSafeEqual(bufA, bufB);
  } catch {
    return false;
  }
};

/**
 * Verifies Razorpay webhook HMAC-SHA256 signature against raw request body.
 */
const verifyRazorpayWebhookSignature = (rawBody, signature) => {
  const webhookSecret = injectedTestClient?.webhookSecret || getRazorpayWebhookSecret();
  if (!webhookSecret || !rawBody || !signature) return false;

  const expected = crypto
    .createHmac('sha256', webhookSecret)
    .update(rawBody)
    .digest('hex');

  try {
    const bufA = Buffer.from(String(expected), 'hex');
    const bufB = Buffer.from(String(signature).trim(), 'hex');
    if (bufA.length !== bufB.length) return false;
    return crypto.timingSafeEqual(bufA, bufB);
  } catch {
    return false;
  }
};

/**
 * Formats reliable gateway payment details without guessing or fabricating bank names.
 */
const extractReliableGatewayDetails = (payment) => {
  if (!payment || typeof payment !== 'object') {
    return {
      gateway: 'Razorpay',
      paymentMethod: 'online',
      methodLabel: 'Online (Razorpay)',
      bankName: null,
      vpa: null,
      cardNetwork: null,
      cardLast4: null,
      wallet: null
    };
  }

  const rawMethod = payment.method ? String(payment.method).toLowerCase() : 'online';
  // Extract bank ONLY when Razorpay explicitly returns a reliable bank field
  const reliableBank = payment.bank ? String(payment.bank).trim() : null;
  const vpa = payment.vpa ? String(payment.vpa).trim() : null;
  const wallet = payment.wallet ? String(payment.wallet).trim() : null;
  const cardNetwork = payment.card?.network ? String(payment.card.network).trim() : null;
  const cardType = payment.card?.type ? String(payment.card.type).trim() : null;
  const cardIssuer = payment.card?.issuer ? String(payment.card.issuer).trim() : null;
  const cardLast4 = payment.card?.last4 ? String(payment.card.last4).trim() : null;

  let methodLabel = rawMethod.toUpperCase();
  if (rawMethod === 'upi') {
    methodLabel = vpa ? `UPI (${vpa})` : 'UPI';
  } else if (rawMethod === 'netbanking') {
    methodLabel = reliableBank ? `Net Banking (${reliableBank})` : 'Net Banking';
  } else if (rawMethod === 'card') {
    const parts = [cardNetwork, cardType ? `${cardType} card` : 'Card', cardLast4 ? `•••• ${cardLast4}` : null].filter(Boolean);
    methodLabel = parts.join(' ');
  } else if (rawMethod === 'wallet') {
    methodLabel = wallet ? `Wallet (${wallet})` : 'Wallet';
  }

  return {
    gateway: 'Razorpay',
    paymentMethod: rawMethod,
    methodLabel,
    bankName: reliableBank || cardIssuer || null,
    vpa,
    cardNetwork,
    cardLast4,
    wallet
  };
};

/**
 * Fetches order & payment status directly from Razorpay API and validates amount, order binding, and captured status.
 */
const fetchAndConfirmRazorpayPayment = async ({ orderId, paymentId, expectedAmountInInr }) => {
  const client = getRazorpayClient();
  if (!client) {
    throw new Error('Razorpay client is not configured on the backend.');
  }

  const payment = await client.payments.fetch(paymentId);
  if (!payment) {
    throw new Error('Payment transaction could not be found in Razorpay.');
  }

  if (payment.order_id && payment.order_id !== orderId) {
    throw new Error('Order mismatch: Payment does not belong to the requested Razorpay order.');
  }

  const expectedPaise = Math.round(Number(expectedAmountInInr) * 100);
  if (Number(payment.amount) !== expectedPaise) {
    throw new Error(`Amount mismatch: Paid ₹${Number(payment.amount) / 100}, expected ₹${Number(expectedAmountInInr)}.`);
  }

  const status = String(payment.status || '').toLowerCase();
  if (!['captured', 'authorized'].includes(status)) {
    throw new Error(`Payment is not completed (Gateway status: ${payment.status}).`);
  }

  const details = extractReliableGatewayDetails(payment);
  return {
    confirmed: true,
    gatewayStatus: payment.status,
    gatewayPaymentId: payment.id,
    gatewayOrderId: payment.order_id || orderId,
    amountInr: Number(payment.amount) / 100,
    currency: payment.currency || 'INR',
    ...details
  };
};

/**
 * Saves/updates a membership application in local DB and Cloud Firestore ('pendingMembers').
 */
const persistMembershipApplication = async (application) => {
  const docId = application.applicationId || application.id;
  const record = {
    ...application,
    id: docId,
    applicationId: docId,
    updatedAt: new Date().toISOString()
  };

  const existing = db.findOne('pendingMembers', p => p.id === docId || p.applicationId === docId);
  if (existing) {
    db.update('pendingMembers', p => p.id === docId || p.applicationId === docId, record);
  } else {
    db.create('pendingMembers', record);
  }

  try {
    const firestore = getFirestore();
    if (firestore) {
      await firestore.collection('pendingMembers').doc(String(docId)).set(JSON.parse(JSON.stringify(record)), { merge: true });
    }
  } catch (err) {
    console.warn('[Firestore pendingMembers Sync Warning]:', err.message);
  }

  return record;
};

/**
 * Saves/updates a payment record in local DB and Cloud Firestore ('payments').
 */
const persistPaymentRecord = async (payment) => {
  const docId = payment.paymentId || payment.id;
  const record = {
    ...payment,
    id: docId,
    paymentId: docId,
    updatedAt: new Date().toISOString()
  };

  const existing = db.findOne('payments', p => p.id === docId || p.paymentId === docId);
  if (existing) {
    db.update('payments', p => p.id === docId || p.paymentId === docId, record);
  } else {
    db.create('payments', record);
  }

  try {
    const firestore = getFirestore();
    if (firestore) {
      await firestore.collection('payments').doc(String(docId)).set(JSON.parse(JSON.stringify(record)), { merge: true });
    }
  } catch (err) {
    console.warn('[Firestore payments Sync Warning]:', err.message);
  }

  return record;
};

module.exports = {
  setTestGatewayClient,
  getRazorpayKeyId,
  isRazorpayConfigured,
  createRazorpayOrder,
  verifyRazorpaySignature,
  verifyRazorpayWebhookSignature,
  extractReliableGatewayDetails,
  fetchAndConfirmRazorpayPayment,
  generateMembershipVerificationCode,
  persistMembershipApplication,
  persistPaymentRecord
};
