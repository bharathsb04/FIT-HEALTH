// Ensure all essential environment configurations are loaded
require('../config/envLoader');

const nodemailer = require('nodemailer');
const { getOtpEmailTemplate } = require('../templates/otpEmailTemplate');

let transporter = null;
const isServerless = Boolean(process.env.VERCEL || process.env.AWS_LAMBDA_FUNCTION_NAME);

// Fictional, mock, or internal test domains that do not possess public MX records
const UNROUTABLE_TEST_DOMAINS = [
  'fithealth.io',
  'example.com',
  'test.com',
  'invalid.com',
  'sample.com',
  'localhost',
  'mailinator.com'
];

/**
 * Returns or initializes a Nodemailer SMTP transporter.
 * Supports Gmail App Passwords, Brevo SMTP Relay, and standard custom SMTP servers.
 */
const getTransporter = (forcePort = null, forceSecure = null) => {
  if (transporter && !forcePort) return transporter;

  const host = (process.env.SMTP_HOST || 'smtp.gmail.com').trim();
  const rawPort = forcePort || (Number(process.env.SMTP_PORT) || 465);
  const secure = forceSecure !== null
    ? forceSecure
    : (rawPort === 465 ? true : (process.env.SMTP_SECURE === 'true' && rawPort !== 587));
  const user = (process.env.SMTP_USER || process.env.SMTP_EMAIL || '').trim();
  // Gmail 16-character app passwords frequently include spaces that must be stripped
  const pass = (process.env.SMTP_PASS || process.env.SMTP_PASSWORD || '').replace(/\s+/g, '');

  if (host && user && pass) {
    try {
      const createdTransporter = nodemailer.createTransport({
        host,
        port: rawPort,
        secure,
        requireTLS: rawPort === 587,
        auth: { user, pass },
        pool: !isServerless,
        maxConnections: isServerless ? 1 : 5,
        connectionTimeout: 10000,
        greetingTimeout: 10000,
        socketTimeout: 15000,
        tls: {
          servername: host,
          rejectUnauthorized: true
        }
      });
      console.log(`[Email Service] Configured SMTP Transport via ${host}:${rawPort} (secure: ${secure}, serverless: ${isServerless}) (${user})`);
      if (!forcePort) transporter = createdTransporter;
      return createdTransporter;
    } catch (err) {
      console.warn('[Email Service] Failed to create SMTP transporter:', err.message);
    }
  } else {
    console.warn('[Email Service] Incomplete SMTP configuration in environment. Waiting for valid credentials.');
  }

  return null;
};

/**
 * Verifies SMTP server handshake and credentials without dispatching an email.
 */
const verifySmtpConnection = async () => {
  const mailTransporter = getTransporter();
  const host = process.env.SMTP_HOST || 'smtp.gmail.com';
  const port = process.env.SMTP_PORT || '465';
  const user = process.env.SMTP_USER || process.env.SMTP_EMAIL;

  if (!mailTransporter) {
    return {
      configured: false,
      verified: false,
      host,
      port,
      user,
      message: 'SMTP credentials missing or incomplete. Please set SMTP_USER and SMTP_PASS in backend/.env'
    };
  }

  try {
    await mailTransporter.verify();
    return {
      configured: true,
      verified: true,
      host,
      port,
      user,
      message: `SMTP connection established and authenticated successfully with ${host}:${port} (${user})`
    };
  } catch (err) {
    transporter = null;
    return {
      configured: true,
      verified: false,
      host,
      port,
      user,
      error: err.message,
      message: `SMTP verification failed for ${host}:${port}: ${err.message}`
    };
  }
};

/**
 * Validates email address syntax strictly.
 */
const isValidEmailAddress = (email) => {
  if (!email || typeof email !== 'string') return false;
  const regex = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/;
  return regex.test(email.trim());
};

/**
 * Core SMTP send helper with acceptance check and port-587 STARTTLS fallback.
 */
