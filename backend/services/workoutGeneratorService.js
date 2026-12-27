const workoutLibrary = require('../data/workoutLibrary.json');

/**
 * Curated exercise pool with equipment tags, injury contraindications,
 * difficulty, and local demonstration image paths.
 */
const EXERCISE_CATALOG = [
  // CHEST
  {
    name: 'Barbell Bench Press',
    targetMuscle: 'Chest',
    equipment: ['Full Gym'],
    difficulty: 'Intermediate',
    avoidForInjuries: ['shoulder'],
    baseWeightKg: 50,
    imageUrl: '/images/workouts/chest/bench-press.jpg',
    instructions: 'Lie flat on bench, grip bar slightly wider than shoulders, lower to mid-chest over 3s, press explosively.',
    breathing: 'Inhale on descent, exhale on press.',
    commonMistakes: ['Bouncing bar off chest', 'Flaring elbows 90 degrees']
  },
  {
    name: 'Incline Dumbbell Press',
    targetMuscle: 'Chest',
    equipment: ['Full Gym', 'Dumbbells'],
    difficulty: 'Intermediate',
    avoidForInjuries: ['shoulder'],
    baseWeightKg: 20,
    imageUrl: '/images/workouts/chest/incline-dumbbell-press.jpg',
    instructions: 'Set bench to 30–45°, press dumbbells upward until arms are extended without locking elbows.',
    breathing: 'Inhale lowering dumbbells, exhale pressing up.',
    commonMistakes: ['Setting incline too steep', 'Arching lower back']
  },
  {
    name: 'Chest Fly',
    targetMuscle: 'Chest',
    equipment: ['Full Gym', 'Dumbbells'],
    difficulty: 'Beginner',
    avoidForInjuries: [],
    baseWeightKg: 12,
    imageUrl: '/images/workouts/chest/chest-fly.jpg',
    instructions: 'Keep a slight bend in elbows and open arms wide in an arc until chest stretches, then squeeze together.',
    breathing: 'Inhale as arms open, exhale squeezing together.',
    commonMistakes: ['Dropping elbows too low', 'Bending arms into a press']
  },
  {
    name: 'Dumbbell Pullover',
    targetMuscle: 'Chest',
    equipment: ['Full Gym', 'Dumbbells'],
    difficulty: 'Intermediate',
    avoidForInjuries: ['shoulder'],
    baseWeightKg: 18,
    imageUrl: '/images/workouts/chest/dumbbell-pullover.jpg',
    instructions: 'Support upper back across bench, lower dumbbell behind head with slight elbow bend, pull over chest.',
    breathing: 'Inhale during stretch, exhale pulling back up.',
    commonMistakes: ['Bending elbows excessively', 'Letting hips rise too high']
  },
  {
    name: 'Push-Ups',
    targetMuscle: 'Chest',
    equipment: ['Full Gym', 'Dumbbells', 'Home Workout', 'Bodyweight'],
    difficulty: 'Beginner',
    avoidForInjuries: ['wrist'],
    baseWeightKg: 0,
    imageUrl: '/images/workouts/chest/push-ups.jpg',
    instructions: 'Keep body in a straight plank line, lower chest toward floor with elbows at 45°, press back up.',
    breathing: 'Inhale lowering down, exhale pushing up.',
    commonMistakes: ['Sagging hips', 'Flaring elbows out wide']
  },
  {
    name: 'Incline Push-Ups',
    targetMuscle: 'Chest',
    equipment: ['Home Workout', 'Bodyweight', 'Dumbbells'],
    difficulty: 'Beginner',
    avoidForInjuries: [],
    baseWeightKg: 0,
    imageUrl: '/images/workouts/chest/push-ups.jpg',
    instructions: 'Place hands on an elevated sturdy surface, keep core tight, lower chest cleanly and press up.',
    breathing: 'Inhale down, exhale up.',
    commonMistakes: ['Letting lower back arch', 'Partial range of motion']
  },

  // SHOULDERS
  {
    name: 'Overhead Press',
    targetMuscle: 'Shoulders',
    equipment: ['Full Gym', 'Dumbbells'],
    difficulty: 'Intermediate',
    avoidForInjuries: ['shoulder', 'lower back'],
    baseWeightKg: 35,
    imageUrl: '/images/workouts/shoulders/overhead-press.jpg',
    instructions: 'Brace core and glutes, press bar or dumbbells overhead in a vertical path until biceps frame ears.',
    breathing: 'Inhale at collarbones, exhale pressing overhead.',
    commonMistakes: ['Overarching lower back', 'Pressing forward instead of straight up']
  },
  {
    name: 'Lateral Raise',
    targetMuscle: 'Shoulders',
    equipment: ['Full Gym', 'Dumbbells', 'Home Workout'],
    difficulty: 'Beginner',
    avoidForInjuries: [],
    baseWeightKg: 8,
    imageUrl: '/images/workouts/shoulders/lateral-raise.jpg',
    instructions: 'Raise dumbbells out to sides to shoulder height with a slight elbow bend, pause, and lower slowly.',
    breathing: 'Exhale raising, inhale lowering.',
    commonMistakes: ['Swinging torso for momentum', 'Shrugging traps upward']
  },
  {
    name: 'Front Raise',
    targetMuscle: 'Shoulders',
    equipment: ['Full Gym', 'Dumbbells', 'Home Workout'],
    difficulty: 'Beginner',
    avoidForInjuries: ['shoulder'],
    baseWeightKg: 8,
    imageUrl: '/images/workouts/shoulders/front-raise.jpg',
    instructions: 'Raise weights smoothly in front of you to shoulder height without leaning back.',
    breathing: 'Exhale raising, inhale lowering.',
    commonMistakes: ['Using hip swing', 'Raising above eye level']
  },
  {
    name: 'Rear Delt Fly',
    targetMuscle: 'Shoulders',
    equipment: ['Full Gym', 'Dumbbells', 'Home Workout'],
    difficulty: 'Intermediate',
    avoidForInjuries: [],
    baseWeightKg: 8,
    imageUrl: '/images/workouts/shoulders/rear-delt-fly.jpg',
    instructions: 'Hinge torso forward 45°, raise dumbbells outward squeezing rear delts and upper back.',
    breathing: 'Exhale opening arms, inhale returning.',
    commonMistakes: ['Rounding lumbar spine', 'Using heavy momentum']
  },
  {
    name: 'Shrugs',
    targetMuscle: 'Shoulders',
    equipment: ['Full Gym', 'Dumbbells'],
    difficulty: 'Beginner',
    avoidForInjuries: [],
    baseWeightKg: 24,
    imageUrl: '/images/workouts/shoulders/shrugs.jpg',
    instructions: 'Elevate shoulders straight up toward ears, hold 1s peak contraction, lower under control.',
    breathing: 'Exhale shrugging up, inhale lowering.',
    commonMistakes: ['Rolling shoulders in circles', 'Bending elbows']
  },
  {
    name: 'Pike Push-Ups',
    targetMuscle: 'Shoulders',
    equipment: ['Home Workout', 'Bodyweight'],
    difficulty: 'Intermediate',
    avoidForInjuries: ['wrist', 'shoulder'],
    baseWeightKg: 0,
    imageUrl: '/images/workouts/chest/push-ups.jpg',
    instructions: 'Form an inverted V with hips high, lower head toward floor between hands, press back up.',
    breathing: 'Inhale lowering, exhale pressing.',
    commonMistakes: ['Flaring elbows outward', 'Dropping hips']
  },

  // BICEPS
  {
    name: 'Barbell Curl',
    targetMuscle: 'Biceps',
    equipment: ['Full Gym'],
    difficulty: 'Intermediate',
    avoidForInjuries: ['wrist'],
    baseWeightKg: 25,
    imageUrl: '/images/workouts/biceps/barbell-curl.jpg',
    instructions: 'Pin elbows to sides, curl barbell smoothly to shoulder height, lower over 3 seconds.',
    breathing: 'Exhale curling up, inhale lowering.',
    commonMistakes: ['Swinging lower back', 'Drifting elbows forward']
  },
  {
    name: 'Dumbbell Curl',
    targetMuscle: 'Biceps',
    equipment: ['Full Gym', 'Dumbbells', 'Home Workout'],
    difficulty: 'Beginner',
    avoidForInjuries: [],
    baseWeightKg: 10,
    imageUrl: '/images/workouts/biceps/dumbbell-curl.jpg',
    instructions: 'Curl dumbbells with supinated palms, squeeze biceps at top, lower under full control.',
    breathing: 'Exhale curling, inhale lowering.',
    commonMistakes: ['Using body momentum', 'Shortening bottom range']
  },
  {
    name: 'Hammer Curl',
    targetMuscle: 'Biceps',
    equipment: ['Full Gym', 'Dumbbells', 'Home Workout'],
    difficulty: 'Beginner',
    avoidForInjuries: [],
    baseWeightKg: 12,
    imageUrl: '/images/workouts/biceps/hammer-curl.jpg',
    instructions: 'Maintain neutral thumbs-up grip throughout curl to target brachialis and forearms.',
    breathing: 'Exhale curling up, inhale lowering.',
    commonMistakes: ['Twisting wrists inward', 'Rushing the eccentric']
  },
  {
    name: 'Preacher Curl',
    targetMuscle: 'Biceps',
    equipment: ['Full Gym'],
    difficulty: 'Intermediate',
    avoidForInjuries: ['wrist'],
    baseWeightKg: 20,
    imageUrl: '/images/workouts/biceps/preacher-curl.jpg',
    instructions: 'Rest upper arms flush against preacher pad, curl without lifting elbows off pad.',
    breathing: 'Exhale curling, inhale lowering.',
    commonMistakes: ['Snapping elbows at bottom', 'Lifting shoulders']
  },
  {
    name: 'Concentration Curl',
    targetMuscle: 'Biceps',
    equipment: ['Full Gym', 'Dumbbells', 'Home Workout'],
    difficulty: 'Beginner',
    avoidForInjuries: [],
    baseWeightKg: 10,
    imageUrl: '/images/workouts/biceps/concentration-curl.jpg',
    instructions: 'Sit and brace elbow against inner thigh, curl dumbbell slowly with strict peak squeeze.',
    breathing: 'Exhale up, inhale down.',
    commonMistakes: ['Moving upper arm off thigh', 'Leaning back']
  },

  // TRICEPS
  {
    name: 'Close Grip Bench Press',
    targetMuscle: 'Triceps',
    equipment: ['Full Gym'],
    difficulty: 'Intermediate',
    avoidForInjuries: ['wrist', 'shoulder'],
    baseWeightKg: 45,
    imageUrl: '/images/workouts/triceps/close-grip-bench-press.jpg',
    instructions: 'Grip bar shoulder-width, keep elbows tucked close to ribs, lower to lower chest and press.',
    breathing: 'Inhale lowering, exhale pressing.',
    commonMistakes: ['Hands placed too narrow hurting wrists', 'Elbows flaring wide']
  },
  {
    name: 'Rope Push Down',
    targetMuscle: 'Triceps',
    equipment: ['Full Gym'],
    difficulty: 'Beginner',
    avoidForInjuries: [],
    baseWeightKg: 20,
    imageUrl: '/images/workouts/triceps/rope-pushdown.jpg',
    instructions: 'Pin elbows to sides, push cable rope down and split ends apart at bottom lockout.',
    breathing: 'Exhale pushing down, inhale returning.',
    commonMistakes: ['Leaning torso over rope', 'Letting elbows drift forward']
  },
  {
    name: 'Overhead Triceps Extension',
    targetMuscle: 'Triceps',
    equipment: ['Full Gym', 'Dumbbells', 'Home Workout'],
    difficulty: 'Intermediate',
    avoidForInjuries: ['shoulder'],
    baseWeightKg: 16,
    imageUrl: '/images/workouts/triceps/overhead-extension.jpg',
    instructions: 'Hold dumbbell overhead, lower behind head keeping elbows pointed forward, extend cleanly.',
    breathing: 'Inhale lowering, exhale extending.',
    commonMistakes: ['Flaring elbows wide', 'Overarching lower back']
  },
  {
    name: 'Dips',
    targetMuscle: 'Triceps',
    equipment: ['Full Gym', 'Home Workout', 'Bodyweight'],
    difficulty: 'Intermediate',
    avoidForInjuries: ['shoulder', 'wrist'],
    baseWeightKg: 0,
    imageUrl: '/images/workouts/triceps/dips.jpg',
    instructions: 'Keep torso upright on parallel bars or bench, lower until elbows reach 90°, press to lockout.',
    breathing: 'Inhale descending, exhale pressing up.',
    commonMistakes: ['Dropping shoulders forward', 'Half-reps']
  },
  {
    name: 'Triceps Kickback',
    targetMuscle: 'Triceps',
    equipment: ['Full Gym', 'Dumbbells', 'Home Workout'],
    difficulty: 'Beginner',
    avoidForInjuries: [],
    baseWeightKg: 8,
    imageUrl: '/images/workouts/triceps/triceps-kickback.jpg',
    instructions: 'Hinge forward with upper arm parallel to floor, extend dumbbell backward squeezing triceps.',
    breathing: 'Exhale extending, inhale bending.',
    commonMistakes: ['Dropping elbow below torso', 'Swinging weight']
  },
  {
    name: 'Diamond Push-Ups',
    targetMuscle: 'Triceps',
    equipment: ['Home Workout', 'Bodyweight'],
    difficulty: 'Intermediate',
    avoidForInjuries: ['wrist'],
    baseWeightKg: 0,
    imageUrl: '/images/workouts/chest/push-ups.jpg',
    instructions: 'Place hands close under chest forming a diamond, keep elbows tucked and press cleanly.',
    breathing: 'Inhale down, exhale up.',
    commonMistakes: ['Sagging core', 'Flaring elbows']
  },

  // BACK
  {
    name: 'Pull-Ups',
    targetMuscle: 'Back',
    equipment: ['Full Gym', 'Home Workout', 'Bodyweight'],
    difficulty: 'Intermediate',
    avoidForInjuries: ['shoulder'],
    baseWeightKg: 0,
    imageUrl: '/images/workouts/back/pull-ups.jpg',
    instructions: 'Pull chest toward bar by driving elbows down and back, lower smoothly to full hang.',
    breathing: 'Exhale pulling up, inhale lowering.',
    commonMistakes: ['Kipping with legs', 'Half-range reps']
  },
  {
    name: 'Barbell Row',
    targetMuscle: 'Back',
    equipment: ['Full Gym'],
    difficulty: 'Intermediate',
    avoidForInjuries: ['lower back'],
    baseWeightKg: 45,
    imageUrl: '/images/workouts/back/barbell-row.jpg',
    instructions: 'Hinge 45° with flat spine, row bar to lower ribcage squeezing lats and mid-back.',
    breathing: 'Exhale rowing up, inhale lowering.',
    commonMistakes: ['Rounding lower back', 'Standing upright mid-set']
  },
  {
    name: 'Lat Pulldown',
    targetMuscle: 'Back',
    equipment: ['Full Gym'],
    difficulty: 'Beginner',
    avoidForInjuries: [],
    baseWeightKg: 40,
    imageUrl: '/images/workouts/back/lat-pulldown.jpg',
    instructions: 'Grip bar wide, pull down to upper chest while depressing shoulder blades.',
    breathing: 'Exhale pulling down, inhale returning.',
    commonMistakes: ['Pulling behind neck', 'Leaning too far back']
  },
  {
    name: 'Seated Cable Row',
    targetMuscle: 'Back',
    equipment: ['Full Gym'],
    difficulty: 'Beginner',
    avoidForInjuries: [],
    baseWeightKg: 40,
    imageUrl: '/images/workouts/back/seated-cable-row.jpg',
    instructions: 'Sit tall, pull handle to navel squeezing shoulder blades together for 1 second.',
    breathing: 'Exhale pulling, inhale extending.',
    commonMistakes: ['Rounding shoulders forward', 'Rocking torso excessively']
  },
  {
    name: 'Deadlift',
    targetMuscle: 'Back',
    equipment: ['Full Gym'],
    difficulty: 'Advanced',
    avoidForInjuries: ['lower back', 'knee'],
    baseWeightKg: 70,
    imageUrl: '/images/workouts/back/deadlift.jpg',
    instructions: 'Keep bar over mid-foot, brace core, drive floor away keeping spine neutral to lockout.',
    breathing: 'Brace before lift, exhale at top lockout.',
    commonMistakes: ['Rounding lumbar spine', 'Hips shooting up first']
  },
  {
    name: 'Dumbbell Bent-Over Row',
    targetMuscle: 'Back',
    equipment: ['Full Gym', 'Dumbbells', 'Home Workout'],
    difficulty: 'Beginner',
    avoidForInjuries: [],
    baseWeightKg: 16,
    imageUrl: '/images/workouts/back/barbell-row.jpg',
    instructions: 'Support posture cleanly, row dumbbells toward hips leading with elbows.',
    breathing: 'Exhale rowing, inhale lowering.',
    commonMistakes: ['Twisting torso', 'Pulling with biceps only']
  },
  {
    name: 'Superman Back Extensions',
    targetMuscle: 'Back',
    equipment: ['Home Workout', 'Bodyweight'],
    difficulty: 'Beginner',
    avoidForInjuries: [],
    baseWeightKg: 0,
    imageUrl: '/images/workouts/recovery/mobility.jpg',
    instructions: 'Lie prone, gently lift chest and legs off mat squeezing upper/mid back, pause 2s and lower.',
    breathing: 'Exhale lifting, inhale lowering.',
    commonMistakes: ['Jerking neck backward', 'Overextending lumbar spine']
  },

  // LEGS
  {
    name: 'Barbell Squat',
    targetMuscle: 'Legs',
    equipment: ['Full Gym'],
    difficulty: 'Intermediate',
    avoidForInjuries: ['knee', 'lower back'],
    baseWeightKg: 60,
    imageUrl: '/images/workouts/legs/barbell-squat.jpg',
    instructions: 'Sit hips back and down until thighs are parallel, drive through mid-foot keeping chest proud.',
    breathing: 'Inhale bracing down, exhale driving up.',
    commonMistakes: ['Knees caving inward', 'Heels lifting off floor']
  },
  {
    name: 'Leg Press',
    targetMuscle: 'Legs',
    equipment: ['Full Gym'],
    difficulty: 'Beginner',
    avoidForInjuries: ['knee'],
    baseWeightKg: 90,
    imageUrl: '/images/workouts/legs/leg-press.jpg',
    instructions: 'Lower sled until knees reach 90° keeping lower back glued to pad, press without locking knees.',
    breathing: 'Inhale lowering, exhale pressing.',
    commonMistakes: ['Lower back curling off seat', 'Locking knees at top']
  },
  {
    name: 'Leg Extension',
    targetMuscle: 'Legs',
    equipment: ['Full Gym'],
    difficulty: 'Beginner',
    avoidForInjuries: ['knee'],
    baseWeightKg: 35,
    imageUrl: '/images/workouts/legs/leg-extension.jpg',
    instructions: 'Extend knees smoothly to squeeze quads at top, lower over 2–3 seconds.',
    breathing: 'Exhale extending, inhale lowering.',
    commonMistakes: ['Swinging shins up', 'Lifting hips off seat']
  },
  {
    name: 'Leg Curl',
    targetMuscle: 'Legs',
    equipment: ['Full Gym'],
    difficulty: 'Beginner',
    avoidForInjuries: [],
    baseWeightKg: 30,
    imageUrl: '/images/workouts/legs/leg-curl.jpg',
    instructions: 'Curl pad toward glutes isolating hamstrings without lifting hips off bench.',
    breathing: 'Exhale curling, inhale returning.',
    commonMistakes: ['Arching lower back', 'Using momentum']
  },
  {
    name: 'Calf Raise',
    targetMuscle: 'Legs',
    equipment: ['Full Gym', 'Dumbbells', 'Home Workout', 'Bodyweight'],
    difficulty: 'Beginner',
    avoidForInjuries: [],
    baseWeightKg: 20,
    imageUrl: '/images/workouts/legs/calf-raise.jpg',
    instructions: 'Rise onto balls of feet with full pause at top, lower heels slowly for deep calf stretch.',
    breathing: 'Exhale rising, inhale lowering.',
    commonMistakes: ['Bouncing quickly at bottom', 'Bending knees']
  },
  {
    name: 'Dumbbell Goblet Squat',
    targetMuscle: 'Legs',
    equipment: ['Full Gym', 'Dumbbells', 'Home Workout'],
    difficulty: 'Beginner',
    avoidForInjuries: ['knee'],
    baseWeightKg: 16,
    imageUrl: '/images/workouts/legs/barbell-squat.jpg',
    instructions: 'Hold dumbbell at chest, sit between knees with upright torso and drive up.',
    breathing: 'Inhale down, exhale up.',
    commonMistakes: ['Rounding chest forward', 'Knees collapsing inward']
  },
  {
    name: 'Bodyweight Squats',
    targetMuscle: 'Legs',
    equipment: ['Home Workout', 'Bodyweight'],
    difficulty: 'Beginner',
    avoidForInjuries: ['knee'],
    baseWeightKg: 0,
    imageUrl: '/images/workouts/legs/barbell-squat.jpg',
    instructions: 'Feet shoulder-width, sit hips back cleanly to parallel and stand tall.',
    breathing: 'Inhale down, exhale up.',
    commonMistakes: ['Heels lifting', 'Caving knees']
  },
  {
    name: 'Glute Bridges',
    targetMuscle: 'Legs',
    equipment: ['Full Gym', 'Dumbbells', 'Home Workout', 'Bodyweight'],
    difficulty: 'Beginner',
    avoidForInjuries: [],
    baseWeightKg: 0,
    imageUrl: '/images/workouts/recovery/mobility.jpg',
    instructions: 'Lie supine with knees bent, drive through heels squeezing glutes at top for 2s.',
    breathing: 'Exhale bridging up, inhale lowering.',
    commonMistakes: ['Hyperextending lower back', 'Pushing through toes']
  },

  // CORE
  {
    name: 'Forearm Plank Hold',
    targetMuscle: 'Core',
    equipment: ['Full Gym', 'Dumbbells', 'Home Workout', 'Bodyweight'],
    difficulty: 'Beginner',
    avoidForInjuries: [],
    baseWeightKg: 0,
    imageUrl: '/images/workouts/recovery/mobility.jpg',
    instructions: 'Maintain straight line from head to heels, brace abs and glutes for 30–60 seconds.',
    breathing: 'Steady rhythmic nasal breathing.',
    commonMistakes: ['Sagging hips', 'Holding breath']
  },
  {
    name: 'Bicycle Crunches',
    targetMuscle: 'Core',
    equipment: ['Full Gym', 'Dumbbells', 'Home Workout', 'Bodyweight'],
    difficulty: 'Beginner',
    avoidForInjuries: ['lower back'],
    baseWeightKg: 0,
    imageUrl: '/images/workouts/recovery/stretching.jpg',
    instructions: 'Rotate opposite elbow toward knee with controlled tempo, extending other leg cleanly.',
    breathing: 'Exhale on twist.',
    commonMistakes: ['Pulling on neck', 'Rushing reps']
  }
];

