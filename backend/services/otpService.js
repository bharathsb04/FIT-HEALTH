/**
 * Cryptographically Secure OTP Service
 * Generates, stores, hashes, and verifies 6-digit one-time passwords.
 * Database Storage: 'otps' collection/table in Cloud Firestore & persistent store.
 * Security: HMAC-SHA256 hashed form only. Plaintext OTPs are NEVER stored in the database.
 */

const crypto = require('crypto');
const db = require('../data/dbStorage');
const { getFirestore } = require('../config/firebase');

// Fast In-Memory Cache: email:purpose -> { ... }
const otpStore = new Map();

// Rate-limiting store: identifier -> [timestamps]
const rateLimitStore = new Map();

const getOtpConfig = () => {
  const expiryMinutes = Number(process.env.OTP_EXPIRY_MINUTES) || 10;
  const cooldownSeconds = Number(process.env.OTP_RESEND_COOLDOWN_SECONDS) || 60;
  const maxAttempts = Number(process.env.OTP_MAX_ATTEMPTS) || 5;

  return {
    expiryMinutes,
    expiryMs: expiryMinutes * 60 * 1000,
    cooldownMs: cooldownSeconds * 1000,
    cooldownSeconds,
    maxAttempts
  };
};

/**
 * Canonical Firestore & Local DB document ID helper.
 * Guarantees consistent reads, updates, verification checks, and cleanup across instances.
 */
const getOtpDocId = (email, purpose = 'registration') => {
  const normalizedEmail = String(email || '').toLowerCase().trim();
  const normalizedPurpose = String(purpose || 'registration').toLowerCase().trim();
  const safeId = normalizedEmail.replace(/[^a-zA-Z0-9]/g, '_');
  return `otp_${safeId}_${normalizedPurpose}`;
};

/**
 * Cryptographically secure HMAC-SHA256 hash helper.
 * Binds the OTP hash strictly to email + purpose so cross-user and cross-purpose replay fail.
 */
const hashOtp = (email, otp, purpose = 'registration') => {
  const secretSalt = process.env.JWT_SECRET || 'fit_health_otp_salt_key_2026';
  const normalizedEmail = String(email || '').toLowerCase().trim();
  const normalizedPurpose = String(purpose || 'registration').toLowerCase().trim();
  return crypto
    .createHmac('sha256', secretSalt)
    .update(`${normalizedEmail}:${normalizedPurpose}:${String(otp).trim()}`)
    .digest('hex');
};

/**
 * Constant-time buffer comparison to prevent timing side-channel attacks.
 */
const timingSafeHashCompare = (hashA, hashB) => {
  try {
    const bufA = Buffer.from(String(hashA), 'hex');
    const bufB = Buffer.from(String(hashB), 'hex');
    if (bufA.length !== bufB.length) return false;
    return crypto.timingSafeEqual(bufA, bufB);
  } catch {
    return false;
  }
};

/**
 * Unpredictable cryptographically secure 6-digit numeric OTP generator.
 */
const generateOTP = () => {
  return crypto.randomInt(100000, 1000000).toString();
};

/**
 * Sliding-window rate limiter per email or IP (Max 10 OTP requests per 10 minutes).
 */
const checkRateLimit = (identifier, maxRequests = 10, windowMs = 10 * 60 * 1000) => {
  const now = Date.now();
  const timestamps = rateLimitStore.get(identifier) || [];
  const recent = timestamps.filter(ts => now - ts < windowMs);

  if (recent.length >= maxRequests) {
    const oldest = recent[0];
    const waitSeconds = Math.ceil((oldest + windowMs - now) / 1000);
    throw new Error(`Too many verification requests. Please wait ${waitSeconds} seconds before trying again.`);
  }

  recent.push(now);
  rateLimitStore.set(identifier, recent);
};

/**
 * Loads an OTP record strictly matching (normalizedEmail, purpose) from memory, local DB, or Firestore.
 */
