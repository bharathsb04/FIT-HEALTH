const crypto = require('crypto');
const db = require('../data/dbStorage');
const { defaultGymFeePlans } = require('../data/seedData');
const { isValidEmailAddress, sendPaymentConfirmationEmail, sendAdminPaymentAlertEmail } = require('../services/emailService');
const { listAuthorizedAdmins } = require('../services/userService');
const {
  getRazorpayKeyId,
  isRazorpayConfigured,
  createRazorpayOrder,
  verifyRazorpaySignature,
  verifyRazorpayWebhookSignature,
  fetchAndConfirmRazorpayPayment,
  extractReliableGatewayDetails,
  generateMembershipVerificationCode,
  persistMembershipApplication,
  persistPaymentRecord
} = require('../services/paymentService');

/**
 * Resolves the authoritative plan & price strictly from server database (never trusts client amounts).
 */
const resolveAuthoritativePlanAndGym = ({ planId, plan, gymId, gymName, gymLocation, isCustomGym }) => {
  const gyms = db.getCollection('gyms') || [];
  const allPlans = db.getCollection('gymFeePlans') || defaultGymFeePlans;

  const resolvedGym = isCustomGym
    ? {
        id: gymId && gymId !== 'custom' ? gymId : `custom_gym_${Date.now()}`,
        name: String(gymName || '').trim(),
        address: String(gymLocation || '').trim()
      }
    : (gyms.find(g => g.id === gymId) || gyms[0] || {
        id: gymId || 'gym_1',
        name: gymName || 'rsv gym and sports club',
        address: gymLocation || '442 Fitness Boulevard, Downtown Metro'
      });

  if (isCustomGym && !resolvedGym.name) {
    throw new Error('Custom gym name is required.');
  }

  const selectedPlan = allPlans.find(
    p => (planId && p.id === planId) || (plan && p.name.toLowerCase() === String(plan).toLowerCase().trim())
  );

  if (!selectedPlan) {
    throw new Error('Selected membership plan was not found.');
  }
  if (selectedPlan.is_active === false) {
    throw new Error('Selected membership plan is currently inactive. Please select an active tier.');
  }

  return {
    gym: resolvedGym,
    plan: {
      planId: selectedPlan.id,
      planName: selectedPlan.name,
      planDuration: Number(selectedPlan.duration_days ?? selectedPlan.durationDays ?? 30),
      amount: Number(selectedPlan.price ?? selectedPlan.amount ?? 0)
    }
  };
};

/**
 * Notifies authorized gym administrator(s) via SMTP email cleanly.
 */
const notifyAdminsAboutPayment = async (payload, options = {}) => {
  try {
    const admins = await listAuthorizedAdmins();
    const target = admins[0]?.email || process.env.SMTP_USER || process.env.SMTP_EMAIL;
    if (!target) return { sent: false };
    const res = await sendAdminPaymentAlertEmail({ adminEmail: target, ...payload }, options);
    return { sent: Boolean(res?.delivered) };
  } catch (err) {
    console.warn('[Admin Email Notification Warning]:', err.message);
    return { sent: false };
  }
};

/**
 * GET /api/payments/gateway-config
 */
exports.getGatewayConfig = async (req, res) => {
  const configured = isRazorpayConfigured();
  return res.status(200).json({
    success: true,
    gateway: 'razorpay',
    configured,
    keyId: configured ? getRazorpayKeyId() : null,
    supportedMethods: ['UPI', 'Debit Card', 'Credit Card', 'Net Banking', 'Wallets'],
    cashEnabled: true,
    message: configured
      ? 'Razorpay checkout is active for live/test online payments.'
      : 'Razorpay API keys (RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET) are not configured on the backend. Add them to backend/.env for online payments, or choose Cash Payment.'
  });
};

/**
 * Shared helper to create a membership application (Cash or Online) with server-side fee calculation.
 */
