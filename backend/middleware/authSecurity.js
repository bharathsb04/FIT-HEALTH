/**
 * Sentrix / SentinelOps Production-Grade Auth Security Middleware
 * - Native cookie parser
 * - Login rate limiter (brute-force defense)
 * - CSRF verification
 * - Secure cookie configuration
 */

// 1. In-Memory Store for Login Rate Limiting (Tracks IP & Target Email)
const loginAttempts = new Map();
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000; // 15 minutes
const MAX_FAILED_ATTEMPTS = 5;

// Prune expired entries every 5 minutes
setInterval(() => {
  const now = Date.now();
  for (const [key, entry] of loginAttempts.entries()) {
    if (now - entry.firstAttemptAt > RATE_LIMIT_WINDOW_MS) {
      loginAttempts.delete(key);
    }
  }
}, 5 * 60 * 1000);

/**
 * Express middleware to parse incoming Cookie header into req.cookies
 */
const cookieParserMiddleware = (req, res, next) => {
  req.cookies = req.cookies || {};
  const cookieHeader = req.headers.cookie;
  if (cookieHeader) {
    const pairs = cookieHeader.split(';');
    for (const pair of pairs) {
      const idx = pair.indexOf('=');
      if (idx > -1) {
        const key = pair.slice(0, idx).trim();
        const val = pair.slice(idx + 1).trim();
        try {
          req.cookies[key] = decodeURIComponent(val);
        } catch (_) {
          req.cookies[key] = val;
        }
      }
    }
  }
  next();
};

/**
 * Sanitizes string inputs to prevent XSS / NoSQL operator injection
 */
const sanitizeString = (val, maxLen = 256) => {
  if (typeof val !== 'string') return '';
  return val
    .replace(/[\u0000-\u001F\u007F]/g, '')
    .replace(/[<>]/g, '')
    .trim()
    .slice(0, maxLen);
};

/**
 * Validates that a value is a non-empty plain string (blocks object-based NoSQL injection)
 */
const isPlainString = (val) => typeof val === 'string' && val.trim().length > 0;

/**
 * Login Rate Limiting Middleware
 * Prevents brute-force credential stuffing attacks
 */
const loginRateLimiter = (req, res, next) => {
  const ip = req.ip || req.headers['x-forwarded-for'] || req.connection?.remoteAddress || 'unknown-ip';
  const rawEmail = req.body?.email || req.body?.identifier || '';
  const email = typeof rawEmail === 'string' ? rawEmail.toLowerCase().trim() : 'invalid';
  const key = `${ip}:${email || 'general'}`;
  const now = Date.now();

  const record = loginAttempts.get(key);
  if (record) {
    if (now - record.firstAttemptAt < RATE_LIMIT_WINDOW_MS) {
      if (record.count >= MAX_FAILED_ATTEMPTS) {
        const remainingMinutes = Math.ceil((RATE_LIMIT_WINDOW_MS - (now - record.firstAttemptAt)) / 60000);
        return res.status(429).json({
          success: false,
          securityAlert: true,
          message: `Too many failed login attempts. Account temporarily locked for security. Please try again in ${remainingMinutes} minute(s).`
        });
      }
    } else {
      // Window expired, reset
      loginAttempts.delete(key);
    }
  }

  // Hook res.json to track failed logins or reset on success
  const originalJson = res.json.bind(res);
  res.json = (body) => {
    if (res.statusCode === 200 && body?.success) {
      // Reset rate limit on successful authentication
      loginAttempts.delete(key);
    } else if (res.statusCode === 401 || res.statusCode === 400) {
      // Increment failed attempt counter
      const existing = loginAttempts.get(key);
      if (existing && (now - existing.firstAttemptAt < RATE_LIMIT_WINDOW_MS)) {
        existing.count += 1;
        existing.lastAttemptAt = now;
      } else {
        loginAttempts.set(key, { count: 1, firstAttemptAt: now, lastAttemptAt: now });
      }
    }
    return originalJson(body);
  };

  next();
};

/**
 * Standard Production-Grade Cookie Options
 */
const getAuthCookieOptions = (isPermanent = true) => {
  const isProd = process.env.NODE_ENV === 'production';
  return {
    httpOnly: true, // Prevents JavaScript from reading the cookie (protects against XSS)
    secure: isProd, // Requires HTTPS in production
    sameSite: isProd ? 'strict' : 'lax', // CSRF protection
    path: '/',
    maxAge: isPermanent ? 7 * 24 * 60 * 60 * 1000 : undefined // 7 days or session
  };
};

/**
 * CSRF Protection Middleware
 * Verifies that mutating requests originate from authenticated browsers
 */
const csrfProtectionMiddleware = (req, res, next) => {
  const mutatingMethods = ['POST', 'PUT', 'DELETE', 'PATCH'];
  if (!mutatingMethods.includes(req.method)) {
    return next();
  }

  // Exempt public auth login/register endpoints and machine-to-machine collector ingest
  const fullPath = (req.originalUrl || req.url || req.path || '').split('?')[0];
  const exemptPaths = [
    '/api/auth/login',
    '/api/auth/login-otp',
    '/api/auth/register',
    '/api/auth/register-admin',
    '/api/auth/send-otp',
    '/api/auth/verify-otp',
    '/api/auth/send-email-otp',
    '/api/auth/verify-email-otp',
    '/api/auth/send-mobile-otp',
    '/api/auth/verify-mobile-otp',
    '/api/auth/forgot-password',
    '/api/auth/reset-password',
    '/api/auth/check-availability',
    '/api/sentinel/ingest'
  ];
  if (exemptPaths.some(p => fullPath.startsWith(p))) {
    return next();
  }

  // If request uses cookie session, enforce anti-CSRF custom header OR same-origin header
  if (req.cookies?.sentrix_auth_token || req.cookies?.auth_token) {
    const hasCustomHeader = Boolean(
      req.headers['x-requested-with'] ||
      req.headers['x-csrf-token'] ||
      req.headers['authorization']
    );
    const origin = req.headers['origin'] || req.headers['referer'] || '';
    const host = req.headers['host'] || '';
    const isSameOrigin = origin && host && origin.includes(host.split(':')[0]);

    if (!hasCustomHeader && !isSameOrigin) {
      return res.status(403).json({
        success: false,
        securityAlert: true,
        message: 'CSRF security validation failed: missing anti-CSRF header or valid origin.'
      });
    }
  }

  next();
};

module.exports = {
  cookieParserMiddleware,
  loginRateLimiter,
  getAuthCookieOptions,
  csrfProtectionMiddleware,
  sanitizeString,
  isPlainString
};