const loadOtpRecord = async (normalizedEmail, normalizedPurpose) => {
  const storeKey = `${normalizedEmail}:${normalizedPurpose}`;
  const docId = getOtpDocId(normalizedEmail, normalizedPurpose);

  let record = otpStore.get(storeKey);
  if (record) return record;

  try {
    const dbRecord = db.findOne('otps', o => o.email === normalizedEmail && o.purpose === normalizedPurpose);
    if (dbRecord) {
      record = {
        docId: dbRecord.id || docId,
        verificationId: dbRecord.verificationId || docId,
        email: dbRecord.email,
        purpose: dbRecord.purpose,
        role: dbRecord.role || null,
        userId: dbRecord.userId || null,
        registrationId: dbRecord.registrationId || null,
        hash: dbRecord.otpHash || dbRecord.hash,
        otpHash: dbRecord.otpHash || dbRecord.hash,
        expiresAt: dbRecord.expiresAtMs || new Date(dbRecord.expiresAt).getTime(),
        resendAfter: dbRecord.resendAfterMs || (dbRecord.resendAfter ? new Date(dbRecord.resendAfter).getTime() : 0),
        attempts: dbRecord.attempts || 0,
        verified: Boolean(dbRecord.verified),
        createdAt: dbRecord.createdAt
      };
      otpStore.set(storeKey, record);
      return record;
    }
  } catch (_) {}

  try {
    const firestore = getFirestore();
    if (firestore) {
      const docSnap = await firestore.collection('otps').doc(docId).get();
      if (docSnap.exists) {
        const d = docSnap.data();
        record = {
          docId: docSnap.id,
          verificationId: d.verificationId || docSnap.id,
          email: d.email,
          purpose: d.purpose || normalizedPurpose,
          role: d.role || null,
          userId: d.userId || null,
          registrationId: d.registrationId || null,
          hash: d.otpHash || d.hash,
          otpHash: d.otpHash || d.hash,
          expiresAt: d.expiresAtMs || (d.expiresAt?.toDate ? d.expiresAt.toDate().getTime() : new Date(d.expiresAt).getTime()),
          resendAfter: d.resendAfterMs || (d.resendAfter ? new Date(d.resendAfter).getTime() : 0),
          attempts: d.attempts || 0,
          verified: Boolean(d.verified),
          createdAt: d.createdAt
        };
        otpStore.set(storeKey, record);
        return record;
      }
    }
  } catch (err) {
    console.warn('[Cloud Firestore OTP Lookup Warning]:', err.message);
  }

  return null;
};

/**
 * Invalidates and deletes an OTP record (used after consumption, expiry, max attempts, or failed SMTP send).
 */
const invalidateOTP = async (email, purpose = 'registration') => {
  if (!email) return;
  const normalizedEmail = String(email).toLowerCase().trim();
  const normalizedPurpose = String(purpose || 'registration').toLowerCase().trim();
  const storeKey = `${normalizedEmail}:${normalizedPurpose}`;
  const docId = getOtpDocId(normalizedEmail, normalizedPurpose);

  otpStore.delete(storeKey);

  try {
    const existing = db.findOne('otps', o => o.email === normalizedEmail && o.purpose === normalizedPurpose);
    if (existing) db.delete('otps', existing.id);
  } catch (_) {}

  try {
    const firestore = getFirestore();
    if (firestore) {
      await firestore.collection('otps').doc(docId).delete().catch(() => {});
    }
  } catch (_) {}
};

/**
 * Creates, hashes, and stores an OTP in the database 'otps' table.
 * Plaintext OTP is returned ONLY for immediate SMTP email transmission.
 * The database receives exclusively the cryptographic hash.
 */