const createMembershipApplicationCore = async (reqBody, reqUser, currentUserId, options = {}) => {
  const {
    name,
    email,
    phone,
    gymId,
    gymName,
    gymLocation,
    isCustomGym,
    planId,
    plan,
    preferredTrainer,
    notes,
    paymentMethod = 'cash'
  } = reqBody;

  const currentUser = currentUserId ? db.findById('users', currentUserId) : null;
  const applicantName = String(name || currentUser?.name || '').trim();
  const applicantEmail = String(email || currentUser?.email || '').trim().toLowerCase();
  const applicantPhone = String(phone || currentUser?.phone || '').trim();

  if (!applicantName || !applicantEmail || !isValidEmailAddress(applicantEmail)) {
    const err = new Error('Applicant name and a valid email address are required.');
    err.status = 400;
    throw err;
  }

  const normalizedPaymentMethod = String(paymentMethod || 'cash').toLowerCase().trim() === 'online' ? 'online' : 'cash';

  let resolved;
  try {
    resolved = resolveAuthoritativePlanAndGym({ planId, plan, gymId, gymName, gymLocation, isCustomGym });
  } catch (err) {
    err.status = 400;
    throw err;
  }

  const nowIso = new Date().toISOString();
  const applicationId = `app_${Date.now()}_${crypto.randomBytes(2).toString('hex')}`;
  const memberId = currentUser?.userId || currentUser?.id || currentUserId;
  const isCash = normalizedPaymentMethod === 'cash';

  const application = {
    id: applicationId,
    applicationId,
    userId: currentUserId,
    memberId,
    gymId: resolved.gym.id,
    gymName: resolved.gym.name,
    gymLocation: resolved.gym.address,
    isCustomGym: Boolean(isCustomGym),
    name: applicantName,
    memberName: applicantName,
    email: applicantEmail,
    memberEmail: applicantEmail,
    phone: applicantPhone,
    planId: resolved.plan.planId,
    plan: resolved.plan.planName,
    planName: resolved.plan.planName,
    durationDays: resolved.plan.planDuration,
    planDuration: resolved.plan.planDuration,
    amount: resolved.plan.amount,
    currency: 'INR',
    preferredTrainer: preferredTrainer || 'None Assigned',
    notes: String(notes || '').trim(),
    paymentMethod: isCash ? 'Cash Payment' : 'Online Payment',
    paymentMode: isCash ? 'cash' : 'online',
    paymentStatus: isCash ? 'Pending Cash Payment' : 'Awaiting Online Payment',
    membershipStatus: isCash ? 'Pending Cash Confirmation' : 'Pending Payment',
    status: isCash ? 'Pending Cash Payment' : 'Pending Online Payment',
    verificationCode: null, // Strictly generated ONLY after payment verification or Admin cash confirmation
    adminApproval: 'Pending',
    gateway: isCash ? 'Cash at Front Desk' : 'Razorpay',
    gatewayOrderId: null,
    gatewayTransactionId: null,
    bankName: null,
    gatewayMethodDetail: null,
    createdAt: nowIso,
    paidAt: null,
    activatedAt: null,
    expiresAt: null
  };

  await persistMembershipApplication(application);

  if (isCash) {
    const paymentId = `pay_${Date.now()}_${crypto.randomBytes(2).toString('hex')}`;
    await persistPaymentRecord({
      id: paymentId,
      paymentId,
      applicationId,
      memberId,
      gymId: resolved.gym.id,
      gymName: resolved.gym.name,
      memberName: applicantName,
      memberEmail: applicantEmail,
      gateway: 'cash_desk',
      gatewayOrderId: null,
      gatewayTransactionId: null,
      amount: resolved.plan.amount,
      currency: 'INR',
      paymentMethod: 'Cash',
      paymentStatus: 'Pending Cash Payment',
      adminConfirmation: false,
      paymentDate: nowIso,
      verifiedAt: null,
      createdAt: nowIso
    });

    await notifyAdminsAboutPayment(
      {
        memberName: applicantName,
        memberEmail: applicantEmail,
        gymName: resolved.gym.name,
        planName: resolved.plan.planName,
        amount: resolved.plan.amount,
        durationDays: resolved.plan.planDuration,
        paymentMethod: 'Cash at Front Desk',
        paymentStatus: 'Pending Cash Payment',
        transactionId: null,
        applicationId,
        verificationCode: null
      },
      options
    );
  }

  return application;
};

/**
 * POST /api/payments/applications
 */
