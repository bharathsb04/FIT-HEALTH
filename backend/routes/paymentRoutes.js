const express = require('express');
const router = express.Router();
const paymentController = require('../controllers/paymentController');
const { authMiddleware } = require('../middleware/authMiddleware');

router.get('/gateway-config', authMiddleware, paymentController.getGatewayConfig);
router.get('/my', authMiddleware, paymentController.getMyPayments);
router.post('/applications', authMiddleware, paymentController.createMembershipApplication);
router.post('/create-order', authMiddleware, paymentController.createOnlinePaymentOrder);
router.post('/verify', authMiddleware, paymentController.verifyOnlinePayment);
router.post('/fail-or-cancel', authMiddleware, paymentController.markPaymentFailedOrCancelled);
router.post('/webhook', paymentController.handleWebhook);

module.exports = router;