const createAndStoreOTP = async (identifier, purpose = 'registration', clientIp = null, metadata = {}) => {
  if (!identifier || typeof identifier !== 'string' || !identifier.trim()) {
    throw new Error('A valid email address is required for OTP generation.');
  }

  const normalizedEmail = identifier.toLowerCase().trim();
  const normalizedPurpose = String(purpose || 'registration').toLowerCase().trim();
  const config = getOtpConfig();

  // Enforce IP and identifier sliding-window rate limits
  if (clientIp) checkRateLimit(`ip:${clientIp}`);
  checkRateLimit(`id:${normalizedEmail}`);

  const storeKey = `${normalizedEmail}:${normalizedPurpose}`;
  const now = Date.now();
  const docId = getOtpDocId(normalizedEmail, normalizedPurpose);

  // Check cooldown across both memory and persisted store (important for serverless)
  const existing = await loadOtpRecord(normalizedEmail, normalizedPurpose);
  if (existing && existing.resendAfter && existing.resendAfter > now && !existing.verified) {
    const remainingSeconds = Math.ceil((existing.resendAfter - now) / 1000);
    throw new Error(`Please wait ${remainingSeconds} second(s) before requesting another verification code.`);
  }

  const expiresAt = now + config.expiryMs;
  const resendAfter = now + config.cooldownMs;
  const plainOtp = generateOTP();
  const hashed = hashOtp(normalizedEmail, plainOtp, normalizedPurpose);
  const verificationId = `ver_${now}_${crypto.randomBytes(4).toString('hex')}`;
  const role = metadata.role ? String(metadata.role).toLowerCase().trim() : null;
  const userId = metadata.userId || null;
  const registrationId = metadata.registrationId || verificationId;

  const otpRecord = {
    id: docId,
    verificationId,
    registrationId,
    userId,
    role,
    email: normalizedEmail,
    purpose: normalizedPurpose,
    otpHash: hashed, // Stored in HASHED form only
    hash: hashed,
    expiresAt: new Date(expiresAt).toISOString(),
    expiresAtMs: expiresAt,
    resendAfter: new Date(resendAfter).toISOString(),
    resendAfterMs: resendAfter,
    attempts: 0,
    maxAttempts: config.maxAttempts,
    verified: false,
    createdAt: new Date(now).toISOString(),
    updatedAt: new Date(now).toISOString()
  };

  // 1. Update In-Memory cache (previous OTP immediately superseded)
  otpStore.set(storeKey, {
    docId,
    verificationId,
    registrationId,
    userId,
    role,
    email: normalizedEmail,
    hash: hashed,
    otpHash: hashed,
    expiresAt,
    resendAfter,
    attempts: 0,
    verified: false,
    purpose: normalizedPurpose,
    createdAt: now
  });

  // 2. Persist to local database 'otps' table (upsert)
  try {
    const existingDbOtp = db.findOne('otps', o => o.email === normalizedEmail && o.purpose === normalizedPurpose);
    if (existingDbOtp) {
      db.update('otps', existingDbOtp.id, otpRecord);
    } else {
      db.create('otps', otpRecord);
    }
  } catch (err) {
    console.warn('[Database OTP Storage] Local storage warning:', err.message);
  }

  // 3. Persist to Cloud Firestore 'otps' collection in HASHED form
  try {
    const firestore = getFirestore();
    if (firestore) {
      await firestore.collection('otps').doc(docId).set(otpRecord);
      console.log(`[Cloud Firestore otps] Persisted OTP hash for ${normalizedEmail} (${normalizedPurpose}${role ? `/${role}` : ''})`);
    }
  } catch (e) {
    console.warn('[Cloud Firestore otps] Sync warning:', e.message);
  }

  return plainOtp;
};

/**
 * Verifies an incoming OTP code against the stored hash in the database 'otps' table.
 * Enforces strict email + purpose + role binding, attempt limits, and expiration.
 */