exports.createMembershipApplication = async (req, res) => {
  try {
    const isTest = req.headers['x-internal-test'] === 'fit-health-test' || process.env.NODE_ENV === 'test';
    const application = await createMembershipApplicationCore(req.body, req.user, req.userId, { isTest });

    const isCash = application.paymentMode === 'cash';
    return res.status(201).json({
      success: true,
      application,
      message: isCash
        ? `Cash membership application submitted (₹${application.amount.toLocaleString('en-IN')}). Please pay cash at ${application.gymName} reception; once confirmed by the admin, your verification code will be generated.`
        : 'Membership application created. Complete online payment to generate your verification code.'
    });
  } catch (error) {
    return res.status(error.status || 500).json({
      success: false,
      message: error.message || 'Failed to create membership application'
    });
  }
};

/**
 * POST /api/payments/create-order
 */
exports.createOnlinePaymentOrder = async (req, res) => {
  try {
    const isTest = req.headers['x-internal-test'] === 'fit-health-test' || process.env.NODE_ENV === 'test';
    let app = null;

    if (req.body.applicationId) {
      app = db.findOne('pendingMembers', p => p.id === req.body.applicationId || p.applicationId === req.body.applicationId);
      if (!app) {
        return res.status(404).json({ success: false, message: 'Membership application not found.' });
      }
      if (app.userId && app.userId !== req.userId && req.user?.role !== 'admin') {
        return res.status(403).json({ success: false, message: 'Access denied: You can only pay for your own application.' });
      }
    } else {
      app = await createMembershipApplicationCore(
        { ...req.body, paymentMethod: 'online' },
        req.user,
        req.userId,
        { isTest }
      );
    }

    if (app.paymentStatus === 'Paid') {
      return res.status(409).json({
        success: false,
        message: 'This membership application has already been paid.',
        application: app
      });
    }

    if (Number(app.amount) <= 0) {
      return res.status(400).json({
        success: false,
        message: 'Zero-fee plans do not require online checkout. Please select Cash / Desk confirmation.'
      });
    }

    if (!isRazorpayConfigured()) {
      return res.status(503).json({
        success: false,
        gatewayConfigured: false,
        code: 'GATEWAY_NOT_CONFIGURED',
        applicationId: app.applicationId,
        message: 'Razorpay API keys (RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET) are not configured on the backend. Add them to backend/.env to accept live online payments, or use Cash Payment.'
      });
    }

    // Amount computed strictly from stored server plan price
    const order = await createRazorpayOrder({
      amountInInr: app.amount,
      receipt: app.applicationId,
      notes: {
        applicationId: app.applicationId,
        memberId: String(app.memberId || req.userId || ''),
        gymId: String(app.gymId || 'gym_1'),
        planId: String(app.planId || '')
      }
    });

    const paymentId = `pay_${Date.now()}_${crypto.randomBytes(2).toString('hex')}`;
    const paymentRecord = await persistPaymentRecord({
      id: paymentId,
      paymentId,
      applicationId: app.applicationId,
      memberId: app.memberId,
      gymId: app.gymId,
      gymName: app.gymName,
      memberName: app.memberName || app.name,
      memberEmail: app.memberEmail || app.email,
      gateway: 'Razorpay',
      gatewayOrderId: order.id,
      gatewayTransactionId: null,
      amount: app.amount,
      currency: 'INR',
      paymentMethod: 'Online (Awaiting Checkout)',
      bankName: null,
      paymentStatus: 'Created',
      verifiedAt: null,
      createdAt: new Date().toISOString()
    });

    await persistMembershipApplication({
      ...app,
      paymentMode: 'online',
      paymentMethod: 'Online Payment',
      paymentStatus: 'Awaiting Online Payment',
      gateway: 'Razorpay',
      gatewayOrderId: order.id
    });

    return res.status(201).json({
      success: true,
      gateway: 'razorpay',
      keyId: getRazorpayKeyId(),
      orderId: order.id,
      amountPaise: order.amount,
      amount: app.amount,
      currency: order.currency || 'INR',
      applicationId: app.applicationId,
      paymentId: paymentRecord.paymentId,
      prefill: {
        name: app.name,
        email: app.email,
        contact: app.phone || ''
      }
    });
  } catch (error) {
    return res.status(error.status || 500).json({
      success: false,
      message: error.message || 'Failed to create online payment order'
    });
  }
};

/**
 * Marks a verified Razorpay payment onto the application & payment DB, generates code, and emails member & admin.
 */
