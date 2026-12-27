const db = require('../data/dbStorage');
const { defaultSplitWorkouts } = require('../data/seedData');
const workoutLibrary = require('../data/workoutLibrary.json');
const {
  generatePersonalizedWorkoutPlan,
  getAlternativesForExercise
} = require('../services/workoutGeneratorService');

exports.getWorkoutLibrary = async (req, res) => {
  try {
    const { level, muscle } = req.query;
    if (level && workoutLibrary[level.toLowerCase()]) {
      let list = workoutLibrary[level.toLowerCase()];
      if (muscle && muscle !== 'All') {
        list = list.filter(ex => ex.targetMuscle.toLowerCase() === muscle.toLowerCase());
      }
      return res.status(200).json({ success: true, count: list.length, exercises: list });
    }
    return res.status(200).json({ success: true, library: workoutLibrary });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

exports.getWorkouts = async (req, res) => {
  try {
    let plan = db.findOne('workoutPlans', p => p.userId === req.userId);
    const preferences = db.findOne('workoutPreferences', p => p.userId === req.userId) || null;

    // If no plan exists yet, create default plan for user
    if (!plan) {
      const user = db.findById('users', req.userId);
      const goal = user?.primaryGoal || 'Bulking';
      const days = defaultSplitWorkouts[user?.fitnessLevel?.toLowerCase()] || defaultSplitWorkouts[goal.toLowerCase()] || defaultSplitWorkouts.intermediate || defaultSplitWorkouts.bulking;

      plan = db.create('workoutPlans', {
        userId: req.userId,
        goal,
        splitName: `7-Day Intermediate Workout Plan`,
        activeDayIndex: 0,
        days: JSON.parse(JSON.stringify(days)),
        history: []
      });
    }

    return res.status(200).json({
      success: true,
      plan,
      preferences
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

exports.createWorkout = async (req, res) => {
  try {
    const { dayIndex = 0, exercise } = req.body;
    let plan = db.findOne('workoutPlans', p => p.userId === req.userId);

    if (!plan) {
      return res.status(404).json({ success: false, message: 'Workout plan not found for user.' });
    }

    if (!exercise || !exercise.name) {
      return res.status(400).json({ success: false, message: 'Exercise name is required.' });
    }

    const newExercise = {
      id: `ex_${Date.now()}`,
      name: exercise.name,
      targetMuscle: exercise.targetMuscle || 'General',
      sets: Number(exercise.sets) || 3,
      reps: exercise.reps || '10-12',
      weight: exercise.weight || '20 kg',
      restTime: Number(exercise.restTime) || 60,
      instructions: exercise.instructions || 'Perform with controlled form.',
      completed: false
    };

    if (plan.days[dayIndex]) {
      plan.days[dayIndex].exercises.push(newExercise);
      db.update('workoutPlans', plan.id, { days: plan.days });
    }

    return res.status(201).json({
      success: true,
      message: 'Exercise added to workout day.',
      exercise: newExercise,
      plan
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

exports.updateWorkout = async (req, res) => {
  try {
    const { id } = req.params; // Exercise id or plan day
    const { dayIndex, completed, weight, reps, sets, completedSets } = req.body;
    let plan = db.findOne('workoutPlans', p => p.userId === req.userId);

    if (!plan) {
      return res.status(404).json({ success: false, message: 'Workout plan not found.' });
    }

    let updatedExercise = null;
    plan.days.forEach(day => {
      day.exercises.forEach(ex => {
        if (ex.id === id) {
          if (completed !== undefined) ex.completed = completed;
          if (weight !== undefined) ex.weight = weight;
          if (reps !== undefined) ex.reps = reps;
          if (sets !== undefined) ex.sets = Number(sets);
          if (completedSets !== undefined) ex.completedSets = completedSets;
          updatedExercise = ex;
        }
      });
    });

    if (dayIndex !== undefined && dayIndex >= 0 && dayIndex < plan.days.length) {
      plan.activeDayIndex = dayIndex;
    }

    db.update('workoutPlans', plan.id, { days: plan.days, activeDayIndex: plan.activeDayIndex });

    return res.status(200).json({
      success: true,
      message: 'Workout updated.',
      exercise: updatedExercise,
      plan
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

exports.deleteWorkout = async (req, res) => {
  try {
    const { id } = req.params; // Exercise ID to remove
    let plan = db.findOne('workoutPlans', p => p.userId === req.userId);

    if (!plan) {
      return res.status(404).json({ success: false, message: 'Workout plan not found.' });
    }

    plan.days.forEach(day => {
      day.exercises = day.exercises.filter(ex => ex.id !== id);
    });

    db.update('workoutPlans', plan.id, { days: plan.days });

    return res.status(200).json({
      success: true,
      message: 'Exercise deleted from workout routine.',
      plan
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

exports.completeWorkout = async (req, res) => {
  try {
    const { dayIndex = 0, durationMinutes = 55 } = req.body;
    let plan = db.findOne('workoutPlans', p => p.userId === req.userId);

    if (!plan) {
      return res.status(404).json({ success: false, message: 'Plan not found.' });
    }

    const currentDay = plan.days[dayIndex] || plan.days[0];
    const completedCount = currentDay.exercises.filter(e => e.completed).length;

    // Estimate volume
    let totalVolume = 0;
    currentDay.exercises.forEach(ex => {
      const wMatch = (ex.weight || '').match(/\d+/);
      const rMatch = (ex.reps || '').match(/\d+/);
      const w = wMatch ? Number(wMatch[0]) : 20;
      const r = rMatch ? Number(rMatch[0]) : 10;
      totalVolume += (ex.sets || 3) * r * w;
    });

    const historyRecord = {
      date: new Date().toISOString().split('T')[0],
      dayName: currentDay.dayName,
      durationMinutes: Number(durationMinutes),
      exercisesCompleted: completedCount,
      totalVolumeKg: totalVolume
    };

    plan.history.unshift(historyRecord);

    // Advance to next day split
    const nextDayIndex = (dayIndex + 1) % plan.days.length;
    plan.activeDayIndex = nextDayIndex;

    // Reset completion checkboxes for fresh session next time
    currentDay.exercises.forEach(e => e.completed = false);

    db.update('workoutPlans', plan.id, {
      days: plan.days,
      history: plan.history,
      activeDayIndex: nextDayIndex
    });

    // Update user streak
    const user = db.findById('users', req.userId);
    if (user) {
      db.update('users', req.userId, { streak: (user.streak || 0) + 1 });
    }

    return res.status(200).json({
      success: true,
      message: `Workout "${currentDay.dayName}" recorded successfully!`,
      session: historyRecord,
      streak: (user?.streak || 0) + 1,
      plan
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

exports.resetSplit = async (req, res) => {
  try {
    const { goal = 'Intermediate' } = req.body;
    const baseSplit = defaultSplitWorkouts[goal.toLowerCase()] || defaultSplitWorkouts.intermediate || defaultSplitWorkouts.bulking;

    let plan = db.findOne('workoutPlans', p => p.userId === req.userId);
    const freshDays = JSON.parse(JSON.stringify(baseSplit));

    if (plan) {
      db.update('workoutPlans', plan.id, {
        goal,
        splitName: `7-Day ${goal} Split`,
        activeDayIndex: 0,
        days: freshDays
      });
      plan = db.findById('workoutPlans', plan.id);
    } else {
      plan = db.create('workoutPlans', {
        userId: req.userId,
        goal,
        splitName: `7-Day ${goal} Split`,
        activeDayIndex: 0,
        days: freshDays,
        history: []
      });
    }

    return res.status(200).json({
      success: true,
      message: `Workout split reset to ${goal} 7-day cycle.`,
      plan
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

exports.getPreferences = async (req, res) => {
  try {
    const preferences = db.findOne('workoutPreferences', p => p.userId === req.userId) || null;
    return res.status(200).json({
      success: true,
      preferences
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

exports.generateCustomPlan = async (req, res) => {
  try {
    const user = db.findById('users', req.userId) || {};
    const { preferences, plan: generatedPlan } = generatePersonalizedWorkoutPlan(req.body || {}, user);

    let savedPrefs = db.findOne('workoutPreferences', p => p.userId === req.userId);
    if (savedPrefs) {
      db.update('workoutPreferences', savedPrefs.id, { ...preferences, userId: req.userId });
      savedPrefs = db.findById('workoutPreferences', savedPrefs.id);
    } else {
      savedPrefs = db.create('workoutPreferences', { ...preferences, userId: req.userId });
    }

    let existingPlan = db.findOne('workoutPlans', p => p.userId === req.userId);
    if (existingPlan) {
      db.update('workoutPlans', existingPlan.id, {
        ...generatedPlan,
        userId: req.userId,
        history: existingPlan.history || []
      });
      existingPlan = db.findById('workoutPlans', existingPlan.id);
    } else {
      existingPlan = db.create('workoutPlans', {
        ...generatedPlan,
        userId: req.userId,
        history: []
      });
    }

    // Keep user profile stats aligned if user exists
    if (user && user.id) {
      db.update('users', req.userId, {
        age: preferences.age,
        gender: preferences.gender,
        height: preferences.heightCm,
        weight: preferences.weightKg,
        fitnessLevel: preferences.fitnessLevel,
        primaryGoal: preferences.fitnessGoal
      });
    }

    return res.status(200).json({
      success: true,
      message: `Personalized ${preferences.workoutDaysPerWeek}-day ${preferences.fitnessGoal} plan generated and saved!`,
      preferences: savedPrefs,
      plan: existingPlan
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

exports.getAlternatives = async (req, res) => {
  try {
    const { exerciseName = '', targetMuscle = 'Chest', availableEquipment, injuries, fitnessLevel } = req.query;
    const savedPrefs = db.findOne('workoutPreferences', p => p.userId === req.userId) || {};

    const alternatives = getAlternativesForExercise({
      exerciseName,
      targetMuscle,
      availableEquipment: availableEquipment || savedPrefs.availableEquipment || 'Full Gym',
      injuries: injuries !== undefined ? injuries : (savedPrefs.injuries || ''),
      fitnessLevel: fitnessLevel || savedPrefs.fitnessLevel || 'Intermediate'
    });

    return res.status(200).json({
      success: true,
      alternatives
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

exports.replaceExercise = async (req, res) => {
  try {
    const { dayIndex = 0, exerciseId, replacement } = req.body;
    if (!exerciseId || !replacement || !replacement.name) {
      return res.status(400).json({ success: false, message: 'exerciseId and replacement exercise are required.' });
    }

    const plan = db.findOne('workoutPlans', p => p.userId === req.userId);
    if (!plan) {
      return res.status(404).json({ success: false, message: 'Workout plan not found.' });
    }

    const day = plan.days[dayIndex];
    if (!day) {
      return res.status(400).json({ success: false, message: 'Invalid workout day index.' });
    }

    const idx = day.exercises.findIndex(e => e.id === exerciseId);
    if (idx === -1) {
      return res.status(404).json({ success: false, message: 'Exercise not found on selected day.' });
    }

    const oldEx = day.exercises[idx];
    day.exercises[idx] = {
      ...oldEx,
      id: `ex_${Date.now()}_${idx}`,
      name: replacement.name,
      targetMuscle: replacement.targetMuscle || oldEx.targetMuscle,
      equipment: replacement.equipment || oldEx.equipment,
      difficulty: replacement.difficulty || oldEx.difficulty,
      sets: Number(replacement.sets) || oldEx.sets,
      reps: replacement.reps || oldEx.reps,
      weight: replacement.weight || oldEx.weight,
      restTime: Number(replacement.restTime) || oldEx.restTime,
      imageUrl: replacement.imageUrl || oldEx.imageUrl,
      instructions: replacement.instructions || oldEx.instructions,
      technique: replacement.technique || replacement.instructions || oldEx.technique,
      breathing: replacement.breathing || oldEx.breathing,
      commonMistakes: replacement.commonMistakes || oldEx.commonMistakes,
      completed: false
    };

    db.update('workoutPlans', plan.id, { days: plan.days });

    return res.status(200).json({
      success: true,
      message: `Replaced "${oldEx.name}" with "${replacement.name}".`,
      plan
    });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};