const sendMailCore = async ({ to, subject, html, text, isTest = false, referenceId = null }) => {
  if (!to || !isValidEmailAddress(to)) {
    throw new Error('Please provide a valid recipient email address.');
  }

  const cleanEmail = to.toLowerCase().trim();
  const domain = cleanEmail.split('@')[1];
  const allowTestSimulation = Boolean(isTest || process.env.NODE_ENV === 'test');

  if (UNROUTABLE_TEST_DOMAINS.includes(domain)) {
    if (allowTestSimulation) {
      console.log(`[Email Service] Internal Test Domain '@${domain}' processed in test mode without public SMTP dispatch.`);
      return {
        success: true,
        delivered: false,
        simulated: true,
        notice: 'Test domain processed in internal test mode.'
      };
    }
    return {
      success: false,
      delivered: false,
      simulated: false,
      error: `Cannot deliver email to reserved domain '@${domain}'. Please enter a real deliverable email address (e.g. Gmail or Outlook).`
    };
  }

  const mailTransporter = getTransporter();
  const smtpUser = (process.env.SMTP_USER || process.env.SMTP_EMAIL || '').trim();
  const from = process.env.SMTP_FROM || process.env.EMAIL_FROM || `"Fit Health Security" <${smtpUser || 'no-reply@fithealth.io'}>`;

  if (!mailTransporter) {
    console.error(`[Email Service] SMTP transporter unavailable. Cannot deliver to ${cleanEmail}.`);
    return {
      success: false,
      delivered: false,
      error: 'Email service is not configured. Missing SMTP credentials on backend.'
    };
  }

  const mailOptions = {
    from,
    replyTo: smtpUser || undefined,
    to: cleanEmail,
    subject,
    html,
    text,
    headers: referenceId ? { 'X-FitHealth-Ref': String(referenceId) } : undefined
  };

  const validateDeliveryInfo = (info) => {
    const rejected = Array.isArray(info?.rejected) ? info.rejected : [];
    const accepted = Array.isArray(info?.accepted) ? info.accepted.map(a => String(a).toLowerCase()) : [];
    if (rejected.length > 0 || (accepted.length > 0 && !accepted.includes(cleanEmail))) {
      return {
        success: false,
        delivered: false,
        error: `Recipient mail server rejected delivery to ${cleanEmail}.`
      };
    }
    return {
      success: true,
      delivered: true,
      messageId: info.messageId,
      response: info.response
    };
  };

  try {
    const info = await mailTransporter.sendMail(mailOptions);
    const result = validateDeliveryInfo(info);
    if (result.delivered) {
      console.log(`[Email Service] Sent email to ${cleanEmail} (Message ID: ${info.messageId})`);
    }
    return result;
  } catch (err) {
    // Reset cached transporter in case socket/pool became stale
    transporter = null;
    console.warn(`[Email Service] Primary SMTP send failed for ${cleanEmail}: ${err.message}. Retrying via port 587 (STARTTLS)...`);
    try {
      const fallbackTransporter = getTransporter(587, false);
      if (fallbackTransporter) {
        const fallbackInfo = await fallbackTransporter.sendMail(mailOptions);
        const fallbackResult = validateDeliveryInfo(fallbackInfo);
        if (fallbackResult.delivered) {
          console.log(`[Email Service] Sent email via port 587 to ${cleanEmail} (Message ID: ${fallbackInfo.messageId})`);
        }
        return fallbackResult;
      }
    } catch (fallbackErr) {
      console.error(`[Email Service] Fallback SMTP port 587 also failed for ${cleanEmail}:`, fallbackErr.message);
    }

    console.error(`[Email Service] SMTP Transmission Error for ${cleanEmail}:`, err.message);
    return {
      success: false,
      delivered: false,
      error: `Email delivery failed: ${err.message}`
    };
  }
};

/**
 * Formats and dispatches a 6-digit OTP verification email via SMTP.
 */
const sendOTPEmail = async (email, otp, purpose = 'registration', role = 'member', options = {}) => {
  const cleanEmail = (email || '').toLowerCase().trim();
  const { subject, html, text } = getOtpEmailTemplate({
    email: cleanEmail,
    otp,
    purpose,
    role
  });

  return sendMailCore({
    to: cleanEmail,
    subject,
    html,
    text,
    isTest: Boolean(options.isTest),
    referenceId: options.verificationId || null
  });
};