const finalizeVerifiedOnlinePayment = async ({ app, paymentMeta, options = {} }) => {
  // Idempotency guard: if already paid with same transaction ID, return existing state
  if (app.paymentStatus === 'Paid' && app.verificationCode) {
    if (app.gatewayTransactionId === paymentMeta.gatewayPaymentId) {
      return { application: app, alreadyProcessed: true };
    }
    const err = new Error('Application has already been paid under a different transaction.');
    err.status = 409;
    throw err;
  }

  const nowIso = new Date().toISOString();
  const verificationCode = app.verificationCode || generateMembershipVerificationCode();

  const updatedApp = await persistMembershipApplication({
    ...app,
    paymentStatus: 'Paid',
    membershipStatus: 'Pending Admin Verification',
    status: 'Pending Admin Verification',
    verificationCode,
    gateway: paymentMeta.gateway || 'Razorpay',
    gatewayOrderId: paymentMeta.gatewayOrderId,
    gatewayTransactionId: paymentMeta.gatewayPaymentId,
    paymentMethod: paymentMeta.methodLabel || paymentMeta.paymentMethod || 'Online (Razorpay)',
    bankName: paymentMeta.bankName || null,
    gatewayMethodDetail: {
      method: paymentMeta.paymentMethod,
      bankName: paymentMeta.bankName,
      vpa: paymentMeta.vpa,
      cardNetwork: paymentMeta.cardNetwork,
      cardLast4: paymentMeta.cardLast4,
      wallet: paymentMeta.wallet
    },
    paidAt: nowIso
  });

  const existingPay = db.findOne(
    'payments',
    p => p.gatewayOrderId === paymentMeta.gatewayOrderId || p.applicationId === app.applicationId
  );

  const paymentRecord = await persistPaymentRecord({
    ...(existingPay || {}),
    id: existingPay?.id || `pay_${Date.now()}_${crypto.randomBytes(2).toString('hex')}`,
    paymentId: existingPay?.paymentId || existingPay?.id || `pay_${Date.now()}`,
    applicationId: app.applicationId,
    memberId: app.memberId,
    gymId: app.gymId,
    gymName: app.gymName,
    memberName: app.memberName || app.name,
    memberEmail: app.memberEmail || app.email,
    gateway: paymentMeta.gateway || 'Razorpay',
    gatewayOrderId: paymentMeta.gatewayOrderId,
    gatewayTransactionId: paymentMeta.gatewayPaymentId,
    amount: app.amount,
    currency: paymentMeta.currency || 'INR',
    paymentMethod: paymentMeta.methodLabel || paymentMeta.paymentMethod || 'Online',
    bankName: paymentMeta.bankName || null,
    paymentStatus: 'Paid',
    verifiedAt: nowIso,
    createdAt: existingPay?.createdAt || nowIso
  });

  // Notify Member & Gym Admin via SMTP email (only after verified payment!)
  const memberMail = await sendPaymentConfirmationEmail(
    {
      email: updatedApp.email,
      name: updatedApp.name,
      gymName: updatedApp.gymName,
      planName: updatedApp.planName || updatedApp.plan,
      amount: updatedApp.amount,
      durationDays: updatedApp.durationDays,
      transactionId: paymentMeta.gatewayPaymentId,
      paymentMethod: updatedApp.paymentMethod,
      bankName: updatedApp.bankName,
      applicationId: updatedApp.applicationId,
      verificationCode
    },
    options
  ).catch(() => ({ delivered: false }));

  const adminMail = await notifyAdminsAboutPayment(
    {
      memberName: updatedApp.name,
      memberEmail: updatedApp.email,
      gymName: updatedApp.gymName,
      planName: updatedApp.planName || updatedApp.plan,
      amount: updatedApp.amount,
      durationDays: updatedApp.durationDays,
      paymentMethod: updatedApp.paymentMethod,
      paymentStatus: 'Paid',
      transactionId: paymentMeta.gatewayPaymentId,
      applicationId: updatedApp.applicationId,
      verificationCode
    },
    options
  );

  return {
    application: updatedApp,
    payment: paymentRecord,
    memberEmailSent: Boolean(memberMail?.delivered),
    adminEmailSent: Boolean(adminMail?.sent),
    alreadyProcessed: false
  };
};

/**
 * POST /api/payments/verify
 */