const EQUIPMENT_ALIASES = {
  'full gym': 'Full Gym',
  'dumbbells': 'Dumbbells',
  'home workout': 'Home Workout',
  'bodyweight': 'Bodyweight'
};

function normalizePreferences(input = {}, user = {}) {
  const levelRaw = (input.fitnessLevel || user.fitnessLevel || 'Intermediate').trim();
  const fitnessLevel = ['Beginner', 'Intermediate', 'Advanced'].includes(levelRaw)
    ? levelRaw
    : (/beg/i.test(levelRaw) ? 'Beginner' : /adv/i.test(levelRaw) ? 'Advanced' : 'Intermediate');

  const goalRaw = (input.fitnessGoal || user.primaryGoal || 'Muscle Gain').trim();
  const fitnessGoal = ['Muscle Gain', 'Fat Loss', 'Strength', 'Endurance', 'General Fitness'].includes(goalRaw)
    ? goalRaw
    : (/fat|cut|lose/i.test(goalRaw) ? 'Fat Loss' : /str/i.test(goalRaw) ? 'Strength' : /end/i.test(goalRaw) ? 'Endurance' : /gen/i.test(goalRaw) ? 'General Fitness' : 'Muscle Gain');

  const equipKey = (input.availableEquipment || 'Full Gym').toLowerCase().trim();
  const availableEquipment = EQUIPMENT_ALIASES[equipKey] || 'Full Gym';

  const days = Math.min(6, Math.max(2, Number(input.workoutDaysPerWeek) || 5));
  const duration = Math.min(120, Math.max(20, Number(input.sessionDurationMinutes) || 55));

  const intensityRaw = (input.desiredIntensity || 'Moderate').trim();
  const desiredIntensity = ['Low', 'Moderate', 'High'].includes(intensityRaw) ? intensityRaw : 'Moderate';

  const targetMuscleGroups = Array.isArray(input.targetMuscleGroups) && input.targetMuscleGroups.length > 0
    ? input.targetMuscleGroups
    : ['Chest', 'Back', 'Shoulders', 'Biceps', 'Triceps', 'Legs'];

  return {
    age: Number(input.age) || Number(user.age) || 24,
    gender: input.gender || user.gender || 'Unspecified',
    heightCm: Number(input.heightCm || input.height) || Number(user.height) || 173,
    weightKg: Number(input.weightKg || input.weight) || Number(user.weight) || 72,
    fitnessLevel,
    fitnessGoal,
    targetMuscleGroups,
    workoutDaysPerWeek: days,
    sessionDurationMinutes: duration,
    availableEquipment,
    injuries: (input.injuries || '').trim(),
    preferredSplit: (input.preferredSplit || 'Auto').trim(),
    desiredIntensity,
    updatedAt: new Date().toISOString()
  };
}