const verifyOTP = async (email, otp, purpose = 'registration', expectedRole = null) => {
  if (!email || !otp) {
    return { success: false, code: 'OTP_MISSING', message: 'Email and 6-digit verification code are required.' };
  }

  const normalizedEmail = email.toLowerCase().trim();
  const normalizedPurpose = String(purpose || 'registration').toLowerCase().trim();
  const config = getOtpConfig();
  const now = Date.now();
  const docId = getOtpDocId(normalizedEmail, normalizedPurpose);

  const record = await loadOtpRecord(normalizedEmail, normalizedPurpose);

  if (!record) {
    return {
      success: false,
      code: 'OTP_NOT_FOUND',
      message: 'No active verification code found for this email. Please request a new code.'
    };
  }

  // Prevent replay of already verified OTP
  if (record.verified) {
    return {
      success: false,
      code: 'OTP_ALREADY_USED',
      message: 'This verification code has already been used. Please request a new code.'
    };
  }

  // Enforce strict role binding if specified
  if (expectedRole && record.role && record.role.toLowerCase() !== String(expectedRole).toLowerCase().trim()) {
    return {
      success: false,
      code: 'OTP_ROLE_MISMATCH',
      message: `This verification code was not issued for ${expectedRole} verification.`
    };
  }

  // Expiration check
  if (!record.expiresAt || record.expiresAt < now) {
    await invalidateOTP(normalizedEmail, normalizedPurpose);
    return {
      success: false,
      code: 'OTP_EXPIRED',
      message: 'Verification code has expired. Please request a fresh code.'
    };
  }

  // Max attempts enforcement
  if (record.attempts >= config.maxAttempts) {
    await invalidateOTP(normalizedEmail, normalizedPurpose);
    return {
      success: false,
      code: 'OTP_ATTEMPTS_EXCEEDED',
      message: `Maximum verification attempts (${config.maxAttempts}) exceeded. This code has been invalidated for security. Please request a new code.`
    };
  }

  const cleanOtp = String(otp).trim().replace(/\s+/g, '');
  if (!/^\d{6}$/.test(cleanOtp)) {
    return {
      success: false,
      code: 'OTP_INVALID_FORMAT',
      message: 'Verification code must be exactly 6 numeric digits.'
    };
  }

  const incomingHash = hashOtp(normalizedEmail, cleanOtp, normalizedPurpose);
  const targetHash = record.otpHash || record.hash;
  const isMatch = timingSafeHashCompare(incomingHash, targetHash);

  if (!isMatch) {
    record.attempts += 1;
    const remaining = config.maxAttempts - record.attempts;

    try {
      const existing = db.findOne('otps', o => o.email === normalizedEmail && o.purpose === normalizedPurpose);
      if (existing) {
        db.update('otps', existing.id, {
          attempts: record.attempts,
          updatedAt: new Date().toISOString()
        });
      }
    } catch (_) {}

    try {
      const firestore = getFirestore();
      if (firestore) {
        await firestore.collection('otps').doc(record.docId || docId).update({
          attempts: record.attempts,
          updatedAt: new Date().toISOString()
        }).catch(() => {});
      }
    } catch (_) {}

    return {
      success: false,
      code: remaining > 0 ? 'OTP_INCORRECT' : 'OTP_ATTEMPTS_EXCEEDED',
      message: remaining > 0
        ? `Verification code incorrect. ${remaining} attempt(s) remaining.`
        : 'Maximum attempts exceeded. This verification code has been invalidated.'
    };
  }

  // Code verified successfully
  record.verified = true;
  record.attempts += 1;

  try {
    const existing = db.findOne('otps', o => o.email === normalizedEmail && o.purpose === normalizedPurpose);
    if (existing) {
      db.update('otps', existing.id, {
        verified: true,
        attempts: record.attempts,
        verifiedAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      });
    }
  } catch (_) {}

  try {
    const firestore = getFirestore();
    if (firestore) {
      await firestore.collection('otps').doc(record.docId || docId).update({
        verified: true,
        attempts: record.attempts,
        verifiedAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      }).catch(() => {});
    }
  } catch (_) {}

  return {
    success: true,
    verified: true,
    verificationId: record.verificationId,
    role: record.role,
    userId: record.userId,
    message: 'Email verified successfully!'
  };
};

const isEmailVerified = async (email, purpose = 'registration', expectedRole = null) => {
  if (!email) return false;
  const normalizedEmail = email.toLowerCase().trim();
  const normalizedPurpose = String(purpose || 'registration').toLowerCase().trim();
  const now = Date.now();

  const record = await loadOtpRecord(normalizedEmail, normalizedPurpose);
  if (!record || !record.verified) return false;
  if (!record.expiresAt || record.expiresAt < now) return false;
  if (expectedRole && record.role && record.role.toLowerCase() !== String(expectedRole).toLowerCase().trim()) {
    return false;
  }
  return true;
};

const consumeVerifiedOTP = async (email, purpose = 'registration') => {
  await invalidateOTP(email, purpose);
};

// Periodic garbage collection for expired entries (runs every 5 minutes)
setInterval(() => {
  const now = Date.now();
  for (const [key, value] of otpStore.entries()) {
    if (value.expiresAt < now) {
      otpStore.delete(key);
    }
  }
}, 5 * 60 * 1000).unref();

module.exports = {
  createAndStoreOTP,
  verifyOTP,
  isEmailVerified,
  isContactVerified: isEmailVerified,
  consumeVerifiedOTP,
  invalidateOTP,
  getOtpConfig,
  getOtpDocId,
  hashOtp
};