/**
 * Sends a gym membership verification code email to the applicant's email address.
 */
const sendGymMembershipVerificationEmail = async (
  { email, name, verificationCode, gymName, plan, durationDays, applicationId },
  options = {}
) => {
  const cleanEmail = (email || '').toLowerCase().trim();
  const { subject, html, text } = getOtpEmailTemplate({
    email: cleanEmail,
    otp: verificationCode,
    purpose: 'gym_membership',
    role: 'member',
    gymName,
    planName: plan,
    applicantName: name,
    durationDays
  });

  return sendMailCore({
    to: cleanEmail,
    subject,
    html,
    text,
    isTest: Boolean(options.isTest),
    referenceId: applicationId || verificationCode
  });
};

/**
 * Sends a verified payment confirmation email to the member.
 */
const sendPaymentConfirmationEmail = async (
  { email, name, gymName, planName, amount, durationDays, transactionId, paymentMethod, bankName, applicationId, verificationCode },
  options = {}
) => {
  const cleanEmail = (email || '').toLowerCase().trim();
  const formattedAmt = `₹${Number(amount || 0).toLocaleString('en-IN')}`;
  const subject = `Fit Health — Payment Confirmed (${formattedAmt}) • ${planName}`;
  const bankLine = bankName ? `<tr><td style="padding:6px 0;color:#94a3b8;">Bank / Provider</td><td style="padding:6px 0;color:#ffffff;font-weight:700;text-align:right;">${bankName}</td></tr>` : '';

  const html = `
<!DOCTYPE html>
<html lang="en"><body style="margin:0;padding:24px;background:#0b0f19;font-family:Arial,sans-serif;color:#e2e8f0;">
  <div style="max-width:560px;margin:0 auto;background:#121927;border:1px solid #1e293b;border-radius:16px;padding:28px;">
    <div style="color:#10b981;font-size:12px;font-weight:800;letter-spacing:1px;text-transform:uppercase;">PAYMENT CONFIRMED</div>
    <h2 style="margin:6px 0 12px;color:#ffffff;">Hello ${name || 'Member'},</h2>
    <p style="color:#94a3b8;font-size:14px;line-height:1.6;">
      Your membership payment for <strong>${gymName}</strong> has been verified. Present the verification code below to your gym administrator to activate your Digital Gym Pass.
    </p>
    <div style="background:#0b0f19;border:2px dashed #10b981;border-radius:12px;padding:18px;text-align:center;margin:20px 0;">
      <div style="font-size:11px;color:#94a3b8;text-transform:uppercase;letter-spacing:1px;">Membership Verification Code</div>
      <div style="font-size:28px;font-weight:900;color:#10b981;letter-spacing:3px;font-family:monospace;margin-top:6px;">${verificationCode}</div>
    </div>
    <table style="width:100%;font-size:13px;border-collapse:collapse;">
      <tr><td style="padding:6px 0;color:#94a3b8;">Application ID</td><td style="padding:6px 0;color:#ffffff;font-weight:700;text-align:right;">${applicationId}</td></tr>
      <tr><td style="padding:6px 0;color:#94a3b8;">Plan</td><td style="padding:6px 0;color:#ffffff;font-weight:700;text-align:right;">${planName} (${durationDays} Days)</td></tr>
      <tr><td style="padding:6px 0;color:#94a3b8;">Amount Paid</td><td style="padding:6px 0;color:#10b981;font-weight:800;text-align:right;">${formattedAmt}</td></tr>
      <tr><td style="padding:6px 0;color:#94a3b8;">Payment Method</td><td style="padding:6px 0;color:#ffffff;font-weight:700;text-align:right;">${paymentMethod || 'Online / Razorpay'}</td></tr>
      ${bankLine}
      <tr><td style="padding:6px 0;color:#94a3b8;">Transaction Ref</td><td style="padding:6px 0;color:#38bdf8;font-family:monospace;font-weight:700;text-align:right;">${transactionId}</td></tr>
    </table>
  </div>
</body></html>`.trim();

  const text = `Fit Health Payment Confirmed\nHello ${name || 'Member'},\nApplication ID: ${applicationId}\nPlan: ${planName} (${durationDays} Days)\nAmount Paid: ${formattedAmt}\nPayment Method: ${paymentMethod || 'Online'}${bankName ? `\nBank: ${bankName}` : ''}\nTransaction Ref: ${transactionId}\nVerification Code: ${verificationCode}`;

  return sendMailCore({ to: cleanEmail, subject, html, text, isTest: Boolean(options.isTest), referenceId: applicationId });
};