function getGoalParameters(prefs) {
  const { fitnessGoal, fitnessLevel, desiredIntensity } = prefs;
  let sets = 3;
  let reps = '10-12';
  let restTime = 60;
  let met = 5.5;
  let overloadTip = 'Increase weight by 2.5 kg once you complete the top rep target with clean form.';

  if (fitnessGoal === 'Muscle Gain') {
    sets = 4; reps = '8-12'; restTime = 75; met = 5.8;
    overloadTip = 'Add 1–2 reps per set weekly or +2.5 kg when all 4 sets reach 12 reps.';
  } else if (fitnessGoal === 'Strength') {
    sets = 4; reps = '4-6'; restTime = 120; met = 6.0;
    overloadTip = 'Focus on progressive bar load (+2.5–5 kg) on primary compound lifts.';
  } else if (fitnessGoal === 'Fat Loss') {
    sets = 3; reps = '12-15'; restTime = 45; met = 6.8;
    overloadTip = 'Keep rest periods strict (45s) to elevate heart rate and caloric expenditure.';
  } else if (fitnessGoal === 'Endurance') {
    sets = 3; reps = '15-20'; restTime = 35; met = 6.4;
    overloadTip = 'Progress by reducing rest by 5s or adding 2 reps per set each week.';
  }

  if (fitnessLevel === 'Beginner') {
    sets = Math.max(2, sets - 1);
    restTime += 15;
  } else if (fitnessLevel === 'Advanced') {
    sets = Math.min(5, sets + 1);
  }

  if (desiredIntensity === 'High') {
    restTime = Math.max(30, restTime - 15);
    met += 0.7;
  } else if (desiredIntensity === 'Low') {
    restTime += 15;
    met = Math.max(4.0, met - 0.8);
  }

  return { sets, reps, restTime, met, overloadTip };
}

