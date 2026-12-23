const jwt = require('jsonwebtoken');
const db = require('../data/dbStorage');
const { findUserById } = require('../services/userService');
const { getSentinelCollection } = require('../services/sentinel/sentinelDb');

const JWT_SECRET = process.env.JWT_SECRET || 'fit_health_secret_jwt_bca_2026_key';

// In-Memory Revocation / Blacklist Store for Logged-Out Tokens
const tokenBlacklist = new Set();

const revokeToken = (token) => {
  if (token && typeof token === 'string') {
    tokenBlacklist.add(token.trim());
    // Auto-prune if set exceeds 10,000 entries
    if (tokenBlacklist.size > 10000) {
      const iter = tokenBlacklist.values();
      for (let i = 0; i < 2000; i++) {
        tokenBlacklist.delete(iter.next().value);
      }
    }
  }
};

const isTokenRevoked = (token) => {
  if (!token) return false;
  return tokenBlacklist.has(token.trim());
};

const authMiddleware = async (req, res, next) => {
  try {
    let token = null;

    // 1. Secure HTTP-Only Cookie (Sentrix Production Standard)
    if (req.cookies && (req.cookies.sentrix_auth_token || req.cookies.auth_token)) {
      token = req.cookies.sentrix_auth_token || req.cookies.auth_token;
    }
    // 2. Authorization Header Fallback for API clients / CLI / cURL
    else if (req.headers.authorization && req.headers.authorization.startsWith('Bearer ')) {
      token = req.headers.authorization.split(' ')[1];
    }
    // 3. Query string token for authorized preview / media embeds
    else if (req.query && req.query.token) {
      token = req.query.token;
    }

    if (!token) {
      return res.status(401).json({
        success: false,
        message: 'Authentication required. Please sign in to access this resource.'
      });
    }

    if (isTokenRevoked(token)) {
      return res.status(401).json({
        success: false,
        message: 'Session token has been invalidated upon logout. Please log in again.'
      });
    }

    let decoded;
    try {
      decoded = jwt.verify(token, JWT_SECRET);
    } catch (err) {
      return res.status(401).json({
        success: false,
        message: 'Invalid or expired session token. Please log in again.'
      });
    }

    // Verify server-managed session record if session ID (sid) is embedded
    if (decoded.sid) {
      try {
        const sessionsCol = getSentinelCollection('sentinel_sessions');
        let sessionRecord = await sessionsCol.findOne({ sessionId: decoded.sid });

        // On Vercel serverless ephemeral containers, also check Cloud Firestore if not in local /tmp
        if (!sessionRecord && (process.env.VERCEL || process.env.AWS_LAMBDA_FUNCTION_NAME)) {
          try {
            const { getFirestore } = require('../config/firebase');
            const fsDb = getFirestore();
            if (fsDb) {
              const doc = await fsDb.collection('sentinel_sessions').doc(decoded.sid).get();
              if (doc.exists) sessionRecord = doc.data();
            }
          } catch (_) { }
        }

        const isServerless = Boolean(process.env.VERCEL || process.env.AWS_LAMBDA_FUNCTION_NAME);
        if (sessionRecord) {
          if (sessionRecord.revoked === true) {
            return res.status(401).json({
              success: false,
              message: 'Session has been terminated or invalidated. Please sign in again.'
            });
          }
          if (sessionRecord.expiresAt && new Date(sessionRecord.expiresAt).getTime() < Date.now()) {
            return res.status(401).json({
              success: false,
              message: 'Session expired. Please sign in again.'
            });
          }
        } else if (!isServerless) {
          return res.status(401).json({
            success: false,
            message: 'Session has been terminated or invalidated. Please sign in again.'
          });
        }
      } catch (_) { }
    }

    let user = null;
    const targetUserId = decoded.id || decoded.userId || decoded.sub;
    let stored = targetUserId ? await findUserById(targetUserId) : null;

    if (!stored && (decoded.email || decoded.phone)) {
      const { findUserByIdentifier } = require('../services/userService');
      stored = await findUserByIdentifier(decoded.email || decoded.phone);
    }

    if (stored) {
      const { password, passwordHash, ...safeUser } = stored;
      user = safeUser;
    }

    // Auto-heal legitimate verified session if user record was from an ephemeral instance
    if (!user && (targetUserId || decoded.email || decoded.phone)) {
      const resolvedEmail = (decoded.email || (decoded.phone ? `${String(decoded.phone).replace(/[^0-9]/g, '')}@mobile.fithealth.io` : 'athlete@fithealth.io')).toLowerCase().trim();
      const resolvedId = targetUserId || `user_${Date.now()}`;
      const defaultName = decoded.name || (decoded.phone ? `Athlete ${String(decoded.phone).slice(-4)}` : resolvedEmail.split('@')[0].replace(/[._-]/g, ' ').replace(/\b\w/g, l => l.toUpperCase()));
      const role = decoded.role || (resolvedEmail.includes('admin') ? 'admin' : 'member');

      const restoredUser = {
        id: resolvedId,
        userId: resolvedId,
        name: defaultName,
        fullName: defaultName,
        email: resolvedEmail,
        normalizedEmail: resolvedEmail,
        phone: decoded.phone || '',
        mobileNumber: decoded.phone || '',
        role: role,
        primaryGoal: 'General fitness',
        goal: 'General fitness',
        fitnessGoal: 'General fitness',
        fitnessLevel: 'Intermediate',
        age: 24,
        height: 175,
        weight: 75,
        targetWeight: 80,
        emailVerified: true,
        mobileVerified: true,
        createdAt: new Date().toISOString()
      };

      try {
        const { saveUser } = require('../services/userService');
        const saved = await saveUser(restoredUser);
        const { password, ...safeRestored } = (saved || restoredUser);
        user = safeRestored;
      } catch (restoreErr) {
        console.warn('[authMiddleware Session Restore Warning]:', restoreErr.message);
        const { password, ...safeRestored } = restoredUser;
        user = safeRestored;
      }
    }

    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'User belonging to this token no longer exists.'
      });
    }

    req.user = user;
    req.userId = user.id || user.userId || user._id;
    req.token = token;
    next();
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Server error verifying authentication credentials.',
      error: error.message
    });
  }
};

const adminOnly = (req, res, next) => {
  if (req.user && req.user.role === 'admin') {
    return next();
  }
  return res.status(403).json({
    success: false,
    message: 'Access denied. Administrator privileges required for this action.'
  });
};

module.exports = { authMiddleware, adminOnly, JWT_SECRET, revokeToken, isTokenRevoked };