/**
 * Sends membership verification & payment notification to authorized gym administrator(s).
 */
const sendAdminPaymentAlertEmail = async (
  { adminEmail, memberName, memberEmail, gymName, planName, amount, durationDays, paymentMethod, paymentStatus, transactionId, applicationId, verificationCode },
  options = {}
) => {
  const targetEmail = (adminEmail || process.env.SMTP_USER || process.env.SMTP_EMAIL || '').toLowerCase().trim();
  if (!targetEmail || !isValidEmailAddress(targetEmail)) {
    return { success: false, delivered: false, error: 'No valid administrator email configured.' };
  }
  const formattedAmt = `₹${Number(amount || 0).toLocaleString('en-IN')}`;
  const subject = verificationCode
    ? `Fit Health Admin Alert — Paid Membership Ready for Activation (${verificationCode})`
    : `Fit Health Admin Alert — Cash Payment Pending Confirmation (${memberName})`;

  const codeBlock = verificationCode
    ? `<div style="background:#0b0f19;border:2px dashed #f59e0b;border-radius:12px;padding:16px;text-align:center;margin:18px 0;"><div style="font-size:11px;color:#94a3b8;text-transform:uppercase;">Admin Verification Code</div><div style="font-size:26px;font-weight:900;color:#f59e0b;letter-spacing:3px;font-family:monospace;margin-top:4px;">${verificationCode}</div></div>`
    : `<div style="background:rgba(245,158,11,0.12);border:1px solid #f59e0b;border-radius:10px;padding:12px;margin:16px 0;color:#fbbf24;font-size:13px;">Cash collection required at front desk before generating activation code.</div>`;

  const html = `
<!DOCTYPE html>
<html lang="en"><body style="margin:0;padding:24px;background:#0b0f19;font-family:Arial,sans-serif;color:#e2e8f0;">
  <div style="max-width:560px;margin:0 auto;background:#121927;border:1px solid #1e293b;border-radius:16px;padding:28px;">
    <div style="color:#f59e0b;font-size:12px;font-weight:800;letter-spacing:1px;text-transform:uppercase;">GYM ADMIN NOTIFICATION</div>
    <h2 style="margin:6px 0 12px;color:#ffffff;">Membership Application: ${memberName}</h2>
    <p style="color:#94a3b8;font-size:13px;">Facility: <strong>${gymName}</strong></p>
    ${codeBlock}
    <table style="width:100%;font-size:13px;border-collapse:collapse;">
      <tr><td style="padding:6px 0;color:#94a3b8;">Member</td><td style="padding:6px 0;color:#ffffff;font-weight:700;text-align:right;">${memberName} (${memberEmail})</td></tr>
      <tr><td style="padding:6px 0;color:#94a3b8;">Application ID</td><td style="padding:6px 0;color:#ffffff;font-weight:700;text-align:right;">${applicationId}</td></tr>
      <tr><td style="padding:6px 0;color:#94a3b8;">Plan</td><td style="padding:6px 0;color:#ffffff;font-weight:700;text-align:right;">${planName} (${durationDays} Days)</td></tr>
      <tr><td style="padding:6px 0;color:#94a3b8;">Amount</td><td style="padding:6px 0;color:#10b981;font-weight:800;text-align:right;">${formattedAmt}</td></tr>
      <tr><td style="padding:6px 0;color:#94a3b8;">Payment Status</td><td style="padding:6px 0;color:#ffffff;font-weight:700;text-align:right;">${paymentStatus} (${paymentMethod})</td></tr>
      <tr><td style="padding:6px 0;color:#94a3b8;">Transaction Ref</td><td style="padding:6px 0;color:#38bdf8;font-family:monospace;text-align:right;">${transactionId || 'Pending Cash'}</td></tr>
    </table>
  </div>
</body></html>`.trim();

  const text = `Fit Health Admin Alert\nMember: ${memberName} (${memberEmail})\nGym: ${gymName}\nPlan: ${planName} (${durationDays} Days)\nAmount: ${formattedAmt}\nPayment: ${paymentStatus} (${paymentMethod})\nTransaction Ref: ${transactionId || 'Pending Cash'}\nVerification Code: ${verificationCode || 'Pending Cash Confirmation'}`;

  return sendMailCore({ to: targetEmail, subject, html, text, isTest: Boolean(options.isTest), referenceId: applicationId });
};