function filterCatalog(muscle, prefs) {
  const injuryText = (prefs.injuries || '').toLowerCase();
  const activeInjuries = [];
  if (injuryText.includes('shoulder')) activeInjuries.push('shoulder');
  if (injuryText.includes('knee')) activeInjuries.push('knee');
  if (injuryText.includes('back') || injuryText.includes('spine')) activeInjuries.push('lower back');
  if (injuryText.includes('wrist')) activeInjuries.push('wrist');

  let pool = EXERCISE_CATALOG.filter((ex) => {
    const matchesMuscle = ex.targetMuscle.toLowerCase() === muscle.toLowerCase();
    const matchesEquip = ex.equipment.includes(prefs.availableEquipment);
    const injurySafe = !ex.avoidForInjuries.some((inj) => activeInjuries.includes(inj));
    return matchesMuscle && matchesEquip && injurySafe;
  });

  // Fallback if injury + equipment filter was very narrow
  if (pool.length === 0) {
    pool = EXERCISE_CATALOG.filter((ex) => ex.targetMuscle.toLowerCase() === muscle.toLowerCase() && ex.equipment.includes(prefs.availableEquipment));
  }
  if (pool.length === 0) {
    pool = EXERCISE_CATALOG.filter((ex) => ex.targetMuscle.toLowerCase() === muscle.toLowerCase());
  }

  // Sort to favor matching fitnessLevel first
  return pool.sort((a, b) => {
    const aExact = a.difficulty === prefs.fitnessLevel ? 0 : 1;
    const bExact = b.difficulty === prefs.fitnessLevel ? 0 : 1;
    return aExact - bExact;
  });
}

