const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const { authMiddleware, adminOnly } = require('../middleware/authMiddleware');
const { loginRateLimiter } = require('../middleware/authSecurity');

// Member & Admin Registration
router.post('/register', authController.register);
router.post('/register-admin', authController.registerAdmin);
router.post('/admin/register', authController.registerAdmin); // Alias
router.post('/check-availability', authController.checkAvailability);

// Authentication (Password & OTP) with Login Rate Limiting
router.post('/login', loginRateLimiter, authController.login);
router.post('/login-otp', loginRateLimiter, authController.loginWithOTP);
router.post('/logout', authController.logout);

// Universal and Dedicated Email OTP Endpoints
router.post('/send-otp', authController.sendOTP);
router.post('/verify-otp', authController.verifyOTP);
router.post('/resend-otp', authController.resendOTP);

router.post('/send-email-otp', authController.sendEmailOTP);
router.post('/verify-email-otp', authController.verifyEmailOTP);

// Password recovery
router.post('/forgot-password', authController.forgotPassword);
router.post('/reset-password', authController.resetPassword);

// Protected authenticated profile & session verification endpoints
router.get('/me', authMiddleware, authController.getMe);
router.get('/verify', authMiddleware, authController.getMe);

module.exports = router;