/**
 * Sends membership activation confirmation to the member after Admin approval.
 */
const sendMembershipActivatedEmail = async (
  { email, name, gymName, planName, membershipId, activatedAt, expiresAt, verificationCode },
  options = {}
) => {
  const cleanEmail = (email || '').toLowerCase().trim();
  const subject = `Fit Health — Membership Activated (${gymName})`;
  const html = `
<!DOCTYPE html>
<html lang="en"><body style="margin:0;padding:24px;background:#0b0f19;font-family:Arial,sans-serif;color:#e2e8f0;">
  <div style="max-width:560px;margin:0 auto;background:#121927;border:1px solid #10b981;border-radius:16px;padding:28px;">
    <div style="color:#10b981;font-size:12px;font-weight:800;letter-spacing:1px;text-transform:uppercase;">MEMBERSHIP ACTIVE</div>
    <h2 style="margin:6px 0 12px;color:#ffffff;">Welcome to ${gymName}, ${name}!</h2>
    <p style="color:#94a3b8;font-size:14px;line-height:1.6;">
      Your gym membership has been approved and activated by the administrator. Your Digital Gym Pass is now live in your Fit Health Dashboard.
    </p>
    <table style="width:100%;font-size:13px;border-collapse:collapse;margin-top:16px;">
      <tr><td style="padding:6px 0;color:#94a3b8;">Membership ID</td><td style="padding:6px 0;color:#10b981;font-family:monospace;font-weight:800;text-align:right;">${membershipId}</td></tr>
      <tr><td style="padding:6px 0;color:#94a3b8;">Plan</td><td style="padding:6px 0;color:#ffffff;font-weight:700;text-align:right;">${planName}</td></tr>
      <tr><td style="padding:6px 0;color:#94a3b8;">Activated On</td><td style="padding:6px 0;color:#ffffff;font-weight:700;text-align:right;">${String(activatedAt).split('T')[0]}</td></tr>
      <tr><td style="padding:6px 0;color:#94a3b8;">Expires On</td><td style="padding:6px 0;color:#fbbf24;font-weight:800;text-align:right;">${String(expiresAt).split('T')[0]}</td></tr>
      <tr><td style="padding:6px 0;color:#94a3b8;">Verification Ref</td><td style="padding:6px 0;color:#38bdf8;font-family:monospace;text-align:right;">${verificationCode}</td></tr>
    </table>
  </div>
</body></html>`.trim();

  const text = `Fit Health Membership Activated!\nGym: ${gymName}\nMembership ID: ${membershipId}\nPlan: ${planName}\nActivated: ${String(activatedAt).split('T')[0]}\nExpires: ${String(expiresAt).split('T')[0]}`;

  return sendMailCore({ to: cleanEmail, subject, html, text, isTest: Boolean(options.isTest), referenceId: membershipId });
};

module.exports = {
  getTransporter,
  verifySmtpConnection,
  isValidEmailAddress,
  sendOTPEmail,
  sendGymMembershipVerificationEmail,
  sendPaymentConfirmationEmail,
  sendAdminPaymentAlertEmail,
  sendMembershipActivatedEmail
};