function buildRestDay(dayNumber) {
  return {
    dayNumber,
    dayName: `Day ${dayNumber} — REST AND RECOVERY`,
    targetGroup: 'Recovery',
    focus: 'Active Recovery, Joint Mobility & Muscle Repair',
    isRestDay: true,
    difficulty: 'Recovery',
    estimatedDurationMinutes: 25,
    caloriesBurnedEstimate: 110,
    warmup: 'Gentle 5-minute diaphragmatic breathing and shoulder/hip circles.',
    cooldown: '10 minutes of static hamstring, hip flexor, and thoracic stretching.',
    progressiveOverloadTip: 'Prioritize 7–9 hours of sleep and 3L hydration so muscle fibers supercompensate.',
    exercises: []
  };
}

function buildSplitSchedule(prefs) {
  const { workoutDaysPerWeek, preferredSplit, targetMuscleGroups } = prefs;
  const prioritized = targetMuscleGroups.length > 0 ? targetMuscleGroups : ['Chest', 'Back', 'Shoulders', 'Legs', 'Biceps', 'Triceps'];

  const isPPL = /push|ppl/i.test(preferredSplit);
  const isUpperLower = /upper|lower/i.test(preferredSplit);
  const isFullBody = /full/i.test(preferredSplit);

  let daySlots;

  if (workoutDaysPerWeek === 6) {
    if (isPPL) {
      daySlots = [
        { label: 'PUSH (Chest & Triceps)', muscles: ['Chest', 'Shoulders', 'Triceps'] },
        { label: 'PULL (Back & Biceps)', muscles: ['Back', 'Biceps'] },
        { label: 'LEGS & CORE', muscles: ['Legs', 'Core'] },
        { label: 'PUSH (Shoulders & Chest)', muscles: ['Shoulders', 'Chest', 'Triceps'] },
        { label: 'PULL (Back & Arms)', muscles: ['Back', 'Biceps'] },
        { label: 'LEGS & CONDITIONING', muscles: ['Legs', 'Core'] },
        null
      ];
    } else {
      // Classic 6-Day Split respecting preferred muscle order
      const classicOrder = ['Chest', 'Shoulders', 'Biceps', 'Triceps', 'Back', 'Legs'];
      const ordered = [
        ...classicOrder.filter((m) => prioritized.includes(m)),
        ...classicOrder.filter((m) => !prioritized.includes(m))
      ];
      daySlots = [
        ...ordered.slice(0, 6).map((m) => ({ label: m.toUpperCase(), muscles: [m] })),
        null
      ];
    }
  } else if (workoutDaysPerWeek === 5) {
    if (isUpperLower) {
      daySlots = [
        { label: 'UPPER POWER', muscles: ['Chest', 'Back', 'Shoulders'] },
        { label: 'LOWER STRENGTH', muscles: ['Legs', 'Core'] },
        { label: 'ARMS & SHOULDERS', muscles: ['Biceps', 'Triceps', 'Shoulders'] },
        null,
        { label: 'UPPER HYPERTROPHY', muscles: ['Chest', 'Back'] },
        { label: 'LEGS & CORE', muscles: ['Legs', 'Core'] },
        null
      ];
    } else {
      daySlots = [
        { label: 'CHEST & TRICEPS', muscles: ['Chest', 'Triceps'] },
        { label: 'BACK & BICEPS', muscles: ['Back', 'Biceps'] },
        { label: 'LEGS & CORE', muscles: ['Legs', 'Core'] },
        null,
        { label: 'SHOULDERS & ARMS', muscles: ['Shoulders', 'Biceps', 'Triceps'] },
        { label: 'FULL BODY FOCUS', muscles: prioritized.slice(0, 3) },
        null
      ];
    }
  } else if (workoutDaysPerWeek === 4) {
    daySlots = [
      { label: 'UPPER BODY A', muscles: ['Chest', 'Back', 'Shoulders'] },
      { label: 'LOWER BODY A', muscles: ['Legs', 'Core'] },
      null,
      { label: 'UPPER BODY B', muscles: ['Back', 'Chest', 'Biceps', 'Triceps'] },
      { label: 'LOWER BODY B', muscles: ['Legs', 'Core'] },
      null,
      null
    ];
  } else if (workoutDaysPerWeek === 3) {
    if (isPPL) {
      daySlots = [
        { label: 'PUSH (Chest, Shoulders, Triceps)', muscles: ['Chest', 'Shoulders', 'Triceps'] },
        null,
        { label: 'PULL (Back & Biceps)', muscles: ['Back', 'Biceps'] },
        null,
        { label: 'LEGS & CORE', muscles: ['Legs', 'Core'] },
        null,
        null
      ];
    } else {
      daySlots = [
        { label: 'FULL BODY A', muscles: ['Chest', 'Back', 'Legs'] },
        null,
        { label: 'FULL BODY B', muscles: ['Shoulders', 'Legs', 'Biceps', 'Triceps'] },
        null,
        { label: 'FULL BODY C', muscles: ['Chest', 'Back', 'Core', 'Legs'] },
        null,
        null
      ];
    }
  } else {
    daySlots = [
      { label: 'FULL BODY FOUNDATION', muscles: ['Chest', 'Back', 'Legs'] },
      null,
      null,
      { label: 'FULL BODY & CORE', muscles: ['Shoulders', 'Legs', 'Biceps', 'Triceps', 'Core'] },
      null,
      null,
      null
    ];
  }

  return daySlots;
}

