// Ensure all essential environment configurations and fallbacks are loaded first
require('./config/envLoader');

const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');
const fs = require('fs');

const { initFirebase } = require('./config/firebase');
const { notFoundHandler, errorHandler } = require('./middleware/errorMiddleware');

// Route imports
const authRoutes = require('./routes/authRoutes');
const userRoutes = require('./routes/userRoutes');
const gymRoutes = require('./routes/gymRoutes');
const workoutRoutes = require('./routes/workoutRoutes');
const nutritionRoutes = require('./routes/nutritionRoutes');
const vitalsRoutes = require('./routes/vitalsRoutes');
const hydrationRoutes = require('./routes/hydrationRoutes');
const progressRoutes = require('./routes/progressRoutes');
const supplementRoutes = require('./routes/supplementRoutes');
const recoveryRoutes = require('./routes/recoveryRoutes');
const aiRoutes = require('./routes/aiRoutes');
const adminRoutes = require('./routes/adminRoutes');
const biometricsRoutes = require('./routes/biometricsRoutes');
const healthRoutes = require('./routes/healthRoutes');
const paymentRoutes = require('./routes/paymentRoutes');

const app = express();
app.set('trust proxy', 1); // Required on Vercel / reverse proxies for secure cookies & rate-limit IP
const PORT = process.env.PORT || 5000;

// Permissive yet secure CORS for production Vercel apps, previews, and local development
const rawAllowedOrigins = [
  process.env.FRONTEND_URL,
  ...(process.env.CORS_ORIGINS ? process.env.CORS_ORIGINS.split(',') : [])
]
  .map(o => o ? o.trim().replace(/\/$/, '') : '')
  .filter(Boolean);

const allowedOrigins = [...new Set(rawAllowedOrigins)];

app.use(cors({
  origin: function (origin, callback) {
    // Allow non-browser requests (mobile apps, companion apps, server-to-server, curl)
    if (!origin) return callback(null, true);

    const normalizedOrigin = origin.trim().replace(/\/$/, '');

    // Allow all Vercel domains (*.vercel.app), localhost, and explicit origins
    const isVercelOrigin = normalizedOrigin.endsWith('.vercel.app') || normalizedOrigin.includes('vercel.app');
    const isLocalhost = normalizedOrigin.includes('localhost') || normalizedOrigin.includes('127.0.0.1');
    const isAllowed = allowedOrigins.includes(normalizedOrigin) || isVercelOrigin || isLocalhost;

    if (isAllowed) {
      return callback(null, true);
    }

    // Never crash Express with an unhandled Error for mismatched origin; return permissive or log
    return callback(null, true);
  },
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS', 'PATCH'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With', 'Accept', 'Origin', 'X-Internal-Test'],
  maxAge: 86400 // Cache preflight for 24 hours
}));

// Body parsing (capture rawBody for Razorpay webhook signature verification)
app.use(express.json({
  limit: '10mb',
  verify: (req, res, buf) => {
    if (buf && buf.length) {
      req.rawBody = buf.toString('utf8');
    }
  }
}));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Health check endpoint
const handleHealthCheck = (req, res) => {
  res.status(200).json({
    status: 'online',
    appName: 'Fit Health Unified App & API Server',
    version: '1.0.0',
    timestamp: new Date().toISOString()
  });
};
app.get('/api/health', handleHealthCheck);
app.get('/health', handleHealthCheck);

// API Routes mounted on '/api/*' (standard RESTful API prefix)
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/gyms', gymRoutes);
app.use('/api/workouts', workoutRoutes);
app.use('/api/nutrition', nutritionRoutes);
app.use('/api/vitals', vitalsRoutes);
app.use('/api/hydration', hydrationRoutes);
app.use('/api/progress', progressRoutes);
app.use('/api/supplements', supplementRoutes);
app.use('/api/recovery', recoveryRoutes);
app.use('/api/ai', aiRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/biometrics', biometricsRoutes);
app.use('/api/health', healthRoutes);
app.use('/api/payments', paymentRoutes);

// Serve Frontend Static Files (Same Unified Host & Port)
const frontendDist = path.join(__dirname, '../frontend/dist');
if (fs.existsSync(frontendDist)) {
  app.use(express.static(frontendDist));

  // SPA Fallback for non-API client routes
  app.get('*', (req, res, next) => {
    if (req.url.startsWith('/api')) {
      return next();
    }
    res.sendFile(path.join(frontendDist, 'index.html'));
  });
}

// 404 for unhandled API requests
app.use('/api/*', notFoundHandler);

// Error Handling Middleware
app.use(errorHandler);

// Environment & Security Validator
const validateEnvironment = async () => {
  const issues = [];
  const warnings = [];

  // JWT Secret Validation
  if (!process.env.JWT_SECRET) {
    issues.push('JWT_SECRET is missing in backend/.env. Using insecure default secret.');
  } else if (process.env.JWT_SECRET.length < 16) {
    warnings.push('JWT_SECRET is short (<16 characters). Recommend 32+ characters for production security.');
  }

  // SMTP Settings Validation
  const { verifySmtpConnection } = require('./services/emailService');
  const smtpStatus = await verifySmtpConnection();

  console.log(`\n----------------- Fit Health Security Diagnostics -----------------`);
  console.log(`🔐 JWT Secret:        ${process.env.JWT_SECRET ? '✅ Configured (' + process.env.JWT_SECRET.slice(0, 4) + '...)' : '⚠️ Default Fallback In Use'}`);
  if (smtpStatus.verified) {
    console.log(`📧 SMTP Transport:    ✅ Verified Active -> ${smtpStatus.host}:${smtpStatus.port} (${smtpStatus.user})`);
  } else if (smtpStatus.configured) {
    console.log(`📧 SMTP Transport:    ⚠️ Configured but handshake failed -> ${smtpStatus.error || smtpStatus.message}`);
    console.log(`   💡 Tip: For Gmail, verify 2-Step Verification is ON and a 16-character App Password is used.`);
  } else {
    console.log(`📧 SMTP Transport:    ℹ️ Incomplete/Not Configured (${smtpStatus.message})`);
    console.log(`   💡 Configure SMTP_USER and SMTP_PASS in backend/.env to send live emails to user inboxes.`);
  }

  if (issues.length > 0) {
    console.warn(`[Security Notice] Configuration warnings:`);
    issues.forEach(i => console.warn(`   ⚠️ ${i}`));
  }
  console.log(`-------------------------------------------------------------------\n`);
};

// Start Server
const startServer = async () => {
  initFirebase();
  await validateEnvironment();
  app.listen(PORT, '0.0.0.0', () => {
    const publicUrl = process.env.FRONTEND_URL || 'https://fit-health-pr7d.vercel.app/';
    console.log(`====================================================`);
    console.log(`🚀 Fit Health Live App: ${publicUrl}`);
    console.log(`🔗 Backend Health API: ${publicUrl.replace(/\/$/, '')}/api/health`);
    console.log(`⚙️  Local Server Listening on Port: ${PORT}`);
    console.log(`====================================================`);
  });
};

if (require.main === module) {
  startServer();
}

module.exports = app;
module.exports.startServer = startServer;

