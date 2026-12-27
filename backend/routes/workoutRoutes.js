const express = require('express');
const router = express.Router();
const workoutController = require('../controllers/workoutController');
const { authMiddleware } = require('../middleware/authMiddleware');

router.use(authMiddleware);

router.get('/library', workoutController.getWorkoutLibrary);
router.get('/preferences', workoutController.getPreferences);
router.get('/alternatives', workoutController.getAlternatives);
router.post('/generate', workoutController.generateCustomPlan);
router.post('/replace', workoutController.replaceExercise);
router.get('/', workoutController.getWorkouts);
router.post('/', workoutController.createWorkout);
router.put('/:id', workoutController.updateWorkout);
router.delete('/:id', workoutController.deleteWorkout);
router.post('/complete', workoutController.completeWorkout);
router.post('/reset-split', workoutController.resetSplit);

module.exports = router;