function generatePersonalizedWorkoutPlan(rawPreferences = {}, user = {}) {
  const prefs = normalizePreferences(rawPreferences, user);
  const { sets, reps, restTime, met, overloadTip } = getGoalParameters(prefs);
  const splitSlots = buildSplitSchedule(prefs);

  const exercisesPerDay = prefs.sessionDurationMinutes <= 35
    ? 3
    : prefs.sessionDurationMinutes <= 50
      ? 4
      : prefs.sessionDurationMinutes <= 70
        ? 5
        : 6;

  const weightFactor = prefs.fitnessLevel === 'Beginner' ? 0.65 : prefs.fitnessLevel === 'Advanced' ? 1.25 : 1.0;

  const days = splitSlots.map((slot, idx) => {
    const dayNumber = idx + 1;
    if (!slot) {
      return buildRestDay(dayNumber);
    }

    const picked = [];
    const seenNames = new Set();

    // Round-robin across muscles in this day slot
    let round = 0;
    while (picked.length < exercisesPerDay && round < 6) {
      for (const muscle of slot.muscles) {
        if (picked.length >= exercisesPerDay) break;
        const candidates = filterCatalog(muscle, prefs);
        const ex = candidates[round];
        if (ex && !seenNames.has(ex.name)) {
          seenNames.add(ex.name);
          const loadKg = ex.baseWeightKg > 0 ? Math.max(4, Math.round((ex.baseWeightKg * weightFactor) / 2) * 2) : 0;
          picked.push({
            id: `gen_d${dayNumber}_${picked.length + 1}_${Date.now().toString(36).slice(-4)}`,
            name: ex.name,
            targetMuscle: ex.targetMuscle,
            equipment: prefs.availableEquipment === 'Full Gym' ? ex.equipment[0] : prefs.availableEquipment,
            difficulty: prefs.fitnessLevel,
            sets,
            reps,
            weight: loadKg > 0 ? `${loadKg} kg` : 'Bodyweight',
            restTime,
            imageUrl: ex.imageUrl,
            instructions: ex.instructions,
            technique: ex.instructions,
            breathing: ex.breathing,
            commonMistakes: ex.commonMistakes,
            completed: false
          });
        }
      }
      round++;
    }

    const estDuration = Math.min(prefs.sessionDurationMinutes, Math.max(25, picked.length * (sets * 2 + 2) + 8));
    const caloriesBurnedEstimate = Math.round(met * prefs.weightKg * (estDuration / 60));

    return {
      dayNumber,
      dayName: `Day ${dayNumber} — ${slot.label}`,
      targetGroup: slot.muscles[0],
      focus: `${prefs.fitnessGoal} • ${prefs.availableEquipment} • ${prefs.desiredIntensity} Intensity`,
      isRestDay: false,
      difficulty: prefs.fitnessLevel,
      estimatedDurationMinutes: estDuration,
      caloriesBurnedEstimate,
      warmup: `5–8 min dynamic warm-up: light cardio + mobility drills for ${slot.muscles.join(' & ')}.`,
      cooldown: `5 min static stretching & deep breathing targeting ${slot.muscles.join(', ')}.`,
      progressiveOverloadTip: overloadTip,
      exercises: picked
    };
  });

  const splitTitle = prefs.preferredSplit && prefs.preferredSplit !== 'Auto'
    ? prefs.preferredSplit
    : `${prefs.workoutDaysPerWeek}-Day ${prefs.fitnessGoal} Plan`;

  return {
    preferences: prefs,
    plan: {
      goal: prefs.fitnessGoal,
      splitName: `Personalized ${splitTitle}`,
      fitnessLevel: prefs.fitnessLevel,
      availableEquipment: prefs.availableEquipment,
      workoutDaysPerWeek: prefs.workoutDaysPerWeek,
      sessionDurationMinutes: prefs.sessionDurationMinutes,
      desiredIntensity: prefs.desiredIntensity,
      activeDayIndex: 0,
      isPersonalized: true,
      generatedAt: new Date().toISOString(),
      days
    }
  };
}