exports.verifyOnlinePayment = async (req, res) => {
  try {
    const isTest = req.headers['x-internal-test'] === 'fit-health-test' || process.env.NODE_ENV === 'test';
    const { applicationId, razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;

    if (!applicationId || !razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
      return res.status(400).json({
        success: false,
        code: 'MISSING_PAYMENT_PROOF',
        message: 'Application ID, Razorpay order ID, payment ID, and signature are required.'
      });
    }

    const app = db.findOne('pendingMembers', p => p.id === applicationId || p.applicationId === applicationId);
    if (!app) {
      return res.status(404).json({ success: false, message: 'Membership application not found.' });
    }
    if (app.userId && app.userId !== req.userId && req.user?.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Access denied.' });
    }

    // Idempotent return if exact payment already verified
    if (app.paymentStatus === 'Paid' && app.gatewayTransactionId === razorpay_payment_id && app.verificationCode) {
      const existingPay = db.findOne('payments', p => p.gatewayTransactionId === razorpay_payment_id);
      return res.status(200).json({
        success: true,
        alreadyProcessed: true,
        verificationCode: app.verificationCode,
        application: app,
        payment: existingPay || null,
        message: `Payment already verified. Your membership verification code is ${app.verificationCode}.`
      });
    }

    if (app.gatewayOrderId && app.gatewayOrderId !== razorpay_order_id) {
      return res.status(400).json({
        success: false,
        code: 'ORDER_MISMATCH',
        message: 'Order ID does not match the created checkout order for this application.'
      });
    }

    // Step 1: Verify HMAC-SHA256 signature
    const sigValid = verifyRazorpaySignature({
      orderId: razorpay_order_id,
      paymentId: razorpay_payment_id,
      signature: razorpay_signature
    });

    if (!sigValid) {
      await persistMembershipApplication({
        ...app,
        paymentStatus: 'Failed',
        membershipStatus: 'Payment Verification Failed',
        verificationCode: null
      });
      return res.status(400).json({
        success: false,
        code: 'INVALID_SIGNATURE',
        message: 'Payment signature verification failed. No verification code was issued.'
      });
    }

    // Step 2: Confirm order and payment status directly from Razorpay API
    let confirmedMeta;
    try {
      confirmedMeta = await fetchAndConfirmRazorpayPayment({
        orderId: razorpay_order_id,
        paymentId: razorpay_payment_id,
        expectedAmountInInr: app.amount
      });
    } catch (gatewayErr) {
      await persistMembershipApplication({
        ...app,
        paymentStatus: 'Failed',
        membershipStatus: 'Payment Verification Failed',
        verificationCode: null
      });
      return res.status(400).json({
        success: false,
        code: 'GATEWAY_CONFIRMATION_FAILED',
        message: gatewayErr.message || 'Payment could not be confirmed with Razorpay.'
      });
    }

    const result = await finalizeVerifiedOnlinePayment({
      app,
      paymentMeta: confirmedMeta,
      options: { isTest }
    });

    return res.status(200).json({
      success: true,
      alreadyProcessed: result.alreadyProcessed,
      verificationCode: result.application.verificationCode,
      application: result.application,
      payment: result.payment,
      memberEmailSent: result.memberEmailSent,
      adminEmailSent: result.adminEmailSent,
      message: `Payment verified! Your membership verification code is ${result.application.verificationCode}. Share it with your gym admin to activate your pass.`
    });
  } catch (error) {
    return res.status(error.status || 500).json({
      success: false,
      message: error.message || 'Payment verification failed'
    });
  }
};

/**
 * POST /api/payments/fail-or-cancel
 */
exports.markPaymentFailedOrCancelled = async (req, res) => {
  try {
    const { applicationId, status = 'Cancelled', reason = '' } = req.body;
    if (!applicationId) {
      return res.status(400).json({ success: false, message: 'applicationId is required.' });
    }

    const app = db.findOne('pendingMembers', p => p.id === applicationId || p.applicationId === applicationId);
    if (!app) {
      return res.status(404).json({ success: false, message: 'Application not found.' });
    }
    if (app.userId && app.userId !== req.userId && req.user?.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Access denied.' });
    }
    if (app.paymentStatus === 'Paid') {
      return res.status(409).json({ success: false, message: 'Application is already paid and cannot be marked cancelled.' });
    }

    const cleanStatus = String(status).toLowerCase() === 'failed' ? 'Failed' : 'Cancelled';
    const updatedApp = await persistMembershipApplication({
      ...app,
      paymentStatus: cleanStatus,
      membershipStatus: `Payment ${cleanStatus}`,
      status: `Payment ${cleanStatus}`,
      verificationCode: null,
      failureReason: String(reason || '').trim() || null
    });

    const pay = db.findOne('payments', p => p.applicationId === applicationId);
    if (pay) {
      await persistPaymentRecord({
        ...pay,
        paymentStatus: cleanStatus,
        failureReason: String(reason || '').trim() || null
      });
    }

    return res.status(200).json({
      success: true,
      application: updatedApp,
      message: `Payment ${cleanStatus.toLowerCase()}. No verification code was generated.`
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

/**
 * POST /api/payments/webhook (Razorpay Webhook with HMAC verification & idempotency)
 */
exports.handleWebhook = async (req, res) => {
  try {
    const signature = req.headers['x-razorpay-signature'];
    const rawBody = req.rawBody || JSON.stringify(req.body);

    if (!verifyRazorpayWebhookSignature(rawBody, signature)) {
      return res.status(400).json({ success: false, message: 'Invalid webhook signature.' });
    }

    const event = req.body;
    const eventId = req.headers['x-razorpay-event-id'] || `${event?.event}_${event?.payload?.payment?.entity?.id || Date.now()}`;

    const processed = db.getCollection('processedWebhookEvents') || [];
    if (processed.some(e => e.eventId === eventId)) {
      return res.status(200).json({ success: true, duplicate: true, message: 'Webhook event already processed.' });
    }

    const isTest = req.headers['x-internal-test'] === 'fit-health-test' || process.env.NODE_ENV === 'test';
    const eventType = event?.event;
    const paymentEntity = event?.payload?.payment?.entity;

    if ((eventType === 'payment.captured' || eventType === 'order.paid') && paymentEntity) {
      const orderId = paymentEntity.order_id;
      const pendingAll = db.getCollection('pendingMembers') || [];
      const app = pendingAll.find(
        p => (orderId && p.gatewayOrderId === orderId) || (paymentEntity.notes?.applicationId && (p.applicationId === paymentEntity.notes.applicationId || p.id === paymentEntity.notes.applicationId))
      );

      if (app) {
        const expectedPaise = Math.round(Number(app.amount) * 100);
        if (Number(paymentEntity.amount) === expectedPaise) {
          const meta = extractReliableGatewayDetails(paymentEntity);
          await finalizeVerifiedOnlinePayment({
            app,
            paymentMeta: {
              ...meta,
              gatewayPaymentId: paymentEntity.id,
              gatewayOrderId: orderId,
              currency: paymentEntity.currency || 'INR'
            },
            options: { isTest }
          });
        } else {
          console.warn(`[Razorpay Webhook] Amount mismatch for ${app.applicationId}: expected ${expectedPaise}, got ${paymentEntity.amount}`);
        }
      } else {
        console.warn(`[Razorpay Webhook] No matching application found for orderId=${orderId}`);
      }
    } else if (eventType === 'payment.failed' && paymentEntity) {
      const orderId = paymentEntity.order_id;
      const app = db.findOne('pendingMembers', p => p.gatewayOrderId === orderId);
      if (app && app.paymentStatus !== 'Paid') {
        await persistMembershipApplication({
          ...app,
          paymentStatus: 'Failed',
          membershipStatus: 'Payment Failed',
          status: 'Payment Failed',
          verificationCode: null,
          failureReason: paymentEntity.error_description || 'Payment failed at gateway'
        });
      }
    }

    db.create('processedWebhookEvents', {
      id: `wh_${Date.now()}`,
      eventId,
      eventType,
      processedAt: new Date().toISOString()
    });

    return res.status(200).json({ success: true, processed: true });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

/**
 * GET /api/payments/my
 */
exports.getMyPayments = async (req, res) => {
  try {
    const user = req.userId ? db.findById('users', req.userId) : null;
    const email = (user?.email || req.user?.email || '').toLowerCase().trim();
    const payments = (db.getCollection('payments') || []).filter(p =>
      (req.userId && p.memberId === req.userId) ||
      (email && p.memberEmail && p.memberEmail.toLowerCase() === email)
    );
    payments.sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0));

    return res.status(200).json({
      success: true,
      count: payments.length,
      payments
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

module.exports.createMembershipApplicationCore = createMembershipApplicationCore;
module.exports.notifyAdminsAboutPayment = notifyAdminsAboutPayment;
