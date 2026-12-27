const express = require('express');
const router = express.Router();
const supplementController = require('../controllers/supplementController');
const { authMiddleware } = require('../middleware/authMiddleware');

// Public / catalog endpoint
router.get('/', supplementController.getSupplements);

// Authenticated user-scoped shop & nutrition endpoints
router.get('/recommendations', authMiddleware, supplementController.getRecommendations);
router.get('/wishlist', authMiddleware, supplementController.getWishlist);
router.post('/wishlist', authMiddleware, supplementController.toggleWishlist);
router.get('/cart', authMiddleware, supplementController.getCart);
router.post('/cart', authMiddleware, supplementController.updateCart);
router.post('/log-nutrition', authMiddleware, supplementController.logSupplementNutrition);

module.exports = router;