function getAlternativesForExercise({ exerciseName = '', targetMuscle = 'Chest', availableEquipment = 'Full Gym', injuries = '', fitnessLevel = 'Intermediate' }) {
  const prefs = normalizePreferences({ availableEquipment, injuries, fitnessLevel });
  const candidates = filterCatalog(targetMuscle, prefs).filter(
    (ex) => ex.name.toLowerCase() !== (exerciseName || '').toLowerCase()
  );

  const { sets, reps, restTime } = getGoalParameters(prefs);
  const weightFactor = prefs.fitnessLevel === 'Beginner' ? 0.65 : prefs.fitnessLevel === 'Advanced' ? 1.25 : 1.0;

  return candidates.slice(0, 6).map((ex, idx) => {
    const loadKg = ex.baseWeightKg > 0 ? Math.max(4, Math.round((ex.baseWeightKg * weightFactor) / 2) * 2) : 0;
    return {
      id: `alt_${Date.now().toString(36)}_${idx}`,
      name: ex.name,
      targetMuscle: ex.targetMuscle,
      equipment: ex.equipment.includes(prefs.availableEquipment) ? prefs.availableEquipment : ex.equipment[0],
      difficulty: ex.difficulty,
      sets,
      reps,
      weight: loadKg > 0 ? `${loadKg} kg` : 'Bodyweight',
      restTime,
      imageUrl: ex.imageUrl,
      instructions: ex.instructions,
      technique: ex.instructions,
      breathing: ex.breathing,
      commonMistakes: ex.commonMistakes,
      swapReason: `Matches ${prefs.availableEquipment} & ${ex.targetMuscle} focus`
    };
  });
}

module.exports = {
  normalizePreferences,
  generatePersonalizedWorkoutPlan,
  getAlternativesForExercise
};
