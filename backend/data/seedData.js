// Fit Health Comprehensive Seed Data

const initialGyms = [
  {
    id: "gym_1",
    name: "rsv gym and sports club",
    address: "442 Fitness Boulevard, Downtown Metro",
    latitude: 28.6139,
    longitude: 77.2090,
    rating: 4.9,
    reviewsCount: 384,
    openingHours: "05:00 AM - 11:30 PM",
    equipment: [
      "Eleiko Olympic Barbells & Plates",
      "8 Power Cages & Squat Racks",
      "Dumbbells 2.5kg to 65kg",
      "Dual Adjustable Cable Crossover",
      "GHD & Reverse Hyper",
      "Heavy Duty Leg Press & Hack Squat",
      "Deadlift Platforms with Band Pegs"
    ],
    vibe: "Hardcore Bodybuilding & Strength",
    crowdLevel: "Moderate",
    peakHours: "06:30 PM - 08:30 PM",
    facilities: ["Sauna", "Chilled Cold Plunge", "Locker Rooms with Showers", "Protein Shake Bar", "Certified Strength Coaches"],
    dayPassPrice: 299.00,
    currency: "INR",
    phone: "+91 98765 43210",
    website: "https://rsvgym.example.com",
    image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=800&q=80",
    instructions: "1. Personal sweat towel is mandatory on all workout floors.\n2. Re-rack all barbell plates, dumbbells, and accessories immediately after sets.\n3. Chalk stations are strictly for Olympic platforms and power cages.\n4. Wipe down cardio screens and bench pads with provided sanitizing spray after use.",
    notice: "Official Gym Notice: Peak floor hours are 06:00 PM - 08:30 PM. Group classes start on the hour."
  },
  {
    id: "gym_2",
    name: "Aura Peak Wellness & Athletic Club",
    address: "108 Horizon Heights, Financial District",
    latitude: 28.6250,
    longitude: 77.2180,
    rating: 4.8,
    reviewsCount: 512,
    openingHours: "24/7 (Access Keycard)",
    equipment: [
      "Technogym Biostrength Series",
      "Woodway Curve Treadmills",
      "Peloton Bikes & Concept2 Rowers",
      "Free Weights 1kg to 45kg",
      "Pilates Reformers Zone",
      "Functional Turf Lane (30m)",
      "Assault Air Bikes"
    ],
    vibe: "Clean, Modern & High-Tech",
    crowdLevel: "Low",
    peakHours: "07:00 AM - 08:30 AM",
    facilities: ["Infrared Sauna", "Cryotherapy Chamber", "Smoothie & Espresso Lounge", "Valet Parking", "Towel Service"],
    dayPassPrice: 499.00,
    currency: "INR",
    phone: "+91 98123 45678",
    website: "https://aurapeak.example.com",
    image: "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "gym_3",
    name: "Apex Cross & Functional Arena",
    address: "22 Industrial Park Road, Westside",
    latitude: 28.6015,
    longitude: 77.1950,
    rating: 4.7,
    reviewsCount: 290,
    openingHours: "05:30 AM - 10:00 PM",
    equipment: [
      "Rogue Infinity Rig (12 Stations)",
      "Bumper Plates & Competition Barbells",
      "Gymnastic Rings & Climbing Ropes",
      "Concept2 SkiErgs & Echo Bikes",
      "Sleds, Prowlers & Farmer Walk Handles",
      "Kettlebells up to 40kg",
      "Plyo Boxes & Medicine Balls"
    ],
    vibe: "High Energy & Community Driven",
    crowdLevel: "High",
    peakHours: "05:30 PM - 07:30 PM",
    facilities: ["Open Air Training Turf", "Physiotherapy Clinic", "Locker Rooms", "Community Event Space"],
    dayPassPrice: 349.00,
    currency: "INR",
    phone: "+91 98234 56789",
    website: "https://apexcross.example.com",
    image: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "gym_4",
    name: "Titan Powerhouse Gym",
    address: "89 Northway Sector 14",
    latitude: 28.6380,
    longitude: 77.2250,
    rating: 4.9,
    reviewsCount: 420,
    openingHours: "06:00 AM - 11:00 PM",
    equipment: [
      "Prime Fitness Plate Loaded Machines",
      "Arsenal Strength Hack Squat & Pendulum",
      "Cybex Eagle Selectorized Range",
      "Heavy Dumbbells up to 80kg",
      "Deadlift Jacks & Chalk Stations",
      "Multiple Flat & Incline Olympic Benches"
    ],
    vibe: "Old-School Bodybuilding Mecca",
    crowdLevel: "Moderate",
    peakHours: "06:00 PM - 08:30 PM",
    facilities: ["Steam Bath", "Recovery Massage Lounge", "Meal Prep Fridge & Microwave", "Pro Shop"],
    dayPassPrice: 279.00,
    currency: "INR",
    phone: "+91 98345 67890",
    website: "https://titanpowerhouse.example.com",
    image: "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "gym_5",
    name: "PurePulse 24/7 Express",
    address: "51 Central Market Galleria, Level 2",
    latitude: 28.6180,
    longitude: 77.2350,
    rating: 4.6,
    reviewsCount: 650,
    openingHours: "Open 24 Hours Daily",
    equipment: [
      "Matrix Matrix Versa Selectorized System",
      "Free Weights & Smith Machines",
      "Rowers, Stairclimbers, Ellipticals",
      "Stretching & Core Mats Area",
      "TRX Suspension Trainers"
    ],
    vibe: "Casual, Friendly & Accessible",
    crowdLevel: "Low",
    peakHours: "05:00 PM - 07:00 PM",
    facilities: ["Private Changing Cabins", "Filtered Water Stations", "Free High-Speed Wi-Fi", "Automated Vending"],
    dayPassPrice: 199.00,
    currency: "INR",
    phone: "+91 98456 78901",
    website: "https://purepulse.example.com",
    image: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "gym_6",
    name: "Zenith Kinetic Performance Lab",
    address: "330 Riverside Boulevard, Tech Hub",
    latitude: 28.5950,
    longitude: 77.2150,
    rating: 4.9,
    reviewsCount: 310,
    openingHours: "06:00 AM - 10:00 PM",
    equipment: [
      "Keiser Pneumatic Air Resistance Units",
      "Force Plates & Motion Capture",
      "Olympic Lifting Platforms",
      "Wattbikes & Woodway Curve",
      "Specialty Barbells (Safety Squat, Trap Bar, Swiss Bar)"
    ],
    vibe: "Scientific & Athletic Performance",
    crowdLevel: "Low",
    peakHours: "06:00 PM - 08:00 PM",
    facilities: ["Hyperbaric Chamber", "DEXA Body Composition Scan", "Physical Therapist on Site", "Contrast Hydrotherapy"],
    dayPassPrice: 599.00,
    currency: "INR",
    phone: "+91 98567 89012",
    website: "https://zenithkinetic.example.com",
    image: "https://images.unsplash.com/photo-1593079831268-3381b0db4a77?auto=format&fit=crop&w=800&q=80"
  }
];

const defaultSplitWorkouts = {
  intermediate: [
  {
    "dayNumber": 1,
    "dayName": "Day 1 — CHEST",
    "focus": "Pectoral Hypertrophy, Upper Chest Density & Push Power",
    "targetGroup": "Chest",
    "warmup": "5-10 min dynamic shoulder circles, band pull-aparts & 2 warm-up sets of light bench press.",
    "cooldown": "5 min doorway chest stretch & overhead triceps mobility.",
    "exercises": [
      {
        "id": "e1",
        "name": "Barbell Bench Press",
        "targetMuscle": "Pectoralis Major & Triceps",
        "equipment": "Olympic Barbell & Flat Bench",
        "sets": 4,
        "reps": "8-10",
        "weight": "75 kg",
        "restTime": 90,
        "completed": false,
        "completedSets": [
          false,
          false,
          false,
          false
        ],
        "imageUrl": "/images/workouts/chest/bench-press.jpg",
        "instructions": "Lie flat on bench with eyes under barbell. Grip slightly wider than shoulder width, arch lower back slightly, and retract scapulae.",
        "technique": "Lower bar in a controlled 3-second descent touching lower sternum. Drive upward explosively without flaring elbows.",
        "breathing": "Inhale deeply at the top and hold during descent; exhale forcefully past the sticking point.",
        "commonMistakes": [
          "Flaring elbows out to 90 degrees",
          "Bouncing the barbell off ribcage",
          "Lifting hips off the bench"
        ]
      },
      {
        "id": "e2",
        "name": "Incline Dumbbell Press",
        "targetMuscle": "Upper Clavicular Pectoralis",
        "equipment": "Adjustable Bench (30°) & Dumbbells",
        "sets": 4,
        "reps": "8-12",
        "weight": "26 kg",
        "restTime": 90,
        "completed": false,
        "completedSets": [
          false,
          false,
          false,
          false
        ],
        "imageUrl": "/images/workouts/chest/incline-dumbbell-press.jpg",
        "instructions": "Set bench to 30 degrees. Kick dumbbells up to shoulder level with knees, plant feet firmly, and press up over upper chest.",
        "technique": "Keep elbows at 45 degrees to torso. Lower until you feel a deep stretch in upper pecs, then drive inward.",
        "breathing": "Inhale on the lowering phase; exhale as you push the dumbbells upward.",
        "commonMistakes": [
          "Setting bench angle too high (>45°) which shifts load to shoulders",
          "Touching dumbbells together at top and losing tension"
        ]
      },
      {
        "id": "e3",
        "name": "Chest Fly",
        "targetMuscle": "Sternal Pectoralis Adduction",
        "equipment": "Flat Bench & Dumbbells (Pair)",
        "sets": 3,
        "reps": "10-12",
        "weight": "16 kg",
        "restTime": 60,
        "completed": false,
        "completedSets": [
          false,
          false,
          false
        ],
        "imageUrl": "/images/workouts/chest/chest-fly.jpg",
        "instructions": "Lie supine holding dumbbells above chest with neutral grip and slight bend in elbows.",
        "technique": "Open arms in a wide hugging arc until chest is stretched. Squeeze pecs hard to bring dumbbells back together.",
        "breathing": "Inhale as you open wide into the chest stretch; exhale as you adduct arms back to center.",
        "commonMistakes": [
          "Bending elbows too much and turning it into a press",
          "Going too heavy and hyperextending shoulders"
        ]
      },
      {
        "id": "e4",
        "name": "Dumbbell Pullover",
        "targetMuscle": "Upper Chest, Serratus & Lats",
        "equipment": "Cross-Bench & Heavy Dumbbell",
        "sets": 3,
        "reps": "10-12",
        "weight": "22 kg",
        "restTime": 60,
        "completed": false,
        "completedSets": [
          false,
          false,
          false
        ],
        "imageUrl": "/images/workouts/chest/dumbbell-pullover.jpg",
        "instructions": "Rest upper back perpendicular across a flat bench, hips slightly lowered. Hold one dumbbell with both hands in diamond grip.",
        "technique": "Lower dumbbell behind head in an arc until a deep ribcage stretch is achieved. Pull back over chest focusing on serratus and pecs.",
        "breathing": "Take a deep diaphragmatic breath expanding the ribcage as the weight lowers; exhale as you pull over.",
        "commonMistakes": [
          "Bending elbows excessively like a triceps extension",
          "Allowing hips to rise up above bench height"
        ]
      },
      {
        "id": "e5",
        "name": "Push-Ups",
        "targetMuscle": "Chest, Anterior Delts & Core",
        "equipment": "Bodyweight Floor Calisthenics",
        "sets": 3,
        "reps": "MAX",
        "weight": "Bodyweight",
        "restTime": 60,
        "completed": false,
        "completedSets": [
          false,
          false,
          false
        ],
        "imageUrl": "/images/workouts/chest/push-ups.jpg",
        "instructions": "Place hands shoulder-width apart on floor, feet together, body in rigid plank.",
        "technique": "Lower chest to 1 inch off the floor with elbows tracking 45 degrees back. Press up to full arm extension.",
        "breathing": "Inhale descending; exhale driving up while bracing core.",
        "commonMistakes": [
          "Sagging lower back or piking hips in the air",
          "Half reps without full chest depth"
        ]
      }
    ]
  },
  {
    "dayNumber": 2,
    "dayName": "Day 2 — SHOULDERS",
    "focus": "3D Deltoid Mass, Overhead Power & Upper Trapezius",
    "targetGroup": "Shoulders",
    "warmup": "5-10 min shoulder pass-throughs, face pulls & rotator cuff warm-up.",
    "cooldown": "Cross-body shoulder stretch & gentle neck lateral stretches.",
    "exercises": [
      {
        "id": "e6",
        "name": "Overhead Press",
        "targetMuscle": "Anterior & Lateral Deltoids",
        "equipment": "Olympic Barbell & Power Rack",
        "sets": 4,
        "reps": "8-10",
        "weight": "50 kg",
        "restTime": 90,
        "completed": false,
        "completedSets": [
          false,
          false,
          false,
          false
        ],
        "imageUrl": "/images/workouts/shoulders/overhead-press.jpg",
        "instructions": "Stand with feet shoulder-width, bar resting across clavicles. Squeeze glutes and brace core.",
        "technique": "Press bar vertically, tilting head slightly back to clear chin, then pushing head through window at top lockout.",
        "breathing": "Inhale and brace core before pressing; exhale once past forehead level.",
        "commonMistakes": [
          "Excessive lower back arching",
          "Pressing bar forward instead of vertical",
          "Not locking out at top"
        ]
      },
      {
        "id": "e7",
        "name": "Lateral Raise",
        "targetMuscle": "Lateral Deltoid (Shoulder Width)",
        "equipment": "Dumbbells (Pair)",
        "sets": 4,
        "reps": "10-15",
        "weight": "12 kg",
        "restTime": 60,
        "completed": false,
        "completedSets": [
          false,
          false,
          false,
          false
        ],
        "imageUrl": "/images/workouts/shoulders/lateral-raise.jpg",
        "instructions": "Stand tall with slight forward hinge, dumbbells at thighs with elbows slightly bent.",
        "technique": "Raise arms laterally leading with elbows until parallel to floor. Pour the pitcher slightly with thumbs angled down.",
        "breathing": "Exhale as you raise outward; inhale on controlled descent.",
        "commonMistakes": [
          "Using torso momentum or swinging",
          "Shrugging traps instead of isolating lateral delts"
        ]
      },
      {
        "id": "e8",
        "name": "Front Raise",
        "targetMuscle": "Anterior Deltoid Head",
        "equipment": "Dumbbells (Pair)",
        "sets": 3,
        "reps": "10-12",
        "weight": "12 kg",
        "restTime": 60,
        "completed": false,
        "completedSets": [
          false,
          false,
          false
        ],
        "imageUrl": "/images/workouts/shoulders/front-raise.jpg",
        "instructions": "Stand upright holding dumbbells in front of thighs with overhand grip.",
        "technique": "Raise dumbbells straight forward to eye level with strict control. Pause for a split second, then lower slowly.",
        "breathing": "Exhale on upward lift; inhale lowering down.",
        "commonMistakes": [
          "Swinging hips to launch dumbbells",
          "Raising far above shoulder level"
        ]
      },
      {
        "id": "e9",
        "name": "Rear Delt Fly",
        "targetMuscle": "Posterior Deltoids & Rhomboids",
        "equipment": "Dumbbells & 45° Torso Hinge",
        "sets": 3,
        "reps": "12-15",
        "weight": "10 kg",
        "restTime": 60,
        "completed": false,
        "completedSets": [
          false,
          false,
          false
        ],
        "imageUrl": "/images/workouts/shoulders/rear-delt-fly.jpg",
        "instructions": "Hinge at hips to a 45-degree angle with flat spine and soft knees. Let dumbbells hang below shoulders.",
        "technique": "Sweep arms out wide and slightly back like wings, squeezing the back of your shoulders at the peak.",
        "breathing": "Exhale raising wide; inhale returning under control.",
        "commonMistakes": [
          "Rounding lower back",
          "Using heavy weights and turning it into a row"
        ]
      },
      {
        "id": "e10",
        "name": "Shrugs",
        "targetMuscle": "Upper Trapezius",
        "equipment": "Heavy Dumbbells (Pair)",
        "sets": 3,
        "reps": "12-15",
        "weight": "32 kg",
        "restTime": 60,
        "completed": false,
        "completedSets": [
          false,
          false,
          false
        ],
        "imageUrl": "/images/workouts/shoulders/shrugs.jpg",
        "instructions": "Hold heavy dumbbells at your sides with neutral grip, arms straight and shoulders back.",
        "technique": "Elevate shoulders straight upward towards your ears. Hold the peak contraction for 1-2 seconds, then lower under control.",
        "breathing": "Exhale on shrug elevation; inhale on the eccentric stretch.",
        "commonMistakes": [
          "Rolling shoulders in circles (injures rotator cuffs)",
          "Bending elbows to assist lift"
        ]
      }
    ]
  },
  {
    "dayNumber": 3,
    "dayName": "Day 3 — BICEPS",
    "focus": "Arm Thickness, Bicep Peak Hypertrophy & Brachialis Density",
    "targetGroup": "Biceps",
    "warmup": "5 min wrist rotations, light band curls & forearm stretches.",
    "cooldown": "Biceps wall stretch & forearm flexor/extensor stretches.",
    "exercises": [
      {
        "id": "e11",
        "name": "Barbell Curl",
        "targetMuscle": "Biceps Brachii (Short & Long Head)",
        "equipment": "Olympic / EZ-Curl Barbell",
        "sets": 4,
        "reps": "8-10",
        "weight": "35 kg",
        "restTime": 75,
        "completed": false,
        "completedSets": [
          false,
          false,
          false,
          false
        ],
        "imageUrl": "/images/workouts/biceps/barbell-curl.jpg",
        "instructions": "Stand tall holding barbell with shoulder-width supinated grip, elbows tucked against ribcage.",
        "technique": "Curl bar upward in a smooth arc to upper chest. Squeeze biceps hard at peak, then take 3 seconds to lower.",
        "breathing": "Exhale curling upward; inhale lowering down.",
        "commonMistakes": [
          "Rocking torso back and forth",
          "Flaring elbows away from sides",
          "Letting bar drop freely"
        ]
      },
      {
        "id": "e12",
        "name": "Dumbbell Curl",
        "targetMuscle": "Biceps Brachii Supination",
        "equipment": "Dumbbells (Pair)",
        "sets": 4,
        "reps": "10-12",
        "weight": "16 kg",
        "restTime": 60,
        "completed": false,
        "completedSets": [
          false,
          false,
          false,
          false
        ],
        "imageUrl": "/images/workouts/biceps/dumbbell-curl.jpg",
        "instructions": "Hold dumbbells at sides with palms facing each other at bottom position.",
        "technique": "Curl up while rotating wrist (supination) so palm faces ceiling by mid-repetition. Squeeze at top.",
        "breathing": "Exhale as you curl and supinate; inhale during descent.",
        "commonMistakes": [
          "Swinging shoulders forward to assist",
          "Failing to fully supinate wrist"
        ]
      },
      {
        "id": "e13",
        "name": "Hammer Curl",
        "targetMuscle": "Brachialis & Forearm Brachioradialis",
        "equipment": "Dumbbells (Neutral Grip)",
        "sets": 3,
        "reps": "10-12",
        "weight": "16 kg",
        "restTime": 60,
        "completed": false,
        "completedSets": [
          false,
          false,
          false
        ],
        "imageUrl": "/images/workouts/biceps/hammer-curl.jpg",
        "instructions": "Hold dumbbells with palms facing each other (neutral grip) throughout entire rep.",
        "technique": "Curl straight up toward shoulders maintaining neutral palms. Great for widening arm profile and forearms.",
        "breathing": "Exhale on contraction; inhale on descent.",
        "commonMistakes": [
          "Elbows moving forward past ribcage",
          "Using excessive torso sway"
        ]
      },
      {
        "id": "e14",
        "name": "Preacher Curl",
        "targetMuscle": "Biceps Brachii (Isolated Short Head)",
        "equipment": "Preacher Bench & EZ-Bar",
        "sets": 3,
        "reps": "10-12",
        "weight": "28 kg",
        "restTime": 60,
        "completed": false,
        "completedSets": [
          false,
          false,
          false
        ],
        "imageUrl": "/images/workouts/biceps/preacher-curl.jpg",
        "instructions": "Sit at preacher bench with upper arms flat against 45-degree pad, gripping inner EZ-bar knurling.",
        "technique": "Curl bar toward chin without lifting elbows off pad. Lower under strict control to 95% extension.",
        "breathing": "Exhale curling bar up; inhale as you lower smoothly.",
        "commonMistakes": [
          "Hyperextending and locking out elbow violently at bottom",
          "Lifting body off seat"
        ]
      },
      {
        "id": "e15",
        "name": "Concentration Curl",
        "targetMuscle": "Biceps Isolation Peak Contraction",
        "equipment": "Flat Bench & Single Dumbbell",
        "sets": 3,
        "reps": "12",
        "weight": "14 kg",
        "restTime": 45,
        "completed": false,
        "completedSets": [
          false,
          false,
          false
        ],
        "imageUrl": "/images/workouts/biceps/concentration-curl.jpg",
        "instructions": "Sit on bench with legs spread. Brace back of elbow against inner thigh of same side.",
        "technique": "Curl dumbbell up smoothly towards your face, keeping torso steady. Peak squeeze at top for 1 second.",
        "breathing": "Exhale curling; inhale lowering.",
        "commonMistakes": [
          "Moving elbow along thigh during repetition",
          "Using back momentum"
        ]
      }
    ]
  },
  {
    "dayNumber": 4,
    "dayName": "Day 4 — TRICEPS",
    "focus": "Tricep Horseshoe, Lockout Power & Density",
    "targetGroup": "Triceps",
    "warmup": "5 min arm circles, light cable pushdowns & elbow mobility.",
    "cooldown": "Overhead triceps stretch & cross-body arm stretch.",
    "exercises": [
      {
        "id": "e16",
        "name": "Close Grip Bench Press",
        "targetMuscle": "Triceps Lateral & Medial Heads",
        "equipment": "Olympic Barbell & Flat Bench",
        "sets": 4,
        "reps": "8-10",
        "weight": "65 kg",
        "restTime": 90,
        "completed": false,
        "completedSets": [
          false,
          false,
          false,
          false
        ],
        "imageUrl": "/images/workouts/triceps/close-grip-bench-press.jpg",
        "instructions": "Grip barbell shoulder-width apart (approx 12-14 inches). Keep elbows tucked close to ribcage.",
        "technique": "Lower bar to lower ribcage under control, drive up forcefully locking out triceps.",
        "breathing": "Inhale lowering bar; exhale pressing up.",
        "commonMistakes": [
          "Hands too close together (<8 inches) which strains wrists",
          "Elbows flaring outward"
        ]
      },
      {
        "id": "e17",
        "name": "Rope Push Down",
        "targetMuscle": "Triceps Lateral Head Peak Lockout",
        "equipment": "High Cable Pulley & Rope Attachment",
        "sets": 4,
        "reps": "10-12",
        "weight": "26 kg",
        "restTime": 60,
        "completed": false,
        "completedSets": [
          false,
          false,
          false,
          false
        ],
        "imageUrl": "/images/workouts/triceps/rope-pushdown.jpg",
        "instructions": "Grip rope attachment with palms facing inward, slight forward hinge at hips, elbows pinned to sides.",
        "technique": "Push rope downward and flare rope ends apart at full lockout, squeezing triceps for 1 second.",
        "breathing": "Exhale pushing down into lockout; inhale allowing rope to return to chest height.",
        "commonMistakes": [
          "Letting elbows drift forward and backward",
          "Using body weight to press rope"
        ]
      },
      {
        "id": "e18",
        "name": "Overhead Triceps Extension",
        "targetMuscle": "Triceps Long Head (Full Stretch)",
        "equipment": "Seated Bench & Heavy Dumbbell",
        "sets": 3,
        "reps": "10-12",
        "weight": "24 kg",
        "restTime": 60,
        "completed": false,
        "completedSets": [
          false,
          false,
          false
        ],
        "imageUrl": "/images/workouts/triceps/overhead-extension.jpg",
        "instructions": "Sit upright gripping one dumbbell with both hands in diamond grip overhead.",
        "technique": "Lower dumbbell behind neck keeping elbows pointing upward. Extend arms back overhead to full lockout.",
        "breathing": "Inhale descending behind neck; exhale extending overhead.",
        "commonMistakes": [
          "Elbows flaring excessively wide",
          "Arching lower back off backrest"
        ]
      },
      {
        "id": "e19",
        "name": "Dips",
        "targetMuscle": "Triceps & Anterior Deltoids",
        "equipment": "Parallel Bar Dips / Bench",
        "sets": 3,
        "reps": "10-12",
        "weight": "Bodyweight",
        "restTime": 60,
        "completed": false,
        "completedSets": [
          false,
          false,
          false
        ],
        "imageUrl": "/images/workouts/triceps/dips.jpg",
        "instructions": "Mount parallel dip bars with arms straight and shoulders depressed down. Torso upright.",
        "technique": "Lower body by bending elbows until arms form 90 degrees. Press through palms to lock out.",
        "breathing": "Inhale lowering hips; exhale pressing up.",
        "commonMistakes": [
          "Leaning too far forward (shifts load to chest)",
          "Shrugging shoulders"
        ]
      },
      {
        "id": "e20",
        "name": "Triceps Kickback",
        "targetMuscle": "Triceps Lateral & Long Head Lockout",
        "equipment": "Dumbbell & Flat Bench Support",
        "sets": 3,
        "reps": "12",
        "weight": "10 kg",
        "restTime": 45,
        "completed": false,
        "completedSets": [
          false,
          false,
          false
        ],
        "imageUrl": "/images/workouts/triceps/triceps-kickback.jpg",
        "instructions": "Hinge torso parallel to floor, pin upper arm alongside ribcage, holding dumbbell.",
        "technique": "Extend forearm straight back into full elbow lockout, squeezing tricep hard before returning to 90 degrees.",
        "breathing": "Exhale extending back; inhale returning forward.",
        "commonMistakes": [
          "Dropping elbow during movement",
          "Swinging dumbbell with shoulder momentum"
        ]
      }
    ]
  },
  {
    "dayNumber": 5,
    "dayName": "Day 5 — BACK",
    "focus": "V-Taper Lats, Mid-Back Thickness & Deadlift Posterior Chain Power",
    "targetGroup": "Back",
    "warmup": "5-10 min band dislocates, light lat pulldowns & cat-cow spinal flexions.",
    "cooldown": "Dead hang from pull-up bar for 60 seconds & child's pose.",
    "exercises": [
      {
        "id": "e21",
        "name": "Pull-Ups",
        "targetMuscle": "Latissimus Dorsi (V-Taper Width)",
        "equipment": "Rigid Overhead Pull-Up Bar",
        "sets": 4,
        "reps": "6-10",
        "weight": "Bodyweight",
        "restTime": 90,
        "completed": false,
        "completedSets": [
          false,
          false,
          false,
          false
        ],
        "imageUrl": "/images/workouts/back/pull-ups.jpg",
        "instructions": "Grip pull-up bar slightly wider than shoulder width with overhand grip from a full dead-hang.",
        "technique": "Drive elbows down toward your hips and pull upper chest up to touch the bar. Lower under control.",
        "breathing": "Exhale pulling up; inhale lowering into full dead-hang stretch.",
        "commonMistakes": [
          "Kicking legs or kipping body",
          "Half reps without chin clearing bar or without full stretch"
        ]
      },
      {
        "id": "e22",
        "name": "Barbell Row",
        "targetMuscle": "Rhomboids, Lats & Mid-Back Thickness",
        "equipment": "Olympic Barbell & 45° Torso Angle",
        "sets": 4,
        "reps": "8-12",
        "weight": "70 kg",
        "restTime": 90,
        "completed": false,
        "completedSets": [
          false,
          false,
          false,
          false
        ],
        "imageUrl": "/images/workouts/back/barbell-row.jpg",
        "instructions": "Hinge forward at 45 degrees with flat spine and knees soft. Grip bar slightly wider than shoulders.",
        "technique": "Pull bar towards your navel, driving elbows back and pinching shoulder blades together tightly.",
        "breathing": "Exhale rowing upward; inhale lowering bar under control.",
        "commonMistakes": [
          "Rounding lumbar spine",
          "Standing too upright and turning it into a shrug"
        ]
      },
      {
        "id": "e23",
        "name": "Lat Pulldown",
        "targetMuscle": "Latissimus Dorsi (Outer Sweep)",
        "equipment": "Cable Lat Machine & Wide Curved Bar",
        "sets": 3,
        "reps": "10-12",
        "weight": "65 kg",
        "restTime": 60,
        "completed": false,
        "completedSets": [
          false,
          false,
          false
        ],
        "imageUrl": "/images/workouts/back/lat-pulldown.jpg",
        "instructions": "Lock thighs firmly under pads. Grip wide curved bar with overhand grip, slight lean back.",
        "technique": "Pull bar down smoothly to upper collarbone while expanding chest. Slowly control ascent back up.",
        "breathing": "Exhale pulling down; inhale returning bar overhead.",
        "commonMistakes": [
          "Pulling bar behind the neck (dangerous for rotator cuffs)",
          "Swinging torso backward excessively"
        ]
      },
      {
        "id": "e24",
        "name": "Seated Cable Row",
        "targetMuscle": "Middle Traps, Rhomboids & Lower Lats",
        "equipment": "Low Pulley Cable Row & V-Grip Handle",
        "sets": 3,
        "reps": "10-12",
        "weight": "60 kg",
        "restTime": 60,
        "completed": false,
        "completedSets": [
          false,
          false,
          false
        ],
        "imageUrl": "/images/workouts/back/seated-cable-row.jpg",
        "instructions": "Sit upright with feet braced against footplates and knees softly bent. Grasp V-grip handle.",
        "technique": "Pull handle into lower abdomen while keeping spine tall. Squeeze back muscles for 1 second.",
        "breathing": "Exhale pulling into ribs; inhale extending arms forward.",
        "commonMistakes": [
          "Rounding lower back reaching forward",
          "Leaning back excessively to jerk weight"
        ]
      },
      {
        "id": "e25",
        "name": "Deadlift",
        "targetMuscle": "Entire Posterior Chain, Erector Spinae & Glutes",
        "equipment": "Olympic Barbell & Bumper Plates",
        "sets": 3,
        "reps": "6-8",
        "weight": "115 kg",
        "restTime": 120,
        "completed": false,
        "completedSets": [
          false,
          false,
          false
        ],
        "imageUrl": "/images/workouts/back/deadlift.jpg",
        "instructions": "Bar over midfoot, feet hip-width. Hinge down and take double-overhand or mixed grip. Pull chest proud and lock lats.",
        "technique": "Push the floor away through midfoot, keeping bar glued to shins and thighs until hips lock out tall.",
        "breathing": "Deep diaphragmatic breath and brace at bottom; exhale through lockout.",
        "commonMistakes": [
          "Rounding lower back",
          "Squatting the bar instead of hinging",
          "Hyperextending spine at lockout"
        ]
      }
    ]
  },
  {
    "dayNumber": 6,
    "dayName": "Day 6 — LEGS",
    "focus": "Quad Teardrop Hypertrophy, Hamstring Sweep & Calf Density",
    "targetGroup": "Legs",
    "warmup": "5-10 min stationary bike, bodyweight air squats & hip 90/90 mobility.",
    "cooldown": "Standing quad stretch, seated hamstring stretch & calf wall stretch.",
    "exercises": [
      {
        "id": "e26",
        "name": "Barbell Squat",
        "targetMuscle": "Quadriceps, Glutes & Adductors",
        "equipment": "Squat Rack & Olympic Barbell",
        "sets": 4,
        "reps": "8-10",
        "weight": "95 kg",
        "restTime": 120,
        "completed": false,
        "completedSets": [
          false,
          false,
          false,
          false
        ],
        "imageUrl": "/images/workouts/legs/barbell-squat.jpg",
        "instructions": "Rest bar across upper traps (high bar). Feet shoulder-width apart, toes turned out 15 degrees. Brace core 360 degrees.",
        "technique": "Descend by breaking at hips and knees until hip crease is parallel or below knees. Drive up through midfoot.",
        "breathing": "Big breath into belly at top and hold; exhale as you pass sticking point on way up.",
        "commonMistakes": [
          "Knees caving inward (valgus collapse)",
          "Heels lifting off floor",
          "Butt wink/rounding lower back"
        ]
      },
      {
        "id": "e27",
        "name": "Leg Press",
        "targetMuscle": "Quadriceps & Gluteus Maximus",
        "equipment": "45° Plate-Loaded Leg Press Sled",
        "sets": 4,
        "reps": "10-12",
        "weight": "180 kg",
        "restTime": 90,
        "completed": false,
        "completedSets": [
          false,
          false,
          false,
          false
        ],
        "imageUrl": "/images/workouts/legs/leg-press.jpg",
        "instructions": "Sit firmly in seat with lower back and hips pressed against pad. Place feet shoulder-width on footplate.",
        "technique": "Release safety levers. Lower sled until knees reach 90 degrees without rounding tailbone. Press back up without knee lockout.",
        "breathing": "Inhale lowering sled; exhale driving footplate away.",
        "commonMistakes": [
          "Allowing pelvis to curl off seat",
          "Locking knees aggressively at top"
        ]
      },
      {
        "id": "e28",
        "name": "Leg Extension",
        "targetMuscle": "Quadriceps (Rectus Femoris Isolation)",
        "equipment": "Leg Extension Machine & Shin Roller",
        "sets": 3,
        "reps": "10-15",
        "weight": "50 kg",
        "restTime": 60,
        "completed": false,
        "completedSets": [
          false,
          false,
          false
        ],
        "imageUrl": "/images/workouts/legs/leg-extension.jpg",
        "instructions": "Align knee joint with machine pivot axis. Pad rests against lower shins just above ankles.",
        "technique": "Extend legs fully, squeeze quads hard at the top for 1 full second, then take 3 seconds to lower.",
        "breathing": "Exhale extending upward; inhale lowering slowly.",
        "commonMistakes": [
          "Using momentum to swing pad",
          "Allowing weight stack to slam between reps"
        ]
      },
      {
        "id": "e29",
        "name": "Leg Curl",
        "targetMuscle": "Hamstrings (Biceps Femoris)",
        "equipment": "Prone Hamstring Curl Bench",
        "sets": 3,
        "reps": "10-15",
        "weight": "45 kg",
        "restTime": 60,
        "completed": false,
        "completedSets": [
          false,
          false,
          false
        ],
        "imageUrl": "/images/workouts/legs/leg-curl.jpg",
        "instructions": "Lie face down with roller pad positioned just below calf muscles. Hold side handles.",
        "technique": "Curl heels up toward glutes while keeping hips pinned to pad. Squeeze hamstrings, then control return.",
        "breathing": "Exhale curling heels up; inhale lowering under control.",
        "commonMistakes": [
          "Hips lifting off bench to assist curl",
          "Incomplete range of motion"
        ]
      },
      {
        "id": "e30",
        "name": "Calf Raise",
        "targetMuscle": "Gastrocnemius & Soleus",
        "equipment": "Elevated Block & Machine / Dumbbells",
        "sets": 4,
        "reps": "12-20",
        "weight": "70 kg",
        "restTime": 45,
        "completed": false,
        "completedSets": [
          false,
          false,
          false,
          false
        ],
        "imageUrl": "/images/workouts/legs/calf-raise.jpg",
        "instructions": "Place balls of feet on edge of calf block, heels hanging free.",
        "technique": "Lower heels into a deep calf stretch for 1 second, then explode up onto toes and hold peak squeeze for 2 seconds.",
        "breathing": "Inhale dropping heels; exhale pressing high onto toes.",
        "commonMistakes": [
          "Bouncing quickly without pauses",
          "Bending knees and turning it into a squat"
        ]
      }
    ]
  },
  {
    "dayNumber": 7,
    "dayName": "Day 7 — REST AND RECOVERY",
    "focus": "CNS Restoration, Active Mobility, Hydration & Sleep Repair",
    "targetGroup": "Recovery",
    "warmup": "Light breathing exercises & diaphragmatic expansion.",
    "cooldown": "Full rest & 7-9 hours restorative deep sleep.",
    "exercises": [
      {
        "id": "e31",
        "name": "Walking",
        "targetMuscle": "Cardiovascular & Lymphatic Flow",
        "equipment": "Outdoor Path / Gentle Treadmill Pace",
        "sets": 1,
        "reps": "30 mins",
        "weight": "Bodyweight",
        "restTime": 0,
        "completed": false,
        "completedSets": [
          false
        ],
        "imageUrl": "/images/workouts/recovery/walking.jpg",
        "instructions": "Perform a gentle brisk walk at nasal breathing pace (60-70% max heart rate).",
        "technique": "Stimulates lymphatic drainage, clears metabolic waste, enhances muscle recovery without systemic fatigue.",
        "breathing": "Breathe rhythmically in and out through nose.",
        "commonMistakes": [
          "Walking too fast and turning it into high-intensity cardio"
        ]
      },
      {
        "id": "e32",
        "name": "Full Body Stretching",
        "targetMuscle": "Joint Mobility, Fascia & Hip Openers",
        "equipment": "Yoga Mat & Foam Roller",
        "sets": 1,
        "reps": "15-20 mins",
        "weight": "Bodyweight",
        "restTime": 0,
        "completed": false,
        "completedSets": [
          false
        ],
        "imageUrl": "/images/workouts/recovery/stretching.jpg",
        "instructions": "Guided mobility circuit covering thoracic spine rotation, world's greatest stretch, hip flexors, and hamstrings.",
        "technique": "Hold each stretch for 30-45 seconds without bouncing. Focus on relaxing tight connective tissue.",
        "breathing": "Deep diaphragmatic belly breathing.",
        "commonMistakes": [
          "Aggressively forcing into painful joint ranges"
        ]
      },
      {
        "id": "e33",
        "name": "Mobility Exercises",
        "targetMuscle": "Cellular Repair, Protein Synthesis & CNS",
        "equipment": "3-4L Water, High Protein & 7-9h Sleep",
        "sets": 1,
        "reps": "Full Day Protocol",
        "weight": "Recovery Target",
        "restTime": 0,
        "completed": false,
        "completedSets": [
          false
        ],
        "imageUrl": "/images/workouts/recovery/mobility.jpg",
        "instructions": "Drink 3-4 liters of water with electrolytes, hit 2.0g/kg protein goal, and prioritize 7-9 hours of uninterrupted sleep.",
        "technique": "Rest is when hypertrophy occurs. Keep room dark, cool, and stay off screens 45 mins before bedtime.",
        "breathing": "Slow 4-7-8 relaxing breathing before sleep.",
        "commonMistakes": [
          "Skipping hydration or skimping on protein on rest days"
        ]
      }
    ]
  }
],
  bulking: [
  {
    "dayNumber": 1,
    "dayName": "Day 1 — CHEST",
    "focus": "Pectoral Hypertrophy, Upper Chest Density & Push Power",
    "targetGroup": "Chest",
    "warmup": "5-10 min dynamic shoulder circles, band pull-aparts & 2 warm-up sets of light bench press.",
    "cooldown": "5 min doorway chest stretch & overhead triceps mobility.",
    "exercises": [
      {
        "id": "e1",
        "name": "Barbell Bench Press",
        "targetMuscle": "Pectoralis Major & Triceps",
        "equipment": "Olympic Barbell & Flat Bench",
        "sets": 4,
        "reps": "8-10",
        "weight": "75 kg",
        "restTime": 90,
        "completed": false,
        "completedSets": [
          false,
          false,
          false,
          false
        ],
        "imageUrl": "/images/workouts/chest/bench-press.jpg",
        "instructions": "Lie flat on bench with eyes under barbell. Grip slightly wider than shoulder width, arch lower back slightly, and retract scapulae.",
        "technique": "Lower bar in a controlled 3-second descent touching lower sternum. Drive upward explosively without flaring elbows.",
        "breathing": "Inhale deeply at the top and hold during descent; exhale forcefully past the sticking point.",
        "commonMistakes": [
          "Flaring elbows out to 90 degrees",
          "Bouncing the barbell off ribcage",
          "Lifting hips off the bench"
        ]
      },
      {
        "id": "e2",
        "name": "Incline Dumbbell Press",
        "targetMuscle": "Upper Clavicular Pectoralis",
        "equipment": "Adjustable Bench (30°) & Dumbbells",
        "sets": 4,
        "reps": "8-12",
        "weight": "26 kg",
        "restTime": 90,
        "completed": false,
        "completedSets": [
          false,
          false,
          false,
          false
        ],
        "imageUrl": "/images/workouts/chest/incline-dumbbell-press.jpg",
        "instructions": "Set bench to 30 degrees. Kick dumbbells up to shoulder level with knees, plant feet firmly, and press up over upper chest.",
        "technique": "Keep elbows at 45 degrees to torso. Lower until you feel a deep stretch in upper pecs, then drive inward.",
        "breathing": "Inhale on the lowering phase; exhale as you push the dumbbells upward.",
        "commonMistakes": [
          "Setting bench angle too high (>45°) which shifts load to shoulders",
          "Touching dumbbells together at top and losing tension"
        ]
      },
      {
        "id": "e3",
        "name": "Chest Fly",
        "targetMuscle": "Sternal Pectoralis Adduction",
        "equipment": "Flat Bench & Dumbbells (Pair)",
        "sets": 3,
        "reps": "10-12",
        "weight": "16 kg",
        "restTime": 60,
        "completed": false,
        "completedSets": [
          false,
          false,
          false
        ],
        "imageUrl": "/images/workouts/chest/chest-fly.jpg",
        "instructions": "Lie supine holding dumbbells above chest with neutral grip and slight bend in elbows.",
        "technique": "Open arms in a wide hugging arc until chest is stretched. Squeeze pecs hard to bring dumbbells back together.",
        "breathing": "Inhale as you open wide into the chest stretch; exhale as you adduct arms back to center.",
        "commonMistakes": [
          "Bending elbows too much and turning it into a press",
          "Going too heavy and hyperextending shoulders"
        ]
      },
      {
        "id": "e4",
        "name": "Dumbbell Pullover",
        "targetMuscle": "Upper Chest, Serratus & Lats",
        "equipment": "Cross-Bench & Heavy Dumbbell",
        "sets": 3,
        "reps": "10-12",
        "weight": "22 kg",
        "restTime": 60,
        "completed": false,
        "completedSets": [
          false,
          false,
          false
        ],
        "imageUrl": "/images/workouts/chest/dumbbell-pullover.jpg",
        "instructions": "Rest upper back perpendicular across a flat bench, hips slightly lowered. Hold one dumbbell with both hands in diamond grip.",
        "technique": "Lower dumbbell behind head in an arc until a deep ribcage stretch is achieved. Pull back over chest focusing on serratus and pecs.",
        "breathing": "Take a deep diaphragmatic breath expanding the ribcage as the weight lowers; exhale as you pull over.",
        "commonMistakes": [
          "Bending elbows excessively like a triceps extension",
          "Allowing hips to rise up above bench height"
        ]
      },
      {
        "id": "e5",
        "name": "Push-Ups",
        "targetMuscle": "Chest, Anterior Delts & Core",
        "equipment": "Bodyweight Floor Calisthenics",
        "sets": 3,
        "reps": "MAX",
        "weight": "Bodyweight",
        "restTime": 60,
        "completed": false,
        "completedSets": [
          false,
          false,
          false
        ],
        "imageUrl": "/images/workouts/chest/push-ups.jpg",
        "instructions": "Place hands shoulder-width apart on floor, feet together, body in rigid plank.",
        "technique": "Lower chest to 1 inch off the floor with elbows tracking 45 degrees back. Press up to full arm extension.",
        "breathing": "Inhale descending; exhale driving up while bracing core.",
        "commonMistakes": [
          "Sagging lower back or piking hips in the air",
          "Half reps without full chest depth"
        ]
      }
    ]
  },
  {
    "dayNumber": 2,
    "dayName": "Day 2 — SHOULDERS",
    "focus": "3D Deltoid Mass, Overhead Power & Upper Trapezius",
    "targetGroup": "Shoulders",
    "warmup": "5-10 min shoulder pass-throughs, face pulls & rotator cuff warm-up.",
    "cooldown": "Cross-body shoulder stretch & gentle neck lateral stretches.",
    "exercises": [
      {
        "id": "e6",
        "name": "Overhead Press",
        "targetMuscle": "Anterior & Lateral Deltoids",
        "equipment": "Olympic Barbell & Power Rack",
        "sets": 4,
        "reps": "8-10",
        "weight": "50 kg",
        "restTime": 90,
        "completed": false,
        "completedSets": [
          false,
          false,
          false,
          false
        ],
        "imageUrl": "/images/workouts/shoulders/overhead-press.jpg",
        "instructions": "Stand with feet shoulder-width, bar resting across clavicles. Squeeze glutes and brace core.",
        "technique": "Press bar vertically, tilting head slightly back to clear chin, then pushing head through window at top lockout.",
        "breathing": "Inhale and brace core before pressing; exhale once past forehead level.",
        "commonMistakes": [
          "Excessive lower back arching",
          "Pressing bar forward instead of vertical",
          "Not locking out at top"
        ]
      },
      {
        "id": "e7",
        "name": "Lateral Raise",
        "targetMuscle": "Lateral Deltoid (Shoulder Width)",
        "equipment": "Dumbbells (Pair)",
        "sets": 4,
        "reps": "10-15",
        "weight": "12 kg",
        "restTime": 60,
        "completed": false,
        "completedSets": [
          false,
          false,
          false,
          false
        ],
        "imageUrl": "/images/workouts/shoulders/lateral-raise.jpg",
        "instructions": "Stand tall with slight forward hinge, dumbbells at thighs with elbows slightly bent.",
        "technique": "Raise arms laterally leading with elbows until parallel to floor. Pour the pitcher slightly with thumbs angled down.",
        "breathing": "Exhale as you raise outward; inhale on controlled descent.",
        "commonMistakes": [
          "Using torso momentum or swinging",
          "Shrugging traps instead of isolating lateral delts"
        ]
      },
      {
        "id": "e8",
        "name": "Front Raise",
        "targetMuscle": "Anterior Deltoid Head",
        "equipment": "Dumbbells (Pair)",
        "sets": 3,
        "reps": "10-12",
        "weight": "12 kg",
        "restTime": 60,
        "completed": false,
        "completedSets": [
          false,
          false,
          false
        ],
        "imageUrl": "/images/workouts/shoulders/front-raise.jpg",
        "instructions": "Stand upright holding dumbbells in front of thighs with overhand grip.",
        "technique": "Raise dumbbells straight forward to eye level with strict control. Pause for a split second, then lower slowly.",
        "breathing": "Exhale on upward lift; inhale lowering down.",
        "commonMistakes": [
          "Swinging hips to launch dumbbells",
          "Raising far above shoulder level"
        ]
      },
      {
        "id": "e9",
        "name": "Rear Delt Fly",
        "targetMuscle": "Posterior Deltoids & Rhomboids",
        "equipment": "Dumbbells & 45° Torso Hinge",
        "sets": 3,
        "reps": "12-15",
        "weight": "10 kg",
        "restTime": 60,
        "completed": false,
        "completedSets": [
          false,
          false,
          false
        ],
        "imageUrl": "/images/workouts/shoulders/rear-delt-fly.jpg",
        "instructions": "Hinge at hips to a 45-degree angle with flat spine and soft knees. Let dumbbells hang below shoulders.",
        "technique": "Sweep arms out wide and slightly back like wings, squeezing the back of your shoulders at the peak.",
        "breathing": "Exhale raising wide; inhale returning under control.",
        "commonMistakes": [
          "Rounding lower back",
          "Using heavy weights and turning it into a row"
        ]
      },
      {
        "id": "e10",
        "name": "Shrugs",
        "targetMuscle": "Upper Trapezius",
        "equipment": "Heavy Dumbbells (Pair)",
        "sets": 3,
        "reps": "12-15",
        "weight": "32 kg",
        "restTime": 60,
        "completed": false,
        "completedSets": [
          false,
          false,
          false
        ],
        "imageUrl": "/images/workouts/shoulders/shrugs.jpg",
        "instructions": "Hold heavy dumbbells at your sides with neutral grip, arms straight and shoulders back.",
        "technique": "Elevate shoulders straight upward towards your ears. Hold the peak contraction for 1-2 seconds, then lower under control.",
        "breathing": "Exhale on shrug elevation; inhale on the eccentric stretch.",
        "commonMistakes": [
          "Rolling shoulders in circles (injures rotator cuffs)",
          "Bending elbows to assist lift"
        ]
      }
    ]
  },
  {
    "dayNumber": 3,
    "dayName": "Day 3 — BICEPS",
    "focus": "Arm Thickness, Bicep Peak Hypertrophy & Brachialis Density",
    "targetGroup": "Biceps",
    "warmup": "5 min wrist rotations, light band curls & forearm stretches.",
    "cooldown": "Biceps wall stretch & forearm flexor/extensor stretches.",
    "exercises": [
      {
        "id": "e11",
        "name": "Barbell Curl",
        "targetMuscle": "Biceps Brachii (Short & Long Head)",
        "equipment": "Olympic / EZ-Curl Barbell",
        "sets": 4,
        "reps": "8-10",
        "weight": "35 kg",
        "restTime": 75,
        "completed": false,
        "completedSets": [
          false,
          false,
          false,
          false
        ],
        "imageUrl": "/images/workouts/biceps/barbell-curl.jpg",
        "instructions": "Stand tall holding barbell with shoulder-width supinated grip, elbows tucked against ribcage.",
        "technique": "Curl bar upward in a smooth arc to upper chest. Squeeze biceps hard at peak, then take 3 seconds to lower.",
        "breathing": "Exhale curling upward; inhale lowering down.",
        "commonMistakes": [
          "Rocking torso back and forth",
          "Flaring elbows away from sides",
          "Letting bar drop freely"
        ]
      },
      {
        "id": "e12",
        "name": "Dumbbell Curl",
        "targetMuscle": "Biceps Brachii Supination",
        "equipment": "Dumbbells (Pair)",
        "sets": 4,
        "reps": "10-12",
        "weight": "16 kg",
        "restTime": 60,
        "completed": false,
        "completedSets": [
          false,
          false,
          false,
          false
        ],
        "imageUrl": "/images/workouts/biceps/dumbbell-curl.jpg",
        "instructions": "Hold dumbbells at sides with palms facing each other at bottom position.",
        "technique": "Curl up while rotating wrist (supination) so palm faces ceiling by mid-repetition. Squeeze at top.",
        "breathing": "Exhale as you curl and supinate; inhale during descent.",
        "commonMistakes": [
          "Swinging shoulders forward to assist",
          "Failing to fully supinate wrist"
        ]
      },
      {
        "id": "e13",
        "name": "Hammer Curl",
        "targetMuscle": "Brachialis & Forearm Brachioradialis",
        "equipment": "Dumbbells (Neutral Grip)",
        "sets": 3,
        "reps": "10-12",
        "weight": "16 kg",
        "restTime": 60,
        "completed": false,
        "completedSets": [
          false,
          false,
          false
        ],
        "imageUrl": "/images/workouts/biceps/hammer-curl.jpg",
        "instructions": "Hold dumbbells with palms facing each other (neutral grip) throughout entire rep.",
        "technique": "Curl straight up toward shoulders maintaining neutral palms. Great for widening arm profile and forearms.",
        "breathing": "Exhale on contraction; inhale on descent.",
        "commonMistakes": [
          "Elbows moving forward past ribcage",
          "Using excessive torso sway"
        ]
      },
      {
        "id": "e14",
        "name": "Preacher Curl",
        "targetMuscle": "Biceps Brachii (Isolated Short Head)",
        "equipment": "Preacher Bench & EZ-Bar",
        "sets": 3,
        "reps": "10-12",
        "weight": "28 kg",
        "restTime": 60,
        "completed": false,
        "completedSets": [
          false,
          false,
          false
        ],
        "imageUrl": "/images/workouts/biceps/preacher-curl.jpg",
        "instructions": "Sit at preacher bench with upper arms flat against 45-degree pad, gripping inner EZ-bar knurling.",
        "technique": "Curl bar toward chin without lifting elbows off pad. Lower under strict control to 95% extension.",
        "breathing": "Exhale curling bar up; inhale as you lower smoothly.",
        "commonMistakes": [
          "Hyperextending and locking out elbow violently at bottom",
          "Lifting body off seat"
        ]
      },
      {
        "id": "e15",
        "name": "Concentration Curl",
        "targetMuscle": "Biceps Isolation Peak Contraction",
        "equipment": "Flat Bench & Single Dumbbell",
        "sets": 3,
        "reps": "12",
        "weight": "14 kg",
        "restTime": 45,
        "completed": false,
        "completedSets": [
          false,
          false,
          false
        ],
        "imageUrl": "/images/workouts/biceps/concentration-curl.jpg",
        "instructions": "Sit on bench with legs spread. Brace back of elbow against inner thigh of same side.",
        "technique": "Curl dumbbell up smoothly towards your face, keeping torso steady. Peak squeeze at top for 1 second.",
        "breathing": "Exhale curling; inhale lowering.",
        "commonMistakes": [
          "Moving elbow along thigh during repetition",
          "Using back momentum"
        ]
      }
    ]
  },
  {
    "dayNumber": 4,
    "dayName": "Day 4 — TRICEPS",
    "focus": "Tricep Horseshoe, Lockout Power & Density",
    "targetGroup": "Triceps",
    "warmup": "5 min arm circles, light cable pushdowns & elbow mobility.",
    "cooldown": "Overhead triceps stretch & cross-body arm stretch.",
    "exercises": [
      {
        "id": "e16",
        "name": "Close Grip Bench Press",
        "targetMuscle": "Triceps Lateral & Medial Heads",
        "equipment": "Olympic Barbell & Flat Bench",
        "sets": 4,
        "reps": "8-10",
        "weight": "65 kg",
        "restTime": 90,
        "completed": false,
        "completedSets": [
          false,
          false,
          false,
          false
        ],
        "imageUrl": "/images/workouts/triceps/close-grip-bench-press.jpg",
        "instructions": "Grip barbell shoulder-width apart (approx 12-14 inches). Keep elbows tucked close to ribcage.",
        "technique": "Lower bar to lower ribcage under control, drive up forcefully locking out triceps.",
        "breathing": "Inhale lowering bar; exhale pressing up.",
        "commonMistakes": [
          "Hands too close together (<8 inches) which strains wrists",
          "Elbows flaring outward"
        ]
      },
      {
        "id": "e17",
        "name": "Rope Push Down",
        "targetMuscle": "Triceps Lateral Head Peak Lockout",
        "equipment": "High Cable Pulley & Rope Attachment",
        "sets": 4,
        "reps": "10-12",
        "weight": "26 kg",
        "restTime": 60,
        "completed": false,
        "completedSets": [
          false,
          false,
          false,
          false
        ],
        "imageUrl": "/images/workouts/triceps/rope-pushdown.jpg",
        "instructions": "Grip rope attachment with palms facing inward, slight forward hinge at hips, elbows pinned to sides.",
        "technique": "Push rope downward and flare rope ends apart at full lockout, squeezing triceps for 1 second.",
        "breathing": "Exhale pushing down into lockout; inhale allowing rope to return to chest height.",
        "commonMistakes": [
          "Letting elbows drift forward and backward",
          "Using body weight to press rope"
        ]
      },
      {
        "id": "e18",
        "name": "Overhead Triceps Extension",
        "targetMuscle": "Triceps Long Head (Full Stretch)",
        "equipment": "Seated Bench & Heavy Dumbbell",
        "sets": 3,
        "reps": "10-12",
        "weight": "24 kg",
        "restTime": 60,
        "completed": false,
        "completedSets": [
          false,
          false,
          false
        ],
        "imageUrl": "/images/workouts/triceps/overhead-extension.jpg",
        "instructions": "Sit upright gripping one dumbbell with both hands in diamond grip overhead.",
        "technique": "Lower dumbbell behind neck keeping elbows pointing upward. Extend arms back overhead to full lockout.",
        "breathing": "Inhale descending behind neck; exhale extending overhead.",
        "commonMistakes": [
          "Elbows flaring excessively wide",
          "Arching lower back off backrest"
        ]
      },
      {
        "id": "e19",
        "name": "Dips",
        "targetMuscle": "Triceps & Anterior Deltoids",
        "equipment": "Parallel Bar Dips / Bench",
        "sets": 3,
        "reps": "10-12",
        "weight": "Bodyweight",
        "restTime": 60,
        "completed": false,
        "completedSets": [
          false,
          false,
          false
        ],
        "imageUrl": "/images/workouts/triceps/dips.jpg",
        "instructions": "Mount parallel dip bars with arms straight and shoulders depressed down. Torso upright.",
        "technique": "Lower body by bending elbows until arms form 90 degrees. Press through palms to lock out.",
        "breathing": "Inhale lowering hips; exhale pressing up.",
        "commonMistakes": [
          "Leaning too far forward (shifts load to chest)",
          "Shrugging shoulders"
        ]
      },
      {
        "id": "e20",
        "name": "Triceps Kickback",
        "targetMuscle": "Triceps Lateral & Long Head Lockout",
        "equipment": "Dumbbell & Flat Bench Support",
        "sets": 3,
        "reps": "12",
        "weight": "10 kg",
        "restTime": 45,
        "completed": false,
        "completedSets": [
          false,
          false,
          false
        ],
        "imageUrl": "/images/workouts/triceps/triceps-kickback.jpg",
        "instructions": "Hinge torso parallel to floor, pin upper arm alongside ribcage, holding dumbbell.",
        "technique": "Extend forearm straight back into full elbow lockout, squeezing tricep hard before returning to 90 degrees.",
        "breathing": "Exhale extending back; inhale returning forward.",
        "commonMistakes": [
          "Dropping elbow during movement",
          "Swinging dumbbell with shoulder momentum"
        ]
      }
    ]
  },
  {
    "dayNumber": 5,
    "dayName": "Day 5 — BACK",
    "focus": "V-Taper Lats, Mid-Back Thickness & Deadlift Posterior Chain Power",
    "targetGroup": "Back",
    "warmup": "5-10 min band dislocates, light lat pulldowns & cat-cow spinal flexions.",
    "cooldown": "Dead hang from pull-up bar for 60 seconds & child's pose.",
    "exercises": [
      {
        "id": "e21",
        "name": "Pull-Ups",
        "targetMuscle": "Latissimus Dorsi (V-Taper Width)",
        "equipment": "Rigid Overhead Pull-Up Bar",
        "sets": 4,
        "reps": "6-10",
        "weight": "Bodyweight",
        "restTime": 90,
        "completed": false,
        "completedSets": [
          false,
          false,
          false,
          false
        ],
        "imageUrl": "/images/workouts/back/pull-ups.jpg",
        "instructions": "Grip pull-up bar slightly wider than shoulder width with overhand grip from a full dead-hang.",
        "technique": "Drive elbows down toward your hips and pull upper chest up to touch the bar. Lower under control.",
        "breathing": "Exhale pulling up; inhale lowering into full dead-hang stretch.",
        "commonMistakes": [
          "Kicking legs or kipping body",
          "Half reps without chin clearing bar or without full stretch"
        ]
      },
      {
        "id": "e22",
        "name": "Barbell Row",
        "targetMuscle": "Rhomboids, Lats & Mid-Back Thickness",
        "equipment": "Olympic Barbell & 45° Torso Angle",
        "sets": 4,
        "reps": "8-12",
        "weight": "70 kg",
        "restTime": 90,
        "completed": false,
        "completedSets": [
          false,
          false,
          false,
          false
        ],
        "imageUrl": "/images/workouts/back/barbell-row.jpg",
        "instructions": "Hinge forward at 45 degrees with flat spine and knees soft. Grip bar slightly wider than shoulders.",
        "technique": "Pull bar towards your navel, driving elbows back and pinching shoulder blades together tightly.",
        "breathing": "Exhale rowing upward; inhale lowering bar under control.",
        "commonMistakes": [
          "Rounding lumbar spine",
          "Standing too upright and turning it into a shrug"
        ]
      },
      {
        "id": "e23",
        "name": "Lat Pulldown",
        "targetMuscle": "Latissimus Dorsi (Outer Sweep)",
        "equipment": "Cable Lat Machine & Wide Curved Bar",
        "sets": 3,
        "reps": "10-12",
        "weight": "65 kg",
        "restTime": 60,
        "completed": false,
        "completedSets": [
          false,
          false,
          false
        ],
        "imageUrl": "/images/workouts/back/lat-pulldown.jpg",
        "instructions": "Lock thighs firmly under pads. Grip wide curved bar with overhand grip, slight lean back.",
        "technique": "Pull bar down smoothly to upper collarbone while expanding chest. Slowly control ascent back up.",
        "breathing": "Exhale pulling down; inhale returning bar overhead.",
        "commonMistakes": [
          "Pulling bar behind the neck (dangerous for rotator cuffs)",
          "Swinging torso backward excessively"
        ]
      },
      {
        "id": "e24",
        "name": "Seated Cable Row",
        "targetMuscle": "Middle Traps, Rhomboids & Lower Lats",
        "equipment": "Low Pulley Cable Row & V-Grip Handle",
        "sets": 3,
        "reps": "10-12",
        "weight": "60 kg",
        "restTime": 60,
        "completed": false,
        "completedSets": [
          false,
          false,
          false
        ],
        "imageUrl": "/images/workouts/back/seated-cable-row.jpg",
        "instructions": "Sit upright with feet braced against footplates and knees softly bent. Grasp V-grip handle.",
        "technique": "Pull handle into lower abdomen while keeping spine tall. Squeeze back muscles for 1 second.",
        "breathing": "Exhale pulling into ribs; inhale extending arms forward.",
        "commonMistakes": [
          "Rounding lower back reaching forward",
          "Leaning back excessively to jerk weight"
        ]
      },
      {
        "id": "e25",
        "name": "Deadlift",
        "targetMuscle": "Entire Posterior Chain, Erector Spinae & Glutes",
        "equipment": "Olympic Barbell & Bumper Plates",
        "sets": 3,
        "reps": "6-8",
        "weight": "115 kg",
        "restTime": 120,
        "completed": false,
        "completedSets": [
          false,
          false,
          false
        ],
        "imageUrl": "/images/workouts/back/deadlift.jpg",
        "instructions": "Bar over midfoot, feet hip-width. Hinge down and take double-overhand or mixed grip. Pull chest proud and lock lats.",
        "technique": "Push the floor away through midfoot, keeping bar glued to shins and thighs until hips lock out tall.",
        "breathing": "Deep diaphragmatic breath and brace at bottom; exhale through lockout.",
        "commonMistakes": [
          "Rounding lower back",
          "Squatting the bar instead of hinging",
          "Hyperextending spine at lockout"
        ]
      }
    ]
  },
  {
    "dayNumber": 6,
    "dayName": "Day 6 — LEGS",
    "focus": "Quad Teardrop Hypertrophy, Hamstring Sweep & Calf Density",
    "targetGroup": "Legs",
    "warmup": "5-10 min stationary bike, bodyweight air squats & hip 90/90 mobility.",
    "cooldown": "Standing quad stretch, seated hamstring stretch & calf wall stretch.",
    "exercises": [
      {
        "id": "e26",
        "name": "Barbell Squat",
        "targetMuscle": "Quadriceps, Glutes & Adductors",
        "equipment": "Squat Rack & Olympic Barbell",
        "sets": 4,
        "reps": "8-10",
        "weight": "95 kg",
        "restTime": 120,
        "completed": false,
        "completedSets": [
          false,
          false,
          false,
          false
        ],
        "imageUrl": "/images/workouts/legs/barbell-squat.jpg",
        "instructions": "Rest bar across upper traps (high bar). Feet shoulder-width apart, toes turned out 15 degrees. Brace core 360 degrees.",
        "technique": "Descend by breaking at hips and knees until hip crease is parallel or below knees. Drive up through midfoot.",
        "breathing": "Big breath into belly at top and hold; exhale as you pass sticking point on way up.",
        "commonMistakes": [
          "Knees caving inward (valgus collapse)",
          "Heels lifting off floor",
          "Butt wink/rounding lower back"
        ]
      },
      {
        "id": "e27",
        "name": "Leg Press",
        "targetMuscle": "Quadriceps & Gluteus Maximus",
        "equipment": "45° Plate-Loaded Leg Press Sled",
        "sets": 4,
        "reps": "10-12",
        "weight": "180 kg",
        "restTime": 90,
        "completed": false,
        "completedSets": [
          false,
          false,
          false,
          false
        ],
        "imageUrl": "/images/workouts/legs/leg-press.jpg",
        "instructions": "Sit firmly in seat with lower back and hips pressed against pad. Place feet shoulder-width on footplate.",
        "technique": "Release safety levers. Lower sled until knees reach 90 degrees without rounding tailbone. Press back up without knee lockout.",
        "breathing": "Inhale lowering sled; exhale driving footplate away.",
        "commonMistakes": [
          "Allowing pelvis to curl off seat",
          "Locking knees aggressively at top"
        ]
      },
      {
        "id": "e28",
        "name": "Leg Extension",
        "targetMuscle": "Quadriceps (Rectus Femoris Isolation)",
        "equipment": "Leg Extension Machine & Shin Roller",
        "sets": 3,
        "reps": "10-15",
        "weight": "50 kg",
        "restTime": 60,
        "completed": false,
        "completedSets": [
          false,
          false,
          false
        ],
        "imageUrl": "/images/workouts/legs/leg-extension.jpg",
        "instructions": "Align knee joint with machine pivot axis. Pad rests against lower shins just above ankles.",
        "technique": "Extend legs fully, squeeze quads hard at the top for 1 full second, then take 3 seconds to lower.",
        "breathing": "Exhale extending upward; inhale lowering slowly.",
        "commonMistakes": [
          "Using momentum to swing pad",
          "Allowing weight stack to slam between reps"
        ]
      },
      {
        "id": "e29",
        "name": "Leg Curl",
        "targetMuscle": "Hamstrings (Biceps Femoris)",
        "equipment": "Prone Hamstring Curl Bench",
        "sets": 3,
        "reps": "10-15",
        "weight": "45 kg",
        "restTime": 60,
        "completed": false,
        "completedSets": [
          false,
          false,
          false
        ],
        "imageUrl": "/images/workouts/legs/leg-curl.jpg",
        "instructions": "Lie face down with roller pad positioned just below calf muscles. Hold side handles.",
        "technique": "Curl heels up toward glutes while keeping hips pinned to pad. Squeeze hamstrings, then control return.",
        "breathing": "Exhale curling heels up; inhale lowering under control.",
        "commonMistakes": [
          "Hips lifting off bench to assist curl",
          "Incomplete range of motion"
        ]
      },
      {
        "id": "e30",
        "name": "Calf Raise",
        "targetMuscle": "Gastrocnemius & Soleus",
        "equipment": "Elevated Block & Machine / Dumbbells",
        "sets": 4,
        "reps": "12-20",
        "weight": "70 kg",
        "restTime": 45,
        "completed": false,
        "completedSets": [
          false,
          false,
          false,
          false
        ],
        "imageUrl": "/images/workouts/legs/calf-raise.jpg",
        "instructions": "Place balls of feet on edge of calf block, heels hanging free.",
        "technique": "Lower heels into a deep calf stretch for 1 second, then explode up onto toes and hold peak squeeze for 2 seconds.",
        "breathing": "Inhale dropping heels; exhale pressing high onto toes.",
        "commonMistakes": [
          "Bouncing quickly without pauses",
          "Bending knees and turning it into a squat"
        ]
      }
    ]
  },
  {
    "dayNumber": 7,
    "dayName": "Day 7 — REST AND RECOVERY",
    "focus": "CNS Restoration, Active Mobility, Hydration & Sleep Repair",
    "targetGroup": "Recovery",
    "warmup": "Light breathing exercises & diaphragmatic expansion.",
    "cooldown": "Full rest & 7-9 hours restorative deep sleep.",
    "exercises": [
      {
        "id": "e31",
        "name": "Walking",
        "targetMuscle": "Cardiovascular & Lymphatic Flow",
        "equipment": "Outdoor Path / Gentle Treadmill Pace",
        "sets": 1,
        "reps": "30 mins",
        "weight": "Bodyweight",
        "restTime": 0,
        "completed": false,
        "completedSets": [
          false
        ],
        "imageUrl": "/images/workouts/recovery/walking.jpg",
        "instructions": "Perform a gentle brisk walk at nasal breathing pace (60-70% max heart rate).",
        "technique": "Stimulates lymphatic drainage, clears metabolic waste, enhances muscle recovery without systemic fatigue.",
        "breathing": "Breathe rhythmically in and out through nose.",
        "commonMistakes": [
          "Walking too fast and turning it into high-intensity cardio"
        ]
      },
      {
        "id": "e32",
        "name": "Full Body Stretching",
        "targetMuscle": "Joint Mobility, Fascia & Hip Openers",
        "equipment": "Yoga Mat & Foam Roller",
        "sets": 1,
        "reps": "15-20 mins",
        "weight": "Bodyweight",
        "restTime": 0,
        "completed": false,
        "completedSets": [
          false
        ],
        "imageUrl": "/images/workouts/recovery/stretching.jpg",
        "instructions": "Guided mobility circuit covering thoracic spine rotation, world's greatest stretch, hip flexors, and hamstrings.",
        "technique": "Hold each stretch for 30-45 seconds without bouncing. Focus on relaxing tight connective tissue.",
        "breathing": "Deep diaphragmatic belly breathing.",
        "commonMistakes": [
          "Aggressively forcing into painful joint ranges"
        ]
      },
      {
        "id": "e33",
        "name": "Mobility Exercises",
        "targetMuscle": "Cellular Repair, Protein Synthesis & CNS",
        "equipment": "3-4L Water, High Protein & 7-9h Sleep",
        "sets": 1,
        "reps": "Full Day Protocol",
        "weight": "Recovery Target",
        "restTime": 0,
        "completed": false,
        "completedSets": [
          false
        ],
        "imageUrl": "/images/workouts/recovery/mobility.jpg",
        "instructions": "Drink 3-4 liters of water with electrolytes, hit 2.0g/kg protein goal, and prioritize 7-9 hours of uninterrupted sleep.",
        "technique": "Rest is when hypertrophy occurs. Keep room dark, cool, and stay off screens 45 mins before bedtime.",
        "breathing": "Slow 4-7-8 relaxing breathing before sleep.",
        "commonMistakes": [
          "Skipping hydration or skimping on protein on rest days"
        ]
      }
    ]
  }
]
};

const foodDatabase = [
  { id: "f1", name: "Boneless Skinless Chicken Breast", category: "Protein", servingSize: "100g", calories: 165, protein: 31.0, carbs: 0.0, fat: 3.6, fiber: 0.0 },
  { id: "f2", name: "Whole Large Eggs (2 Eggs)", category: "Protein", servingSize: "100g (approx 2 eggs)", calories: 143, protein: 12.6, carbs: 0.7, fat: 9.5, fiber: 0.0 },
  { id: "f3", name: "Egg Whites", category: "Protein", servingSize: "100ml", calories: 52, protein: 11.0, carbs: 0.7, fat: 0.2, fiber: 0.0 },
  { id: "f4", name: "Whey Protein Isolate (1 Scoop)", category: "Supplements", servingSize: "30g", calories: 120, protein: 26.0, carbs: 1.5, fat: 1.0, fiber: 0.0 },
  { id: "f5", name: "Rolled Oats", category: "Carbs", servingSize: "60g", calories: 233, protein: 8.0, carbs: 40.0, fat: 4.0, fiber: 6.0 },
  { id: "f6", name: "Brown Rice (Cooked)", category: "Carbs", servingSize: "150g", calories: 165, protein: 3.5, carbs: 35.0, fat: 1.4, fiber: 2.5 },
  { id: "f7", name: "Sweet Potato (Baked)", category: "Carbs", servingSize: "150g", calories: 135, protein: 3.0, carbs: 31.0, fat: 0.2, fiber: 4.5 },
  { id: "f8", name: "Atlantic Salmon Fillet", category: "Protein & Fats", servingSize: "120g", calories: 247, protein: 24.0, carbs: 0.0, fat: 16.0, fiber: 0.0 },
  { id: "f9", name: "Lean Ground Beef (90/10)", category: "Protein", servingSize: "120g", calories: 210, protein: 24.0, carbs: 0.0, fat: 12.0, fiber: 0.0 },
  { id: "f10", name: "Non-Fat Greek Yogurt", category: "Dairy & Protein", servingSize: "170g (3/4 cup)", calories: 100, protein: 17.0, carbs: 6.0, fat: 0.7, fiber: 0.0 },
  { id: "f11", name: "Cottage Cheese / Low-fat Paneer", category: "Dairy & Protein", servingSize: "100g", calories: 98, protein: 14.0, carbs: 3.4, fat: 4.0, fiber: 0.0 },
  { id: "f12", name: "Natural Peanut Butter", category: "Healthy Fats", servingSize: "32g (2 tbsp)", calories: 188, protein: 8.0, carbs: 6.0, fat: 16.0, fiber: 2.0 },
  { id: "f13", name: "Fresh Hass Avocado", category: "Healthy Fats", servingSize: "100g (1/2 avocado)", calories: 160, protein: 2.0, carbs: 8.5, fat: 14.7, fiber: 6.7 },
  { id: "f14", name: "Fresh Raw Almonds", category: "Healthy Fats", servingSize: "30g (handful)", calories: 173, protein: 6.0, carbs: 6.0, fat: 15.0, fiber: 3.5 },
  { id: "f15", name: "Steamed Fresh Broccoli", category: "Vegetables", servingSize: "100g", calories: 35, protein: 2.8, carbs: 7.0, fat: 0.4, fiber: 2.6 },
  { id: "f16", name: "Medium Ripe Banana", category: "Carbs & Fruit", servingSize: "118g (1 banana)", calories: 105, protein: 1.3, carbs: 27.0, fat: 0.3, fiber: 3.1 },
  { id: "f17", name: "Fresh Blueberries", category: "Fruit", servingSize: "100g", calories: 57, protein: 0.7, carbs: 14.5, fat: 0.3, fiber: 2.4 },
  { id: "f18", name: "Extra Virgin Olive Oil", category: "Healthy Fats", servingSize: "14ml (1 tbsp)", calories: 119, protein: 0.0, carbs: 0.0, fat: 13.5, fiber: 0.0 },
  { id: "f19", name: "Whole Grain Bread", category: "Carbs", servingSize: "2 slices (70g)", calories: 160, protein: 8.0, carbs: 28.0, fat: 2.0, fiber: 4.0 },
  { id: "f20", name: "Firm Tofu", category: "Plant Protein", servingSize: "120g", calories: 120, protein: 14.0, carbs: 3.0, fat: 6.0, fiber: 1.5 }
];

const supplementCatalog = [
  {
    id: "sup_1",
    name: "Whey Protein Isolate & Concentrate",
    brand: "Optimum Nutrition / MuscleBlaze Biozyme",
    category: "Protein",
    tagline: "Ultra-pure fast-absorbing protein delivering 25g protein and 5.5g BCAAs per scoop.",
    image: "/images/supplements/whey-protein-isolate.jpg",
    imageUrl: "/images/supplements/whey-protein-isolate.jpg",
    fallbackImage: "/images/supplements/whey-protein-isolate.jpg",
    shoppingLinks: [],
    rating: 4.9,
    reviewsCount: 14850,
    price: 54.99,
    originalPrice: 69.99,
    currency: "USD",
    inrPrice: "₹4,299",
    originalInrPrice: "₹5,499",
    discount: "22% OFF",
    certifications: ["Informed-Choice Tested", "Labdoor Certified", "GMP Quality"],
    flavorOptions: ["Double Rich Chocolate", "Vanilla Ice Cream", "Mocha Cappuccino"],
    purpose: "Supports rapid muscle protein synthesis (MPS), repairs micro-tears from heavy resistance training, and helps meet daily macronutrient goals cleanly.",
    commonUsage: "1 to 2 scoops (30g-60g) mixed with 250ml water, almond milk, or blended in oat smoothies.",
    timing: "Post-workout within 45 minutes, or between meals as a high-protein anabolic bridge.",
    considerations: "If lactose-sensitive, choose 100% Whey Isolate or Plant Pea-Rice blend for zero bloating.",
    safetyDisclaimer: "Supplements complement whole foods. Drink plenty of water and consult your physician if you have kidney conditions.",
    buyLinks: [
      {
        store: "Amazon",
        badge: "Fast Prime Delivery",
        price: "$54.99",
        inrPrice: "₹4,299",
        url: "https://www.amazon.in/s?k=optimum+nutrition+whey+protein+gold+standard",
        color: "#f59e0b"
      },
      {
        store: "Cultstore",
        badge: "Cult.fit Official",
        price: "$51.99",
        inrPrice: "₹3,999",
        url: "https://www.cult.fit/store/nutrition/proteins",
        color: "#f97316"
      },
      {
        store: "MyProtein",
        badge: "Direct Factory",
        price: "$49.99",
        inrPrice: "₹3,899",
        url: "https://www.myprotein.co.in/nutrition/protein.list",
        color: "#0284c7"
      },
      {
        store: "iHerb",
        badge: "Global Verified",
        price: "$56.00",
        inrPrice: "₹4,350",
        url: "https://www.iherb.com/c/whey-protein",
        color: "#16a34a"
      }
    ]
  },
  {
    id: "sup_2",
    name: "Micronized Creatine Monohydrate (Creapure)",
    brand: "Creapure / MuscleBlaze / Thorne",
    category: "Strength",
    tagline: "Gold standard 99.99% pure micronized creatine for explosive power and muscle volume.",
    image: "/images/supplements/creapure-creatine-monohydrate.jpg",
    imageUrl: "/images/supplements/creapure-creatine-monohydrate.jpg",
    fallbackImage: "/images/supplements/creapure-creatine-monohydrate.jpg",
    shoppingLinks: [],
    rating: 4.9,
    reviewsCount: 22400,
    price: 24.99,
    originalPrice: 32.99,
    currency: "USD",
    inrPrice: "₹1,299",
    originalInrPrice: "₹1,799",
    discount: "28% OFF",
    certifications: ["Creapure Germany", "NSF Certified for Sport", "Zero Sugar"],
    flavorOptions: ["Unflavored", "Fruit Punch", "Tangy Orange"],
    purpose: "Increases phosphocreatine cellular reserves to rapidly re-synthesize ATP during heavy lifting, boosting max strength, power output, and intracellular cell volumization.",
    commonUsage: "3 to 5 grams daily continuously. No mandatory loading phase needed.",
    timing: "Daily with 300ml water, fruit juice, or your post-workout protein shake.",
    considerations: "Draws intracellular water into muscle cells, boosting muscle fullness. Maintain hydration at 3.5L+ water daily.",
    safetyDisclaimer: "One of the most scientifically studied sports supplements in history. Safe for long-term daily use.",
    buyLinks: [
      {
        store: "Amazon",
        badge: "Best Seller",
        price: "$24.99",
        inrPrice: "₹1,299",
        url: "https://www.amazon.in/s?k=creatine+monohydrate+creapure",
        color: "#f59e0b"
      },
      {
        store: "Cultstore",
        badge: "Cult.fit Verified",
        price: "$22.99",
        inrPrice: "₹1,199",
        url: "https://www.cult.fit/store/nutrition/creatine",
        color: "#f97316"
      },
      {
        store: "Nutrabay",
        badge: "Authenticity Guaranteed",
        price: "$23.50",
        inrPrice: "₹1,249",
        url: "https://nutrabay.com/product-category/creatine",
        color: "#8b5cf6"
      }
    ]
  },
  {
    id: "sup_3",
    name: "C4 Explosive Pre-Workout & Beta-Alanine",
    brand: "Cellucor / Gorilla Mind / Fast&Up",
    category: "Endurance",
    tagline: "High-intensity energy matrix with 200mg Caffeine, Beta-Alanine, and Nitric Oxide pump boosters.",
    image: "/images/supplements/c4-explosive-preworkout.jpg",
    imageUrl: "/images/supplements/c4-explosive-preworkout.jpg",
    fallbackImage: "/images/supplements/c4-explosive-preworkout.jpg",
    shoppingLinks: [],
    rating: 4.8,
    reviewsCount: 9600,
    price: 34.99,
    originalPrice: 44.99,
    currency: "USD",
    inrPrice: "₹2,499",
    originalInrPrice: "₹3,299",
    discount: "24% OFF",
    certifications: ["Informed Choice", "cGMP Facility", "Zero Crash Formula"],
    flavorOptions: ["Icy Blue Razz", "Fruit Punch", "Watermelon Rush"],
    purpose: "Heightens mental focus, surges nitric oxide vasodilation for intense muscle pumps, and buffers lactic acid burn during high-rep sets.",
    commonUsage: "1 level scoop in 200-250ml chilled water 20 to 30 minutes prior to training.",
    timing: "20-30 minutes before workout. Avoid within 5 hours of bedtime.",
    considerations: "Beta-Alanine may cause a harmless, transient tingling sensation (paresthesia). Start with half a scoop to assess tolerance.",
    safetyDisclaimer: "Contains high caffeine. Not suitable for individuals sensitive to stimulants or with hypertension.",
    buyLinks: [
      {
        store: "Amazon",
        badge: "Top Rated",
        price: "$34.99",
        inrPrice: "₹2,499",
        url: "https://www.amazon.in/s?k=cellucor+c4+pre+workout",
        color: "#f59e0b"
      },
      {
        store: "Cultstore",
        badge: "Cult Certified",
        price: "$32.99",
        inrPrice: "₹2,349",
        url: "https://www.cult.fit/store/nutrition/pre-workout",
        color: "#f97316"
      },
      {
        store: "iHerb",
        badge: "Special Deal",
        price: "$33.99",
        inrPrice: "₹2,420",
        url: "https://www.iherb.com/c/pre-workout-formulas",
        color: "#16a34a"
      }
    ]
  },
  {
    id: "sup_4",
    name: "BCAAs 2:1:1 + Electrolytes Intra-Workout",
    brand: "Scivation XTEND / Fast&Up BCAA",
    category: "Endurance",
    tagline: "7g BCAAs with L-Glutamine and essential electrolyte matrix for sustained intra-set stamina.",
    image: "/images/supplements/xtend-bcaas-electrolytes.jpg",
    imageUrl: "/images/supplements/xtend-bcaas-electrolytes.jpg",
    fallbackImage: "/images/supplements/xtend-bcaas-electrolytes.jpg",
    shoppingLinks: [],
    rating: 4.7,
    reviewsCount: 8150,
    price: 28.99,
    originalPrice: 38.99,
    currency: "USD",
    inrPrice: "₹1,999",
    originalInrPrice: "₹2,699",
    discount: "26% OFF",
    certifications: ["NSF Certified", "Sugar Free", "Zero Calories"],
    flavorOptions: ["Mango Madness", "Blue Raspberry Ice", "Watermelon Explosion"],
    purpose: "Suppresses muscle catabolism during demanding training sessions, curbs central nervous system fatigue, and accelerates intra-workout recovery.",
    commonUsage: "1 scoop dissolved in 500-700ml cold water sipped continuously throughout your session.",
    timing: "Sipped during training or before fasted morning cardio.",
    considerations: "Delicious hydration booster. If daily protein target is already high, primary value is hydration and flavor.",
    safetyDisclaimer: "Dietary supplement for athletes. Keep container sealed in a dry environment.",
    buyLinks: [
      {
        store: "Amazon",
        badge: "Prime Deal",
        price: "$28.99",
        inrPrice: "₹1,999",
        url: "https://www.amazon.in/s?k=xtend+bcaa+intra+workout",
        color: "#f59e0b"
      },
      {
        store: "Cultstore",
        badge: "Cult Store Special",
        price: "$26.99",
        inrPrice: "₹1,849",
        url: "https://www.cult.fit/store/nutrition/bcaa",
        color: "#f97316"
      },
      {
        store: "MyProtein",
        badge: "Direct Factory",
        price: "$27.50",
        inrPrice: "₹1,899",
        url: "https://www.myprotein.co.in/sports-nutrition/bcaa.list",
        color: "#0284c7"
      }
    ]
  },
  {
    id: "sup_5",
    name: "Triple Strength Omega-3 Fish Oil (EPA & DHA)",
    brand: "Nordic Naturals / MuscleBlaze / TrueBasics",
    category: "Joint",
    tagline: "High-concentration molecularly distilled fish oil with 1,000mg active EPA & DHA per softgel.",
    image: "/images/supplements/triple-strength-omega3.jpg",
    imageUrl: "/images/supplements/triple-strength-omega3.jpg",
    fallbackImage: "/images/supplements/triple-strength-omega3.jpg",
    shoppingLinks: [],
    rating: 4.9,
    reviewsCount: 16300,
    price: 29.99,
    originalPrice: 39.99,
    currency: "USD",
    inrPrice: "₹1,199",
    originalInrPrice: "₹1,699",
    discount: "29% OFF",
    certifications: ["IFOS 5-Star Tested", "Heavy Metal Free", "Burp-Less Enteric Coating"],
    flavorOptions: ["Lemon Fresh Softgels", "Natural Unflavored"],
    purpose: "Lubricates synovial joints, mitigates delayed onset muscle soreness (DOMS), supports heart cardiovascular metrics, and enhances arterial elasticity.",
    commonUsage: "1 to 2 softgels daily with a meal containing dietary fats for maximum absorption.",
    timing: "With breakfast or dinner.",
    considerations: "Enteric coating prevents any fishy aftertaste or burps.",
    safetyDisclaimer: "Consult your doctor if taking anticoagulant blood-thinning medications.",
    buyLinks: [
      {
        store: "Amazon",
        badge: "Choice Award",
        price: "$29.99",
        inrPrice: "₹1,199",
        url: "https://www.amazon.in/s?k=triple+strength+omega+3+fish+oil",
        color: "#f59e0b"
      },
      {
        store: "Cultstore",
        badge: "Cult Verified",
        price: "$27.99",
        inrPrice: "₹1,099",
        url: "https://www.cult.fit/store/nutrition/omega-3",
        color: "#f97316"
      },
      {
        store: "iHerb",
        badge: "IFOS Rated",
        price: "$31.50",
        inrPrice: "₹1,250",
        url: "https://www.iherb.com/c/omega-3-fish-oil",
        color: "#16a34a"
      }
    ]
  },
  {
    id: "sup_6",
    name: "Fast&Up Reload Effervescent Electrolytes",
    brand: "Fast&Up / Liquid I.V. / LMNT",
    category: "Hydration",
    tagline: "Rapid cellular rehydration tabs packed with Sodium, Potassium, Magnesium, and Vitamin C.",
    image: "/images/supplements/fastandup-reload-electrolytes.jpg",
    imageUrl: "/images/supplements/fastandup-reload-electrolytes.jpg",
    fallbackImage: "/images/supplements/fastandup-reload-electrolytes.jpg",
    shoppingLinks: [],
    rating: 4.8,
    reviewsCount: 11200,
    price: 16.99,
    originalPrice: 22.99,
    currency: "USD",
    inrPrice: "₹699",
    originalInrPrice: "₹950",
    discount: "26% OFF",
    certifications: ["WADA Compliant", "Informed Choice", "Zero Added Sugar"],
    flavorOptions: ["Citrus Blast", "Berry Punch", "Cola", "Orange Zest"],
    purpose: "Eliminates muscular cramps, restores intracellular electrolyte balance lost through heavy perspiration, and sustains blood plasma volume.",
    commonUsage: "Drop 1 effervescent tablet into 500ml water, let dissolve for 60 seconds, and drink.",
    timing: "During or directly following intense workout and cardio sessions.",
    considerations: "Ideal for high-heat training sessions and endurance sports.",
    safetyDisclaimer: "Store in a cool dry tube. Do not exceed 3 tablets in 24 hours.",
    buyLinks: [
      {
        store: "Amazon",
        badge: "Lightning Fast",
        price: "$16.99",
        inrPrice: "₹699",
        url: "https://www.amazon.in/s?k=fast+and+up+reload+electrolytes",
        color: "#f59e0b"
      },
      {
        store: "Cultstore",
        badge: "Official Partner",
        price: "$14.99",
        inrPrice: "₹599",
        url: "https://www.cult.fit/store/nutrition/hydration",
        color: "#f97316"
      },
      {
        store: "Flipkart",
        badge: "Super Saver",
        price: "$15.50",
        inrPrice: "₹649",
        url: "https://www.flipkart.com/search?q=fast+and+up+reload",
        color: "#2563eb"
      }
    ]
  },
  {
    id: "sup_7",
    name: "MuscleTech Platinum Multi-Vitamin & Minerals",
    brand: "MuscleTech / Thorne / GNC",
    category: "Micro",
    tagline: "High-potency 20+ micronutrient matrix fortified with 865mg Amino Support & Herbal extracts.",
    image: "/images/supplements/muscletech-platinum-multivitamin.jpg",
    imageUrl: "/images/supplements/muscletech-platinum-multivitamin.jpg",
    fallbackImage: "/images/supplements/muscletech-platinum-multivitamin.jpg",
    shoppingLinks: [],
    rating: 4.8,
    reviewsCount: 7800,
    price: 19.99,
    originalPrice: 27.99,
    currency: "USD",
    inrPrice: "₹1,099",
    originalInrPrice: "₹1,499",
    discount: "27% OFF",
    certifications: ["USP Verified Grade", "GMP Manufacturing", "Gluten Free"],
    flavorOptions: ["Coated Easy-Swallow Caplets"],
    purpose: "Fills dietary micro-gaps, optimizes metabolic enzyme synthesis, boosts immune resistance, and supports thyroid hormone conversion.",
    commonUsage: "1 serving (2 caplets) once daily with your morning breakfast.",
    timing: "With the first solid meal of the day.",
    considerations: "Take with food to prevent zinc-induced mild nausea.",
    safetyDisclaimer: "Do not exceed stated daily dose. Keep out of reach of children.",
    buyLinks: [
      {
        store: "Amazon",
        badge: "Best Value",
        price: "$19.99",
        inrPrice: "₹1,099",
        url: "https://www.amazon.in/s?k=muscletech+platinum+multivitamin",
        color: "#f59e0b"
      },
      {
        store: "Cultstore",
        badge: "Cult Approved",
        price: "$18.49",
        inrPrice: "₹999",
        url: "https://www.cult.fit/store/nutrition/vitamins",
        color: "#f97316"
      },
      {
        store: "iHerb",
        badge: "Global Verified",
        price: "$20.50",
        inrPrice: "₹1,150",
        url: "https://www.iherb.com/c/multivitamins",
        color: "#16a34a"
      }
    ]
  },
  {
    id: "sup_8",
    name: "KSM-66 Organic Ashwagandha (5% Withanolides)",
    brand: "Himalaya / NutraBio / Organic India",
    category: "Joint",
    tagline: "Full-spectrum root extract clinically proven to lower cortisol and optimize natural vitality.",
    image: "/images/supplements/ksm66-organic-ashwagandha.jpg",
    imageUrl: "/images/supplements/ksm66-organic-ashwagandha.jpg",
    fallbackImage: "/images/supplements/ksm66-organic-ashwagandha.jpg",
    shoppingLinks: [],
    rating: 4.9,
    reviewsCount: 13500,
    price: 21.99,
    originalPrice: 29.99,
    currency: "USD",
    inrPrice: "₹899",
    originalInrPrice: "₹1,299",
    discount: "30% OFF",
    certifications: ["KSM-66 Gold Certified", "100% Organic", "Non-GMO"],
    flavorOptions: ["Veg Capsules (600mg)"],
    purpose: "Reduces circulating serum cortisol levels by up to 27%, promotes deep Stage 4 REM sleep, and increases natural free testosterone in strength athletes.",
    commonUsage: "1 capsule (600mg) with warm milk or dinner.",
    timing: "30-45 minutes before sleep.",
    considerations: "Take consistently for 4-6 weeks for full adaptogenic hormone modulation.",
    safetyDisclaimer: "Consult a healthcare specialist if pregnant or on thyroid hormone medications.",
    buyLinks: [
      {
        store: "Amazon",
        badge: "Top Organic Pick",
        price: "$21.99",
        inrPrice: "₹899",
        url: "https://www.amazon.in/s?k=ksm+66+ashwagandha+organic",
        color: "#f59e0b"
      },
      {
        store: "Cultstore",
        badge: "Cult Wellness",
        price: "$19.99",
        inrPrice: "₹799",
        url: "https://www.cult.fit/store/nutrition/ayurveda",
        color: "#f97316"
      },
      {
        store: "Flipkart",
        badge: "Fast Delivery",
        price: "$20.50",
        inrPrice: "₹849",
        url: "https://www.flipkart.com/search?q=ksm+66+ashwagandha",
        color: "#2563eb"
      }
    ]
  },
  {
    id: "sup_9",
    name: "ZMA Night Recovery (Zinc, Magnesium & B6)",
    brand: "Universal Nutrition / NOW Sports / MuscleBlaze",
    category: "Micro",
    tagline: "Bioavailable Zinc L-Monomethionine & Magnesium Aspartate for muscle relaxation and restorative sleep.",
    image: "/images/supplements/zma-night-recovery.jpg",
    imageUrl: "/images/supplements/zma-night-recovery.jpg",
    fallbackImage: "/images/supplements/zma-night-recovery.jpg",
    shoppingLinks: [],
    rating: 4.8,
    reviewsCount: 6400,
    price: 23.99,
    originalPrice: 31.99,
    currency: "USD",
    inrPrice: "₹999",
    originalInrPrice: "₹1,399",
    discount: "28% OFF",
    certifications: ["SNAC System ZMA", "Lab Tested", "No Dairy/Soy"],
    flavorOptions: ["Standard Capsules"],
    purpose: "Calms central nervous system overstimulation, relaxes tense muscles, promotes deeper sleep quality, and prevents zinc depletion caused by hard gym sessions.",
    commonUsage: "3 capsules for men (2 for women) on an empty stomach 30-60 minutes before bedtime.",
    timing: "Before bedtime. Avoid taking with calcium/dairy products as calcium blocks zinc absorption.",
    considerations: "Take away from dairy for optimal absorption.",
    safetyDisclaimer: "Do not exceed recommended dose.",
    buyLinks: [
      {
        store: "Amazon",
        badge: "Sleep & Recovery Best",
        price: "$23.99",
        inrPrice: "₹999",
        url: "https://www.amazon.in/s?k=zma+zinc+magnesium+recovery",
        color: "#f59e0b"
      },
      {
        store: "iHerb",
        badge: "Official SNAC",
        price: "$22.99",
        inrPrice: "₹949",
        url: "https://www.iherb.com/c/zma",
        color: "#16a34a"
      },
      {
        store: "Nutrabay",
        badge: "Verified Seller",
        price: "$23.50",
        inrPrice: "₹980",
        url: "https://nutrabay.com/product-category/zma",
        color: "#8b5cf6"
      }
    ]
  },
  {
    id: "sup_10",
    name: "Pintola All-Natural Peanut Butter (Crunchy / 100% Roasted Peanuts)",
    brand: "Pintola",
    category: "Healthy Fats & Nut Butters",
    tagline: "100% roasted bold-grade runner peanuts with 30g pure plant protein and zero added sugar or hydrogenated oils.",
    image: "/images/supplements/pintola-all-natural-peanut-butter.jpg",
    imageUrl: "/images/supplements/pintola-all-natural-peanut-butter.jpg",
    fallbackImage: "/images/supplements/pintola-all-natural-peanut-butter.jpg",
    shoppingLinks: [],
    rating: 4.9,
    reviewsCount: 28400,
    price: 6.49,
    originalPrice: 8.99,
    currency: "USD",
    inrPrice: "₹449",
    originalInrPrice: "₹599",
    discount: "25% OFF",
    certifications: [
      "100% Pure Peanuts",
      "Zero Added Sugar",
      "Non-GMO Verified",
      "Gluten Free & Vegan"
    ],
    flavorOptions: [
      "Crunchy Roasted",
      "Smooth & Creamy",
      "Extra Dark Roasted"
    ],
    purpose: "Provides slow-digesting healthy monounsaturated fatty acids, dietary fiber, and plant protein to fuel prolonged workouts, support joint integrity, and sustain caloric surplus during clean bulking.",
    commonUsage: "32g (2 level tablespoons) spread onto wholegrain toast, stirred into warm morning oatmeal, or blended into post-workout banana protein shakes.",
    timing: "Morning breakfast, pre-workout energy fuel (1 hour before), or before bedtime for overnight amino release.",
    considerations: "Natural oil separation is normal for 100% natural nut butters with no emulsifiers. Stir thoroughly before use.",
    safetyDisclaimer: "Contains peanuts. Not suitable for individuals with tree nut or peanut allergies.",
    buyLinks: [
      {
        store: "Amazon",
        badge: "Amazon's Choice",
        price: "$6.49",
        inrPrice: "₹449",
        url: "https://www.amazon.in/s?k=pintola+all+natural+peanut+butter+crunchy",
        color: "#f59e0b"
      },
      {
        store: "Cultstore",
        badge: "Official Store",
        price: "$5.99",
        inrPrice: "₹419",
        url: "https://www.cult.fit/store/nutrition/peanut-butter",
        color: "#f97316"
      },
      {
        store: "Flipkart",
        badge: "Super Deal",
        price: "$6.20",
        inrPrice: "₹429",
        url: "https://www.flipkart.com/search?q=pintola+peanut+butter",
        color: "#2563eb"
      }
    ]
  },
  {
    id: "sup_11",
    name: "MyFitness High Protein Dark Chocolate Peanut Butter",
    brand: "MyFitness",
    category: "Healthy Fats & Nut Butters",
    tagline: "India's highest rated athlete chocolate peanut butter infused with Belgian dark cocoa and whey protein isolate.",
    image: "/images/supplements/myfitness-chocolate-peanut-butter.jpg",
    imageUrl: "/images/supplements/myfitness-chocolate-peanut-butter.jpg",
    fallbackImage: "/images/supplements/myfitness-chocolate-peanut-butter.jpg",
    shoppingLinks: [],
    rating: 4.9,
    reviewsCount: 34500,
    price: 8.99,
    originalPrice: 11.99,
    currency: "USD",
    inrPrice: "₹599",
    originalInrPrice: "₹799",
    discount: "25% OFF",
    certifications: [
      "US FDA Registered",
      "Whey Isolate Infused",
      "Zero Cholesterol & Trans Fat",
      "100% Vegetarian"
    ],
    flavorOptions: [
      "Crispy Dark Chocolate",
      "Smooth Dark Chocolate",
      "Original American"
    ],
    purpose: "Delivers 26g muscle-building protein per 100g with luxurious Belgian dark chocolate taste, eliminating sweet cravings while maintaining strict bodybuilding macronutrient ratios.",
    commonUsage: "32g (2 tablespoons) with high-fiber sliced apples, rice cakes, protein crepes, or directly by the spoon.",
    timing: "Ideal healthy snack between meals or 45 minutes prior to heavy leg/back training sessions.",
    considerations: "Crispy version contains brown rice crisps for an addictive crunch.",
    safetyDisclaimer: "Contains dairy (whey isolate) and roasted peanuts. Keep in a cool, dry place.",
    buyLinks: [
      {
        store: "Amazon",
        badge: "Top Seller",
        price: "$8.99",
        inrPrice: "₹599",
        url: "https://www.amazon.in/s?k=myfitness+chocolate+peanut+butter+crunchy",
        color: "#f59e0b"
      },
      {
        store: "Cultstore",
        badge: "Cult Verified",
        price: "$8.49",
        inrPrice: "₹569",
        url: "https://www.cult.fit/store/nutrition/peanut-butter",
        color: "#f97316"
      },
      {
        store: "Flipkart",
        badge: "Fast Delivery",
        price: "$8.75",
        inrPrice: "₹580",
        url: "https://www.flipkart.com/search?q=myfitness+chocolate+peanut+butter",
        color: "#2563eb"
      }
    ]
  },
  {
    id: "sup_12",
    name: "MuscleBlaze High Protein Dark Chocolate Oats (with Probiotics)",
    brand: "MuscleBlaze",
    category: "Breakfast & Super Grains",
    tagline: "22g high-grade protein per serving with rolled oats, premium whey isolate, real dark cocoa, and gut-healthy probiotics.",
    image: "/images/supplements/muscleblaze-high-protein-oats.jpg",
    imageUrl: "/images/supplements/muscleblaze-high-protein-oats.jpg",
    fallbackImage: "/images/supplements/muscleblaze-high-protein-oats.jpg",
    shoppingLinks: [],
    rating: 4.8,
    reviewsCount: 18900,
    price: 9.99,
    originalPrice: 13.99,
    currency: "USD",
    inrPrice: "₹699",
    originalInrPrice: "₹999",
    discount: "30% OFF",
    certifications: [
      "Labdoor USA Tested",
      "Added Probiotics",
      "High Dietary Fiber (10g)",
      "Zero Added Sugar"
    ],
    flavorOptions: [
      "Dark Chocolate",
      "Fruit & Nut Medley",
      "Classic Masala Kick"
    ],
    purpose: "Supercharges morning energy, provides sustained glycogen replenishment with slow-burning complex beta-glucan carbs, and accelerates post-sleep muscle recovery.",
    commonUsage: "Cook 50g-75g in 200ml warm skim milk or water for 3 minutes on low heat, or prepare as overnight oats.",
    timing: "Breakfast within 1 hour of waking, or 90 minutes pre-workout for continuous training stamina.",
    considerations: "Fortified with LactoSpore probiotics to maximize protein absorption and prevent digestive distress.",
    safetyDisclaimer: "Packed in a facility handling milk, nuts, and cereals.",
    buyLinks: [
      {
        store: "Amazon",
        badge: "Top Breakfast Pick",
        price: "$9.99",
        inrPrice: "₹699",
        url: "https://www.amazon.in/s?k=muscleblaze+high+protein+dark+chocolate+oats",
        color: "#f59e0b"
      },
      {
        store: "Cultstore",
        badge: "Cult Nutrition",
        price: "$9.49",
        inrPrice: "₹649",
        url: "https://www.cult.fit/store/nutrition/oats",
        color: "#f97316"
      },
      {
        store: "Nutrabay",
        badge: "Direct Factory",
        price: "$9.80",
        inrPrice: "₹675",
        url: "https://nutrabay.com/product-category/oats",
        color: "#8b5cf6"
      }
    ]
  },
  {
    id: "sup_13",
    name: "Quaker 100% Wholegrain Rolled Oats",
    brand: "Quaker",
    category: "Breakfast & Super Grains",
    tagline: "World's iconic 100% whole grain oats rich in beta-glucan soluble fiber to lower cholesterol and sustain stamina.",
    image: "/images/supplements/quaker-rolled-oats.jpg",
    imageUrl: "/images/supplements/quaker-rolled-oats.jpg",
    fallbackImage: "/images/supplements/quaker-rolled-oats.jpg",
    shoppingLinks: [],
    rating: 4.8,
    reviewsCount: 42000,
    price: 3.99,
    originalPrice: 4.99,
    currency: "USD",
    inrPrice: "₹249",
    originalInrPrice: "₹320",
    discount: "22% OFF",
    certifications: [
      "100% Whole Grain",
      "Heart Health Mark",
      "Zero Sodium & Sugar",
      "Naturally Preservative Free"
    ],
    flavorOptions: [
      "Traditional Rolled Oats",
      "Instant Cook (Quick)",
      "Homestyle Masala"
    ],
    purpose: "Serves as the ultimate clean carbohydrate backbone for bodybuilders and fitness enthusiasts, stabilizing blood glucose spikes and providing continuous steady-state insulin response.",
    commonUsage: "Boil 60g in 250ml water/milk for 3 minutes. Top with whey protein, chia seeds, sliced berries, and peanut butter.",
    timing: "Ideal morning foundation or 2 hours prior to endurance/weight training.",
    considerations: "Naturally low glycemic index (GI ~55).",
    safetyDisclaimer: "Store in an airtight container away from moisture.",
    buyLinks: [
      {
        store: "Amazon",
        badge: "Pantry Best Seller",
        price: "$3.99",
        inrPrice: "₹249",
        url: "https://www.amazon.in/s?k=quaker+rolled+oats+1kg",
        color: "#f59e0b"
      },
      {
        store: "Blinkit",
        badge: "10-Min Delivery",
        price: "$3.80",
        inrPrice: "₹239",
        url: "https://blinkit.com/s/?q=quaker+oats",
        color: "#eab308"
      },
      {
        store: "Flipkart",
        badge: "Super Value",
        price: "$3.95",
        inrPrice: "₹245",
        url: "https://www.flipkart.com/search?q=quaker+oats+1kg",
        color: "#2563eb"
      }
    ]
  },
  {
    id: "sup_14",
    name: "MuscleBlaze High Protein Crunchy Dark Chocolate Muesli",
    brand: "MuscleBlaze",
    category: "Breakfast & Super Grains",
    tagline: "Crunchy multigrain muesli loaded with 25g protein, 22% almonds and pumpkin seeds, and rich dark chocolate curls.",
    image: "/images/supplements/muscleblaze-protein-muesli.jpg",
    imageUrl: "/images/supplements/muscleblaze-protein-muesli.jpg",
    fallbackImage: "/images/supplements/muscleblaze-protein-muesli.jpg",
    shoppingLinks: [],
    rating: 4.9,
    reviewsCount: 21500,
    price: 10.49,
    originalPrice: 14.99,
    currency: "USD",
    inrPrice: "₹749",
    originalInrPrice: "₹1,049",
    discount: "28% OFF",
    certifications: [
      "25g Protein Per 100g",
      "22% Premium Nuts & Seeds",
      "Zero Added Trans Fat",
      "Labdoor USA Certified"
    ],
    flavorOptions: [
      "Dark Chocolate & Cranberry",
      "Almond & Raisin Delight",
      "High Protein Berry Blast"
    ],
    purpose: "Delivers an instant high-protein, high-crunch breakfast or snack without cooking. Combines fast-acting whey crisps with slow-digesting oats, seeds, and healthy monounsaturated almond fats.",
    commonUsage: "Pour 50g-60g into a bowl with chilled milk, Greek yogurt, or enjoy straight from the bag as high-protein trail mix.",
    timing: "Quick breakfast on rush mornings, intra-day office protein boost, or post-workout crunch.",
    considerations: "Contains natural cocoa and dried fruit sugars. Zero synthetic sweeteners.",
    safetyDisclaimer: "Contains nuts, soy, and gluten.",
    buyLinks: [
      {
        store: "Amazon",
        badge: "Choice Award",
        price: "$10.49",
        inrPrice: "₹749",
        url: "https://www.amazon.in/s?k=muscleblaze+high+protein+muesli+dark+chocolate",
        color: "#f59e0b"
      },
      {
        store: "Cultstore",
        badge: "Cult Verified",
        price: "$9.99",
        inrPrice: "₹699",
        url: "https://www.cult.fit/store/nutrition/muesli",
        color: "#f97316"
      },
      {
        store: "Nutrabay",
        badge: "Authenticity Guard",
        price: "$10.20",
        inrPrice: "₹720",
        url: "https://nutrabay.com/product-category/muesli",
        color: "#8b5cf6"
      }
    ]
  },
  {
    id: "sup_15",
    name: "Dymatize ISO 100 Hydrolyzed 100% Whey Isolate",
    brand: "Dymatize",
    category: "Protein",
    tagline: "World-renowned award-winning hydrolyzed whey isolate for lightning fast absorption and zero gastrointestinal bloat.",
    image: "/images/supplements/dymatize-iso100-whey.jpg",
    imageUrl: "/images/supplements/dymatize-iso100-whey.jpg",
    fallbackImage: "/images/supplements/dymatize-iso100-whey.jpg",
    shoppingLinks: [],
    rating: 4.9,
    reviewsCount: 26800,
    price: 89.99,
    originalPrice: 109.99,
    currency: "USD",
    inrPrice: "₹7,499",
    originalInrPrice: "₹8,999",
    discount: "17% OFF",
    certifications: [
      "Informed Choice Tested",
      "Hydrolyzed Microfiltration",
      "Gluten Free (<1g Sugar/Fat)",
      "Banned Substance Tested"
    ],
    flavorOptions: [
      "Gourmet Chocolate",
      "Fudge Brownie",
      "Cookies & Cream",
      "Birthday Cake"
    ],
    purpose: "Hydrolyzed whey peptides bypass standard enzymatic breakdown, entering systemic circulation within 20 minutes to trigger maximal mTOR anabolic signaling post-workout.",
    commonUsage: "1 scoop (32g) dissolved effortlessly in 200ml cold water.",
    timing: "Directly post-workout or first thing upon waking during strict cutting/contest preparation phases.",
    considerations: "Virtually zero lactose. Perfect for athletes experiencing digestive sensitivity to regular whey concentrates.",
    safetyDisclaimer: "Dietary supplement for high-performance athletes.",
    buyLinks: [
      {
        store: "Amazon",
        badge: "Global Gold Pick",
        price: "$89.99",
        inrPrice: "₹7,499",
        url: "https://www.amazon.in/s?k=dymatize+iso+100+hydrolyzed+whey",
        color: "#f59e0b"
      },
      {
        store: "Cultstore",
        badge: "Cult Verified",
        price: "$86.99",
        inrPrice: "₹7,199",
        url: "https://www.cult.fit/store/nutrition/proteins",
        color: "#f97316"
      },
      {
        store: "iHerb",
        badge: "Official USA Import",
        price: "$88.50",
        inrPrice: "₹7,350",
        url: "https://www.iherb.com/c/dymatize",
        color: "#16a34a"
      }
    ]
  },
  {
    id: "sup_16",
    name: "MyProtein Impact Whey Protein & Flavdrops",
    brand: "MyProtein",
    category: "Protein",
    tagline: "Europe's #1 selling premium whey protein with 21g protein and 4.5g BCAAs sourced from British dairy cows.",
    image: "/images/supplements/whey-protein-isolate.jpg",
    imageUrl: "/images/supplements/whey-protein-isolate.jpg",
    fallbackImage: "/images/supplements/whey-protein-isolate.jpg",
    shoppingLinks: [],
    rating: 4.8,
    reviewsCount: 31200,
    price: 49.99,
    originalPrice: 64.99,
    currency: "USD",
    inrPrice: "₹3,499",
    originalInrPrice: "₹4,499",
    discount: "22% OFF",
    certifications: [
      "Labdoor Grade A Tested",
      "Informed Sport Certified",
      "Grass-Fed British Dairy",
      "Halal & Vegetarian"
    ],
    flavorOptions: [
      "Chocolate Smooth",
      "Salted Caramel",
      "Matcha Green Tea",
      "Natural Vanilla"
    ],
    purpose: "High biological value (BV) protein providing complete amino acid profile to repair torn microfibrils, increase lean dry muscle mass, and prevent muscular breakdown.",
    commonUsage: "1 large scoop (25g) in 250ml water or skim milk 30-60 minutes post-workout.",
    timing: "Post-workout or blended into oats smoothies.",
    considerations: "Mixes instantly with no clumping even without a shaker ball.",
    safetyDisclaimer: "Contains milk and soy lecithin (for effortless solubility).",
    buyLinks: [
      {
        store: "MyProtein",
        badge: "Direct Factory Deals",
        price: "$49.99",
        inrPrice: "₹3,499",
        url: "https://www.myprotein.co.in/nutrition/protein.list",
        color: "#0284c7"
      },
      {
        store: "Amazon",
        badge: "Prime Superfast",
        price: "$51.99",
        inrPrice: "₹3,649",
        url: "https://www.amazon.in/s?k=myprotein+impact+whey",
        color: "#f59e0b"
      },
      {
        store: "Cultstore",
        badge: "Cult Official",
        price: "$50.50",
        inrPrice: "₹3,550",
        url: "https://www.cult.fit/store/nutrition/proteins",
        color: "#f97316"
      }
    ]
  },
  // =========================================================================
  // BM — BIGMUSCLES NUTRITION (Official Store & Verified Pricing)
  // =========================================================================
  {
    id: "bm_whey",
    name: "BigMuscles Premium Gold Whey Protein",
    brand: "BigMuscles Nutrition (BM)",
    brandCode: "BM",
    category: "Protein",
    weight: "1 kg (2.2 lbs)",
    tagline: "Informed-Choice certified whey protein delivering 25g protein & 5.5g BCAAs per serving.",
    image: "/images/supplements/bm-premium-gold-whey.jpg",
    imageUrl: "/images/supplements/bm-premium-gold-whey.jpg",
    fallbackImage: "/images/supplements/bm-premium-gold-whey.jpg",
    nutritionFacts: "Per 33g Scoop: 25g Protein • 5.5g BCAAs • 125 kcal • 1.8g Carbs • 1.5g Fat",
    rating: 4.7,
    reviewsCount: 8420,
    price: 20.49,
    inrPrice: "₹1,699",
    originalInrPrice: "₹2,799",
    discount: "39% OFF",
    certifications: ["Informed-Choice Certified", "Lab Tested", "Zero Added Sugar"],
    flavorOptions: ["Belgian Chocolate", "Rich Chocolate", "Malai Kulfi"],
    purpose: "Fast-digesting whey isolate + concentrate blend supporting lean muscle recovery and daily protein intake.",
    commonUsage: "1 scoop (33g) in 200ml cold water or skimmed milk post-workout.",
    timing: "Post-workout within 30–45 minutes or morning.",
    considerations: "Contains dairy whey; store in a cool, dry place.",
    safetyDisclaimer: "Dietary supplement. Consult a healthcare professional before use.",
    buyLinks: [
      { store: "BigMuscles Official", badge: "Official BM Store", inrPrice: "₹1,699", url: "https://www.bigmusclesnutrition.com/products/premium-gold-whey-protein-1", color: "#f59e0b" },
      { store: "Nutrabay", badge: "Verified Retailer", inrPrice: "₹1,749", url: "https://nutrabay.com/product-category/bigmuscles-nutrition", color: "#0ea5e9" }
    ]
  },
  {
    id: "bm_gainer",
    name: "BigMuscles Real Mass Gainer",
    brand: "BigMuscles Nutrition (BM)",
    brandCode: "BM",
    category: "Mass Gainer",
    weight: "1 kg (2.2 lbs)",
    tagline: "Calorie-dense clean mass & weight gainer with complex carbs and digestive support.",
    image: "/images/supplements/bm-real-mass-gainer.jpg",
    imageUrl: "/images/supplements/bm-real-mass-gainer.jpg",
    fallbackImage: "/images/supplements/bm-real-mass-gainer.jpg",
    nutritionFacts: "Per 100g Serving: 14g Protein • 76g Complex Carbs • 380 kcal • Digestive Enzymes",
    rating: 4.5,
    reviewsCount: 5190,
    price: 8.79,
    inrPrice: "₹729",
    originalInrPrice: "₹1,199",
    discount: "39% OFF",
    certifications: ["GMP Certified", "Authentic BM Seal"],
    flavorOptions: ["Chocolate", "Cafe Latte"],
    purpose: "Helps hardgainers reach a clean caloric surplus for healthy weight and muscle mass gain.",
    commonUsage: "2 scoops (100g) blended with 300ml milk or water.",
    timing: "Between meals or post-workout.",
    considerations: "Monitor total daily calories if targeting lean bulking.",
    safetyDisclaimer: "Dietary supplement. Not intended for weight-loss diets.",
    buyLinks: [
      { store: "BigMuscles Official", badge: "Official BM Store", inrPrice: "₹729", url: "https://www.bigmusclesnutrition.com/products/real-mass-gainer", color: "#f59e0b" },
      { store: "Amazon", badge: "Verified Seller", inrPrice: "₹799", url: "https://www.amazon.in/s?k=bigmuscles+real+mass+gainer", color: "#eab308" }
    ]
  },
  {
    id: "bm_bcaa",
    name: "BigMuscles Real BCAA Intra-Workout",
    brand: "BigMuscles Nutrition (BM)",
    brandCode: "BM",
    category: "Endurance",
    weight: "300 g (50 Servings)",
    tagline: "2:1:1 Branched-Chain Amino Acids to reduce muscle fatigue and speed intra-workout recovery.",
    image: "/images/supplements/bm-real-bcaa.jpg",
    imageUrl: "/images/supplements/bm-real-bcaa.jpg",
    fallbackImage: "/images/supplements/bm-real-bcaa.jpg",
    nutritionFacts: "Per 6g Scoop: 5g BCAA (2:1:1 Leucine:Isoleucine:Valine) • Zero Sugar • 5 kcal",
    rating: 4.6,
    reviewsCount: 3840,
    price: 7.20,
    inrPrice: "₹599",
    originalInrPrice: "₹999",
    discount: "40% OFF",
    certifications: ["2:1:1 Clinical Ratio", "Zero Sugar"],
    flavorOptions: ["Guava", "Watermelon", "Green Apple"],
    purpose: "Minimizes muscle protein breakdown during fasted or high-volume training sessions.",
    commonUsage: "1 scoop (6g) in 300ml chilled water sipped during training.",
    timing: "Intra-workout or during cardio.",
    considerations: "Safe for daily training hydration.",
    safetyDisclaimer: "Dietary supplement. Store tightly sealed.",
    buyLinks: [
      { store: "BigMuscles Official", badge: "Official BM Store", inrPrice: "₹599", url: "https://www.bigmusclesnutrition.com/products/real-bcaa", color: "#f59e0b" },
      { store: "Amazon", badge: "Verified Seller", inrPrice: "₹649", url: "https://www.amazon.in/s?k=bigmuscles+real+bcaa", color: "#eab308" }
    ]
  },
  {
    id: "bm_creatine",
    name: "BigMuscles Benchmark Creatine Monohydrate",
    brand: "BigMuscles Nutrition (BM)",
    brandCode: "BM",
    category: "Strength",
    weight: "103 g (33 Servings)",
    tagline: "Micronized 100% pure creatine monohydrate for explosive ATP power and strength output.",
    image: "/images/supplements/bm-benchmark-creatine.jpg",
    imageUrl: "/images/supplements/bm-benchmark-creatine.jpg",
    fallbackImage: "/images/supplements/bm-benchmark-creatine.jpg",
    nutritionFacts: "Per 3g Scoop: 3g Pure Micronized Creatine Monohydrate • 0 kcal • Unflavoured",
    rating: 4.7,
    reviewsCount: 6120,
    price: 3.90,
    inrPrice: "₹325",
    originalInrPrice: "₹549",
    discount: "41% OFF",
    certifications: ["Micronized Grade", "Lab Tested"],
    flavorOptions: ["Unflavoured", "Citrus Blast"],
    purpose: "Boosts intramuscular phosphocreatine stores for heavier lifts and improved sprint power.",
    commonUsage: "1 scoop (3g) daily mixed in water or post-workout whey shake.",
    timing: "Anytime daily (post-workout preferred).",
    considerations: "Drink 3–4 liters of water daily.",
    safetyDisclaimer: "Consult a physician if you have pre-existing renal conditions.",
    buyLinks: [
      { store: "BigMuscles Official", badge: "Official BM Store", inrPrice: "₹325", url: "https://www.bigmusclesnutrition.com/products/benchmark-creatine", color: "#f59e0b" },
      { store: "Nutrabay", badge: "Verified Retailer", inrPrice: "₹349", url: "https://nutrabay.com/product-category/creatine", color: "#0ea5e9" }
    ]
  },
  {
    id: "bm_preworkout",
    name: "BigMuscles Karnage Pre-Workout",
    brand: "BigMuscles Nutrition (BM)",
    brandCode: "BM",
    category: "Endurance",
    weight: "300 g (60 Servings)",
    tagline: "High-intensity pre-workout with Citrulline, Beta-Alanine, Caffeine & L-Arginine.",
    image: "/images/supplements/bm-karnage-preworkout.jpg",
    imageUrl: "/images/supplements/bm-karnage-preworkout.jpg",
    fallbackImage: "/images/supplements/bm-karnage-preworkout.jpg",
    nutritionFacts: "Per 5g Scoop: 1500mg L-Citrulline • 1200mg Beta-Alanine • 200mg Caffeine • Zero Sugar",
    rating: 4.6,
    reviewsCount: 4410,
    price: 15.65,
    inrPrice: "₹1,299",
    originalInrPrice: "₹1,999",
    discount: "35% OFF",
    certifications: ["GMP Certified", "High-Stim Formula"],
    flavorOptions: ["Sex on the Beach", "Blueberry", "Green Apple"],
    purpose: "Elevates focus, nitric-oxide pump, and training stamina during heavy workouts.",
    commonUsage: "1 scoop (5g) in 250ml cold water 20 minutes before workout.",
    timing: "20–30 minutes pre-workout (avoid within 5 hours of bedtime).",
    considerations: "Start with 1/2 scoop to assess caffeine tolerance.",
    safetyDisclaimer: "High caffeine content. Not recommended for pregnant women or caffeine-sensitive individuals.",
    buyLinks: [
      { store: "BigMuscles Official", badge: "Official BM Store", inrPrice: "₹1,299", url: "https://www.bigmusclesnutrition.com/products/karnage", color: "#f59e0b" },
      { store: "Amazon", badge: "Verified Seller", inrPrice: "₹1,349", url: "https://www.amazon.in/s?k=bigmuscles+karnage+pre+workout", color: "#eab308" }
    ]
  },

  // =========================================================================
  // MB — MUSCLEBLAZE (Official Store & Verified Pricing)
  // =========================================================================
  {
    id: "mb_whey",
    name: "MuscleBlaze 100% Whey Protein with Digestive Enzymes",
    brand: "MuscleBlaze (MB)",
    brandCode: "MB",
    category: "Protein",
    weight: "2 kg (4.4 lbs / 57 Servings)",
    tagline: "25g protein & 5.5g BCAAs per serving enriched with DigeZyme for clean absorption.",
    image: "/images/supplements/mb-whey-protein.jpg",
    imageUrl: "/images/supplements/mb-whey-protein.jpg",
    fallbackImage: "/images/supplements/mb-whey-protein.jpg",
    nutritionFacts: "Per 35g Scoop: 25g Protein • 5.5g BCAAs • 136 kcal • 4.2g Carbs • DigeZyme",
    rating: 4.8,
    reviewsCount: 18400,
    price: 114.00,
    inrPrice: "₹9,499",
    originalInrPrice: "₹10,999",
    discount: "14% OFF",
    certifications: ["Labdoor Certified", "DigeZyme Enriched", "Authentic MB QR"],
    flavorOptions: ["Rich Milk Chocolate", "Cafe Mocha"],
    purpose: "Supports lean muscle growth and rapid post-workout recovery with added digestive enzymes.",
    commonUsage: "1 heaping scoop (35g) in 200ml chilled water.",
    timing: "Post-workout or between meals.",
    considerations: "Verify authenticity via official MuscleBlaze hologram/QR code.",
    safetyDisclaimer: "Dietary supplement. Store in a cool dry place.",
    buyLinks: [
      { store: "MuscleBlaze Official", badge: "Official MB Store", inrPrice: "₹9,499", url: "https://www.muscleblaze.com/sv/muscleblaze-100-whey-protein-supplement-powder-with-digestive-enzyme/SP-33626", color: "#f97316" },
      { store: "Nutrabay", badge: "Verified Retailer", inrPrice: "₹9,499", url: "https://nutrabay.com/product-category/muscleblaze", color: "#0ea5e9" }
    ]
  },
  {
    id: "mb_biozyme",
    name: "MuscleBlaze Biozyme Performance Whey",
    brand: "MuscleBlaze (MB)",
    brandCode: "MB",
    category: "Protein",
    weight: "2 kg (4.4 lbs / 55 Servings)",
    tagline: "Clinically tested Enhanced Absorption Formula (EAF) with 50% higher protein absorption.",
    image: "/images/supplements/mb-biozyme-whey.jpg",
    imageUrl: "/images/supplements/mb-biozyme-whey.jpg",
    fallbackImage: "/images/supplements/mb-biozyme-whey.jpg",
    nutritionFacts: "Per 36g Scoop: 25g Protein • 5.51g BCAAs • 11.75g EAAs • 141 kcal • EAF",
    rating: 4.9,
    reviewsCount: 24600,
    price: 91.50,
    inrPrice: "₹7,599",
    originalInrPrice: "₹8,999",
    discount: "16% OFF",
    certifications: ["Labdoor USA Certified", "Informed-Choice", "EAF Patented"],
    flavorOptions: ["Rich Chocolate", "Blue Tokai Coffee", "Magical Mango"],
    purpose: "Engineered for maximum bioavailability and zero bloating during high-protein diets.",
    commonUsage: "1 scoop (36g) shaken in 200ml water for 15–20 seconds.",
    timing: "Post-workout within 30 minutes.",
    considerations: "Ideal for athletes seeking maximum digestion comfort.",
    safetyDisclaimer: "Dietary supplement. Review ingredients for dairy allergens.",
    buyLinks: [
      { store: "MuscleBlaze Official", badge: "Official MB Store", inrPrice: "₹7,599", url: "https://www.muscleblaze.com/sv/muscleblaze-biozyme-performance-whey/SP-88093", color: "#f97316" },
      { store: "Amazon", badge: "Prime Official", inrPrice: "₹7,599", url: "https://www.amazon.in/s?k=muscleblaze+biozyme+performance+whey", color: "#f59e0b" }
    ]
  },
  {
    id: "mb_raw_whey",
    name: "MuscleBlaze 80% Raw Whey Protein",
    brand: "MuscleBlaze (MB)",
    brandCode: "MB",
    category: "Protein",
    weight: "4 kg (8.8 lbs)",
    tagline: "100% pure unflavoured whey protein concentrate with zero added sugar, sweeteners or fillers.",
    image: "/images/supplements/mb-raw-whey.jpg",
    imageUrl: "/images/supplements/mb-raw-whey.jpg",
    fallbackImage: "/images/supplements/mb-raw-whey.jpg",
    nutritionFacts: "Per 30g Scoop: 24g Protein (80%) • 5.2g BCAAs • 118 kcal • Unflavoured",
    rating: 4.7,
    reviewsCount: 11200,
    price: 160.00,
    inrPrice: "₹13,299",
    originalInrPrice: "₹15,499",
    discount: "14% OFF",
    certifications: ["Clean Label Project", "Labdoor Tested", "Zero Sweeteners"],
    flavorOptions: ["Unflavoured"],
    purpose: "Clean, unflavoured protein ideal for shakes, protein oats, and baking without artificial sweeteners.",
    commonUsage: "1 scoop (30g) blended with water, oats, banana, or peanut butter.",
    timing: "Post-workout or breakfast.",
    considerations: "Naturally unflavoured; pairs great with cocoa or fruit.",
    safetyDisclaimer: "Dietary supplement.",
    buyLinks: [
      { store: "MuscleBlaze Official", badge: "Official MB Store", inrPrice: "₹13,299", url: "https://www.muscleblaze.com/sv/muscleblaze-80-raw-whey-protein-supplement-powder/SP-40454", color: "#f97316" },
      { store: "Nutrabay", badge: "Verified Retailer", inrPrice: "₹13,299", url: "https://nutrabay.com/product-category/muscleblaze", color: "#0ea5e9" }
    ]
  },
  {
    id: "mb_gainer",
    name: "MuscleBlaze Super Gainer XXL",
    brand: "MuscleBlaze (MB)",
    brandCode: "MB",
    category: "Mass Gainer",
    weight: "3 kg (6.6 lbs)",
    tagline: "High-calorie weight gainer with 1:5 protein-to-carb ratio plus 27 vitamins & minerals.",
    image: "/images/supplements/mb-super-gainer-xxl.jpg",
    imageUrl: "/images/supplements/mb-super-gainer-xxl.jpg",
    fallbackImage: "/images/supplements/mb-super-gainer-xxl.jpg",
    nutritionFacts: "Per 100g Serving: 15g Protein • 75g Carbs • 374 kcal • 27 Vitamins & Minerals",
    rating: 4.7,
    reviewsCount: 15300,
    price: 36.75,
    inrPrice: "₹3,049",
    originalInrPrice: "₹4,199",
    discount: "27% OFF",
    certifications: ["27 Micronutrients", "Zero Added Sugar", "Lab Tested"],
    flavorOptions: ["Chocolate", "Kesar Pista", "Banana"],
    purpose: "Fuels rapid weight and muscle mass gain for ectomorphs and intense strength athletes.",
    commonUsage: "100g mixed in 300ml milk twice daily.",
    timing: "Between meals and post-workout.",
    considerations: "Mixes best in a shaker or blender with cold milk.",
    safetyDisclaimer: "Dietary supplement.",
    buyLinks: [
      { store: "MuscleBlaze Official", badge: "Official MB Store", inrPrice: "₹3,049", url: "https://www.muscleblaze.com/sv/muscleblaze-super-gainer-xxl-weight-gainer/SP-42633", color: "#f97316" },
      { store: "Amazon", badge: "Prime Official", inrPrice: "₹3,099", url: "https://www.amazon.in/s?k=muscleblaze+super+gainer+xxl", color: "#f59e0b" }
    ]
  },
  {
    id: "mb_bcaa",
    name: "MuscleBlaze BCAA 6000 Amino Acid Powder",
    brand: "MuscleBlaze (MB)",
    brandCode: "MB",
    category: "Endurance",
    weight: "400 g (0.88 lbs / 50 Servings)",
    tagline: "6g instantized BCAAs in 2:1:1 ratio to support endurance and reduce DOMS soreness.",
    image: "/images/supplements/mb-bcaa-6000.jpg",
    imageUrl: "/images/supplements/mb-bcaa-6000.jpg",
    fallbackImage: "/images/supplements/mb-bcaa-6000.jpg",
    nutritionFacts: "Per 8g Scoop: 6g BCAA (3g Leucine, 1.5g Isoleucine, 1.5g Valine) • Zero Sugar",
    rating: 4.8,
    reviewsCount: 6890,
    price: 24.00,
    inrPrice: "₹1,999",
    originalInrPrice: "₹2,499",
    discount: "20% OFF",
    certifications: ["2:1:1 Instantized", "Zero Added Sugar"],
    flavorOptions: ["Tangy Orange", "Watermelon", "Fruit Punch"],
    purpose: "Sustains intra-workout stamina and protects lean muscle tissue during cutting phases.",
    commonUsage: "1 scoop (8g) in 350ml cold water during workout.",
    timing: "Intra-workout.",
    considerations: "Zero sugar formula.",
    safetyDisclaimer: "Dietary supplement.",
    buyLinks: [
      { store: "MuscleBlaze Official", badge: "Official MB Store", inrPrice: "₹1,999", url: "https://www.muscleblaze.com/sv/muscleblaze-bcaa-6000-amino-acid-supplement-powder/SP-33855", color: "#f97316" },
      { store: "Nutrabay", badge: "Verified Retailer", inrPrice: "₹1,999", url: "https://nutrabay.com/product-category/bcaa", color: "#0ea5e9" }
    ]
  },
  {
    id: "mb_creatine",
    name: "MuscleBlaze Creatine Monohydrate CreAMP",
    brand: "MuscleBlaze (MB)",
    brandCode: "MB",
    category: "Strength",
    weight: "100 g (0.22 lbs / 33 Servings)",
    tagline: "India's #1 Labdoor-certified Creatine Monohydrate enhanced with CreAMP absorption tech.",
    image: "/images/supplements/mb-creatine-creamp.jpg",
    imageUrl: "/images/supplements/mb-creatine-creamp.jpg",
    fallbackImage: "/images/supplements/mb-creatine-creamp.jpg",
    nutritionFacts: "Per 3g Scoop: 3g Pure Micronized Creatine Monohydrate + CreAMP • 0 kcal",
    rating: 4.9,
    reviewsCount: 31200,
    price: 6.60,
    inrPrice: "₹549",
    originalInrPrice: "₹799",
    discount: "31% OFF",
    certifications: ["Labdoor USA Certified", "CreAMP Tech", "Unflavoured"],
    flavorOptions: ["Unflavoured", "Citrus Blast"],
    purpose: "Increases explosive strength, ATP regeneration, and intracellular muscle fullness.",
    commonUsage: "1 level scoop (3g) daily in 200ml water or protein shake.",
    timing: "Post-workout or anytime daily.",
    considerations: "Maintain high daily water intake (3–4L).",
    safetyDisclaimer: "Consult a doctor if you have kidney disease.",
    buyLinks: [
      { store: "MuscleBlaze Official", badge: "Official MB Store", inrPrice: "₹549", url: "https://www.muscleblaze.com/sv/muscleblaze-creatine-monohydrate-creamp/SP-33852", color: "#f97316" },
      { store: "Amazon", badge: "Best Seller", inrPrice: "₹549", url: "https://www.amazon.in/s?k=muscleblaze+creatine+monohydrate+creamp", color: "#f59e0b" }
    ]
  },
  {
    id: "mb_fish_oil",
    name: "MuscleBlaze Omega-3 Fish Oil 1000 mg",
    brand: "MuscleBlaze (MB)",
    brandCode: "MB",
    category: "Joint",
    weight: "180 Capsules",
    tagline: "Labdoor USA certified Omega-3 with 180mg EPA & 120mg DHA for joints, heart & recovery.",
    image: "/images/supplements/mb-fish-oil.jpg",
    imageUrl: "/images/supplements/mb-fish-oil.jpg",
    fallbackImage: "/images/supplements/mb-fish-oil.jpg",
    nutritionFacts: "Per Softgel: 1000mg Fish Oil • 180mg EPA • 120mg DHA • Mercury-Free",
    rating: 4.8,
    reviewsCount: 14700,
    price: 17.45,
    inrPrice: "₹1,449",
    originalInrPrice: "₹1,799",
    discount: "19% OFF",
    certifications: ["Labdoor USA Certified", "Zero Fishy Burps", "Heavy-Metal Free"],
    flavorOptions: ["180 Softgel Capsules"],
    purpose: "Reduces joint inflammation from heavy lifting and supports cardiovascular & brain health.",
    commonUsage: "1–2 softgels daily with meals.",
    timing: "With lunch or dinner.",
    considerations: "Contains fish-derived oil.",
    safetyDisclaimer: "Consult a physician if on blood thinners.",
    buyLinks: [
      { store: "MuscleBlaze Official", badge: "Official MB Store", inrPrice: "₹1,449", url: "https://www.muscleblaze.com/sv/muscleblaze-omega-3-fish-oil-1000-mg-with-180mg-epa-and-120mg-dha/SP-36756", color: "#f97316" },
      { store: "Nutrabay", badge: "Verified Retailer", inrPrice: "₹1,449", url: "https://nutrabay.com/product-category/omega-3", color: "#0ea5e9" }
    ]
  },
  {
    id: "mb_multivitamin",
    name: "MuscleBlaze MB-Vite Daily Multivitamin",
    brand: "MuscleBlaze (MB)",
    brandCode: "MB",
    category: "Micronutrients",
    weight: "60 Tablets",
    tagline: "51-ingredient performance multivitamin with amino acids, prebiotics & immunity boosters.",
    image: "/images/supplements/mb-vite-multivitamin.jpg",
    imageUrl: "/images/supplements/mb-vite-multivitamin.jpg",
    fallbackImage: "/images/supplements/mb-vite-multivitamin.jpg",
    nutritionFacts: "Per Tablet: 100% RDA Vitamins A-E, B-Complex, Zinc, Magnesium + Prebiotics & Amino Blend",
    rating: 4.8,
    reviewsCount: 19800,
    price: 6.95,
    inrPrice: "₹579",
    originalInrPrice: "₹699",
    discount: "17% OFF",
    certifications: ["51 Active Ingredients", "Gut Health Prebiotics", "GMP Certified"],
    flavorOptions: ["60 Tablets"],
    purpose: "Fills micronutrient gaps from intense training while boosting energy, immunity, and stamina.",
    commonUsage: "1 tablet daily with breakfast.",
    timing: "Morning with a meal.",
    considerations: "Do not exceed 1 tablet per day.",
    safetyDisclaimer: "Dietary supplement.",
    buyLinks: [
      { store: "MuscleBlaze Official", badge: "Official MB Store", inrPrice: "₹579", url: "https://www.muscleblaze.com/sv/muscleblaze-mb-vite-daily-multivitamin/SP-33854", color: "#f97316" },
      { store: "Amazon", badge: "Best Seller", inrPrice: "₹579", url: "https://www.amazon.in/s?k=muscleblaze+mb-vite+multivitamin", color: "#f59e0b" }
    ]
  },
  {
    id: "bm_gold_isolate",
    name: "BigMuscles Gold Whey Isolate",
    brand: "BigMuscles Nutrition (BM)",
    brandCode: "BM",
    category: "Whey Protein",
    variant: "Rich Chocolate • 1 kg",
    weight: "1 kg (30 Servings)",
    tagline: "33g ultra-fast absorbing Whey Isolate per serving for lean muscle recovery.",
    image: "/images/supplements/bm-gold-whey-isolate.jpg",
    imageUrl: "/images/supplements/bm-gold-whey-isolate.jpg",
    fallbackImage: "/images/supplements/bm-gold-whey-isolate.jpg",
    galleryImages: ["/images/supplements/bm-gold-whey-isolate.jpg"],
    officialBrandUrl: "https://www.bigmusclesnutrition.com/",
    onlineShoppingUrl: "https://www.bigmusclesnutrition.com/products/gold-whey-isolate",
    nutritionFacts: "Per 38g Scoop: 33g Whey Isolate Protein • 6.5g BCAAs • 138 kcal • 1g Carbs • 0.5g Fat",
    availability: "In Stock",
    rating: 4.8,
    reviewsCount: 6200,
    price: 26.50,
    inrPrice: "₹2,199",
    originalInrPrice: "₹3,499",
    discount: "37% OFF",
    certifications: ["Informed-Choice", "Isolate Grade", "Zero Added Sugar"],
    flavorOptions: ["Rich Chocolate"],
    purpose: "Fast-digesting whey protein isolate for rapid post-workout muscle repair with minimal carbs and fat.",
    commonUsage: "1 scoop in 200ml cold water post-workout.",
    timing: "Post-workout.",
    considerations: "Low lactose whey isolate.",
    safetyDisclaimer: "Dietary supplement.",
    buyLinks: [
      { store: "BigMuscles Official", badge: "Official BM Store", inrPrice: "₹2,199", url: "https://www.bigmusclesnutrition.com/products/gold-whey-isolate", color: "#f59e0b" }
    ]
  },
  {
    id: "bm_clean_protein",
    name: "BigMuscles Clean Protein 100% Whey",
    brand: "BigMuscles Nutrition (BM)",
    brandCode: "BM",
    category: "Whey Protein",
    variant: "Rich Chocolate • 1 kg",
    weight: "1 kg (30 Servings)",
    tagline: "Zero-gum, zero-thickener clean 100% whey protein with pure amino profile.",
    image: "/images/supplements/bm-clean-protein.jpg",
    imageUrl: "/images/supplements/bm-clean-protein.jpg",
    fallbackImage: "/images/supplements/bm-clean-protein.jpg",
    galleryImages: ["/images/supplements/bm-clean-protein.jpg"],
    officialBrandUrl: "https://www.bigmusclesnutrition.com/",
    onlineShoppingUrl: "https://www.bigmusclesnutrition.com/products/clean-protein-100-whey",
    nutritionFacts: "Per 33g Scoop: 26g Protein • 5.6g BCAAs • 124 kcal • 1.2g Carbs • 1g Fat",
    availability: "In Stock",
    rating: 4.8,
    reviewsCount: 3150,
    price: 54.20,
    inrPrice: "₹4,499",
    originalInrPrice: "₹5,499",
    discount: "18% OFF",
    certifications: ["Clean Label", "Zero Thickeners", "Lab Tested"],
    flavorOptions: ["Rich Chocolate", "Unflavoured"],
    purpose: "Clean, additive-free whey protein for daily protein supplementation.",
    commonUsage: "1 scoop in 200ml water or milk.",
    timing: "Post-workout or morning.",
    considerations: "Contains dairy whey.",
    safetyDisclaimer: "Dietary supplement.",
    buyLinks: [
      { store: "BigMuscles Official", badge: "Official BM Store", inrPrice: "₹4,499", url: "https://www.bigmusclesnutrition.com/products/clean-protein-100-whey", color: "#f59e0b" }
    ]
  },
  {
    id: "mb_raw_isolate",
    name: "MuscleBlaze Raw Whey Isolate",
    brand: "MuscleBlaze (MB)",
    brandCode: "MB",
    category: "Whey Protein",
    variant: "Unflavoured • 500 g (1.1 lb)",
    weight: "500 g (1.1 lb)",
    tagline: "90% pure unflavoured whey protein isolate with digestive enzymes and zero sweeteners.",
    image: "/images/supplements/mb-raw-whey-isolate.jpg",
    imageUrl: "/images/supplements/mb-raw-whey-isolate.jpg",
    fallbackImage: "/images/supplements/mb-raw-whey-isolate.jpg",
    galleryImages: ["/images/supplements/mb-raw-whey-isolate.jpg"],
    officialBrandUrl: "https://www.muscleblaze.com/",
    onlineShoppingUrl: "https://www.muscleblaze.com/sv/muscleblaze-raw-whey-isolate/SP-41105",
    nutritionFacts: "Per 30g Scoop: 27g Whey Isolate Protein • 6g BCAAs • 114 kcal • 0.5g Carbs • 0.3g Fat",
    availability: "In Stock",
    rating: 4.8,
    reviewsCount: 5420,
    price: 37.30,
    inrPrice: "₹3,099",
    originalInrPrice: "₹3,599",
    discount: "14% OFF",
    certifications: ["90% Pure Isolate", "Labdoor Certified", "Zero Sweeteners"],
    flavorOptions: ["Unflavoured"],
    purpose: "Ultra-lean unflavoured whey isolate for cutting phases and clean protein smoothies.",
    commonUsage: "1 scoop in 200ml cold water.",
    timing: "Post-workout.",
    considerations: "Minimal lactose.",
    safetyDisclaimer: "Dietary supplement.",
    buyLinks: [
      { store: "MuscleBlaze Official", badge: "Official MB Store", inrPrice: "₹3,099", url: "https://www.muscleblaze.com/sv/muscleblaze-raw-whey-isolate/SP-41105", color: "#f97316" }
    ]
  },
  {
    id: "mb_preworkout",
    name: "MuscleBlaze Pre-Workout WrathX",
    brand: "MuscleBlaze (MB)",
    brandCode: "MB",
    category: "Pre-Workout",
    variant: "Fruit Fury • 30 Servings",
    weight: "340 g (30 Servings)",
    tagline: "Extreme pre-workout with Citrulline Malate, Beta-Alanine, Caffeine & EnXtra for tunnel-vision focus.",
    image: "/images/supplements/mb-preworkout-wrathx.jpg",
    imageUrl: "/images/supplements/mb-preworkout-wrathx.jpg",
    fallbackImage: "/images/supplements/mb-preworkout-wrathx.jpg",
    galleryImages: ["/images/supplements/mb-preworkout-wrathx.jpg"],
    officialBrandUrl: "https://www.muscleblaze.com/",
    onlineShoppingUrl: "https://www.muscleblaze.com/sv/muscleblaze-pre-workout-wrathx/SP-99770",
    nutritionFacts: "Per 11.3g Scoop: 3500mg Citrulline Malate • 2000mg Beta-Alanine • 300mg Caffeine • EnXtra",
    availability: "In Stock",
    rating: 4.8,
    reviewsCount: 9120,
    price: 24.00,
    inrPrice: "₹1,999",
    originalInrPrice: "₹2,499",
    discount: "20% OFF",
    certifications: ["EnXtra Powered", "Lab Tested", "Authentic MB QR"],
    flavorOptions: ["Fruit Fury", "Cola Frost"],
    purpose: "Delivers sustained energy, explosive blood-flow pump, and mental focus during intense sessions.",
    commonUsage: "1 scoop in 250ml cold water 20 minutes before training.",
    timing: "20 minutes pre-workout.",
    considerations: "High caffeine; avoid late evenings.",
    safetyDisclaimer: "High caffeine formula.",
    buyLinks: [
      { store: "MuscleBlaze Official", badge: "Official MB Store", inrPrice: "₹1,999", url: "https://www.muscleblaze.com/sv/muscleblaze-pre-workout-wrathx/SP-99770", color: "#f97316" }
    ]
  },
  {
    id: "on_gold_whey",
    name: "Optimum Nutrition Gold Standard 100% Whey Protein",
    brand: "Optimum Nutrition (ON)",
    brandCode: "ON",
    category: "Whey Protein",
    variant: "Double Rich Chocolate • 907 g (2 lbs)",
    weight: "907 g (2 lbs / 29 Servings)",
    tagline: "World's #1 Whey Protein Isolate primary blend with 24g protein & 5.5g BCAAs per serving.",
    image: "/images/supplements/on-gold-standard-whey.jpg",
    imageUrl: "/images/supplements/on-gold-standard-whey.jpg",
    fallbackImage: "/images/supplements/on-gold-standard-whey.jpg",
    galleryImages: ["/images/supplements/on-gold-standard-whey.jpg"],
    officialBrandUrl: "https://www.optimumnutrition.co.in/",
    onlineShoppingUrl: "https://www.optimumnutrition.co.in/products/gold-standard-100-whey-protein-907-g-2-lbs-double-rich-chocolate-bfcm",
    nutritionFacts: "Per 30.4g Scoop: 24g Protein • 5.5g BCAAs • 119 kcal • 3g Carbs • 1.5g Fat",
    availability: "In Stock",
    rating: 4.9,
    reviewsCount: 42500,
    price: 61.20,
    inrPrice: "₹5,079",
    originalInrPrice: "₹5,699",
    discount: "11% OFF",
    certifications: ["Informed-Choice Certified", "Official ON India", "Banned Substance Tested"],
    flavorOptions: ["Double Rich Chocolate", "Vanilla Ice Cream"],
    purpose: "Fast-absorbing whey isolate & concentrate blend for lean muscle growth and recovery.",
    commonUsage: "1 scoop mixed in 180–240ml cold water.",
    timing: "Post-workout or morning.",
    considerations: "Contains milk and soy lecithin.",
    safetyDisclaimer: "Verify ON authenticity hologram on cap.",
    buyLinks: [
      { store: "ON India Official", badge: "Official ON Store", inrPrice: "₹5,079", url: "https://www.optimumnutrition.co.in/products/gold-standard-100-whey-protein-907-g-2-lbs-double-rich-chocolate-bfcm", color: "#0284c7" },
      { store: "Nutrabay", badge: "Verified Retailer", inrPrice: "₹5,079", url: "https://nutrabay.com/product-category/optimum-nutrition", color: "#8b5cf6" }
    ]
  },
  {
    id: "on_gold_isolate",
    name: "Optimum Nutrition Gold Standard 100% Isolate",
    brand: "Optimum Nutrition (ON)",
    brandCode: "ON",
    category: "Whey Protein",
    variant: "Chocolate Bliss • 930 g (2 lbs)",
    weight: "930 g (2 lbs / 30 Servings)",
    tagline: "Hydrolyzed & ultra-filtered Whey Protein Isolate delivering 25g protein and <1g carbs.",
    image: "/images/supplements/on-gold-standard-isolate.jpg",
    imageUrl: "/images/supplements/on-gold-standard-isolate.jpg",
    fallbackImage: "/images/supplements/on-gold-standard-isolate.jpg",
    galleryImages: ["/images/supplements/on-gold-standard-isolate.jpg"],
    officialBrandUrl: "https://www.optimumnutrition.co.in/",
    onlineShoppingUrl: "https://www.optimumnutrition.co.in/products/gold-standard-100-isolate-whey-protein-powder-2-lbs-930-g-chocolate-blend-for-ultra-fast-absorption",
    nutritionFacts: "Per 30g Scoop: 25g Hydrolyzed Whey Isolate • 5.5g BCAAs • 110 kcal • 1g Carbs • 0.5g Fat",
    availability: "In Stock",
    rating: 4.9,
    reviewsCount: 12800,
    price: 101.20,
    inrPrice: "₹8,399",
    originalInrPrice: "₹9,299",
    discount: "10% OFF",
    certifications: ["Informed-Choice Certified", "Hydrolyzed Isolate", "Official ON India"],
    flavorOptions: ["Chocolate Bliss"],
    purpose: "Ultra-pure fast-digesting hydrolyzed whey isolate for elite lean muscle recovery.",
    commonUsage: "1 scoop in 200ml cold water post-workout.",
    timing: "Immediately post-workout.",
    considerations: "Ultra-low carb & fat profile.",
    safetyDisclaimer: "Verify ON authenticity seal.",
    buyLinks: [
      { store: "ON India Official", badge: "Official ON Store", inrPrice: "₹8,399", url: "https://www.optimumnutrition.co.in/products/gold-standard-100-isolate-whey-protein-powder-2-lbs-930-g-chocolate-blend-for-ultra-fast-absorption", color: "#0284c7" }
    ]
  },
  {
    id: "on_creatine",
    name: "Optimum Nutrition Micronized Creatine Powder",
    brand: "Optimum Nutrition (ON)",
    brandCode: "ON",
    category: "Creatine",
    variant: "Unflavoured • 100 g",
    weight: "100 g (33 Servings)",
    tagline: "100% pure micronized creatine monohydrate for explosive strength, power, and muscle volume.",
    image: "/images/supplements/on-micronized-creatine.jpg",
    imageUrl: "/images/supplements/on-micronized-creatine.jpg",
    fallbackImage: "/images/supplements/on-micronized-creatine.jpg",
    galleryImages: ["/images/supplements/on-micronized-creatine.jpg"],
    officialBrandUrl: "https://www.optimumnutrition.co.in/",
    onlineShoppingUrl: "https://www.optimumnutrition.co.in/products/micronized-creatine-powder-unflavoured-100-g-bfcm",
    nutritionFacts: "Per 3g Scoop: 3g 100% Pure Micronized Creatine Monohydrate • 0 kcal",
    availability: "In Stock",
    rating: 4.9,
    reviewsCount: 22100,
    price: 6.60,
    inrPrice: "₹549",
    originalInrPrice: "₹649",
    discount: "15% OFF",
    certifications: ["Micronized", "Informed-Choice", "Official ON India"],
    flavorOptions: ["Unflavoured", "Citrus Orange"],
    purpose: "Supports high-intensity strength output and faster between-set ATP recovery.",
    commonUsage: "1 rounded teaspoon (3g) daily in water or protein shake.",
    timing: "Anytime daily.",
    considerations: "Stay hydrated with 3–4L water daily.",
    safetyDisclaimer: "Consult a physician if you have renal conditions.",
    buyLinks: [
      { store: "ON India Official", badge: "Official ON Store", inrPrice: "₹549", url: "https://www.optimumnutrition.co.in/products/micronized-creatine-powder-unflavoured-100-g-bfcm", color: "#0284c7" }
    ]
  },
  {
    id: "nb_whey",
    name: "Nutrabay Gold 100% Whey Protein Concentrate",
    brand: "Nutrabay",
    brandCode: "Nutrabay",
    category: "Whey Protein",
    variant: "Rich Chocolate Creme • 1 kg",
    weight: "1 kg (30 Servings)",
    tagline: "Lab-tested imported whey concentrate delivering 25g protein and 5.3g BCAAs per serving.",
    image: "/images/supplements/nb-gold-whey.webp",
    imageUrl: "/images/supplements/nb-gold-whey.webp",
    fallbackImage: "/images/supplements/nb-gold-whey.webp",
    galleryImages: ["/images/supplements/nb-gold-whey.webp"],
    officialBrandUrl: "https://nutrabay.com/",
    onlineShoppingUrl: "https://nutrabay.com/product/nutrabay-gold-100-whey-protein-concentrate",
    nutritionFacts: "Per 33g Scoop: 25g Protein • 5.3g BCAAs • 128 kcal • 2.4g Carbs • 1.8g Fat",
    availability: "In Stock",
    rating: 4.8,
    reviewsCount: 9400,
    price: 41.30,
    inrPrice: "₹3,429",
    originalInrPrice: "₹4,199",
    discount: "18% OFF",
    certifications: ["Nutrabay Lab Tested", "No Amino Spiking", "Direct Brand Store"],
    flavorOptions: ["Rich Chocolate Creme", "Cafe Mocha"],
    purpose: "Clean, high-value whey protein concentrate supporting daily protein intake and muscle recovery.",
    commonUsage: "1 scoop in 200ml chilled water.",
    timing: "Post-workout or between meals.",
    considerations: "Contains dairy whey.",
    safetyDisclaimer: "Dietary supplement.",
    buyLinks: [
      { store: "Nutrabay Official", badge: "Direct Brand Store", inrPrice: "₹3,429", url: "https://nutrabay.com/product/nutrabay-gold-100-whey-protein-concentrate", color: "#8b5cf6" }
    ]
  }
];

const stretchingGuide = [
  {
    id: "str_1",
    name: "Standing Hamstring & Calf Sweep",
    targetArea: "Hamstrings, Calves & Lower Back",
    duration: "45 seconds per side",
    instructions: "Extend one leg forward with heel on floor and toes pointed upward. Hinge at hips with straight back, gently sweeping arms down toward foot.",
    completed: true
  },
  {
    id: "str_2",
    name: "Deep Pigeon Pose (Glute Opener)",
    targetArea: "Gluteus Medius & Piriformis",
    duration: "60 seconds per side",
    instructions: "Bring one knee forward behind wrist with shin angled across mat. Slide opposite leg straight back. Sink hips down square to floor.",
    completed: false
  },
  {
    id: "str_3",
    name: "Doorway Pectoral Stretch",
    targetArea: "Chest & Anterior Shoulders",
    duration: "40 seconds per side",
    instructions: "Place forearm against doorway jamb at 90-degree angle. Step through gently until feeling a stretch across chest and shoulder.",
    completed: true
  },
  {
    id: "str_4",
    name: "Cat-Cow Spinal Articulation",
    targetArea: "Thoracic & Lumbar Spine",
    duration: "10 deliberate cycles",
    instructions: "On hands and knees: inhale and arch back, looking upward (cow); exhale and round spine toward ceiling while tucking chin (cat).",
    completed: false
  },
  {
    id: "str_5",
    name: "Kneeling Hip Flexor Lunge with Reach",
    targetArea: "Psoas & Hip Flexors",
    duration: "45 seconds per side",
    instructions: "Step one foot forward into lunge, lower back knee to ground. Tuck pelvis and squeeze glute of rear leg, raising arm on same side overhead.",
    completed: false
  },
  {
    id: "str_6",
    name: "Dead Hang from Pull-Up Bar",
    targetArea: "Latissimus Dorsi & Spinal Decompression",
    duration: "30-45 seconds",
    instructions: "Grip pull-up bar with overhand grip and let body hang relaxed. Breathe deeply into abdomen allowing gravity to decompress vertebrae.",
    completed: false
  }
];

const defaultGymFeePlans = [
  {
    id: "plan_monthly_gym_1",
    gym_id: "gym_1",
    name: "Monthly Strength Tier",
    duration_days: 30,
    billingDuration: "1 Month",
    price: 1499,
    admission_fee: 500,
    discount: "25% Inaugural Offer",
    tax_percent: 18,
    features: [
      "Unlimited Gym Floor & Machine Access",
      "Standard Locker Room & Showers",
      "Free Biomechanics & Posture Assessment",
      "Mobile App Digital QR Access",
      "Free Water Bar Refills"
    ],
    is_active: true,
    is_popular: false,
    badge: "Flexible",
    sort_order: 1,
    updated_at: new Date().toISOString()
  },
  {
    id: "plan_quarterly_gym_1",
    gym_id: "gym_1",
    name: "Quarterly Pro Athlete",
    duration_days: 90,
    billingDuration: "3 Months",
    price: 3999,
    admission_fee: 300,
    discount: "Save ₹500",
    tax_percent: 18,
    features: [
      "All Monthly Tier Inclusions",
      "1 Complimentary Coach Training Session / Month",
      "Infrared Sauna Access (2x / week)",
      "10% Discount at Supplement Pro Shop",
      "Free Body Composition Scanning (InBody)"
    ],
    is_active: true,
    is_popular: true,
    badge: "Most Popular",
    sort_order: 2,
    updated_at: new Date().toISOString()
  },
  {
    id: "plan_half_yearly_gym_1",
    gym_id: "gym_1",
    name: "Half-Yearly Hypertrophy",
    duration_days: 180,
    billingDuration: "6 Months",
    price: 6999,
    admission_fee: 0,
    discount: "Zero Admission Fee",
    tax_percent: 18,
    features: [
      "All Quarterly Tier Inclusions",
      "Chilled Cold Plunge & Steam Suite",
      "Custom Macro & Nutrition Protocol",
      "2 Free Guest Day Passes / Month",
      "Dedicated Permanent Locker Cabin"
    ],
    is_active: true,
    is_popular: false,
    badge: "Best Value",
    sort_order: 3,
    updated_at: new Date().toISOString()
  },
  {
    id: "plan_annual_gym_1",
    gym_id: "gym_1",
    name: "Elite Gold Annual All-Access",
    duration_days: 365,
    billingDuration: "12 Months",
    price: 11999,
    admission_fee: 0,
    discount: "₹3,000 Flat Savings",
    tax_percent: 18,
    features: [
      "VIP Unlimited 24/7 Access to All Gym Zones",
      "Dedicated Strength Coach Guidance & Weekly Form Audits",
      "Unlimited Sauna, Steam & Cold Plunge Suite",
      "Official Fit Health Shaker, Gym Bag & Merch Kit",
      "Priority Olympic Deadlift Platform Booking",
      "Free 30-day Membership Freeze Allowance"
    ],
    is_active: true,
    is_popular: false,
    badge: "VIP Exclusive",
    sort_order: 4,
    updated_at: new Date().toISOString()
  }
];

const defaultGymTerms = {
  gym_1: {
    gym_id: "gym_1",
    is_published: true,
    last_published_at: new Date().toISOString(),
    version: "v2.4",
    version_history: [
      {
        version: "v2.4",
        timestamp: new Date().toISOString(),
        updated_by: "Gym Administrator",
        note: "Published 2026 INR Fee Schedule with GST breakdown and zero admission offer on annual tiers.",
        plan_count: 4
      },
      {
        version: "v2.3",
        timestamp: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
        updated_by: "Gym Administrator",
        note: "Added Quarterly Pro Athlete tier with infrared sauna inclusions.",
        plan_count: 4
      }
    ],
    refund_policy: "100% refund is eligible within 7 calendar days of first joining date minus ₹500 administrative setup fee. No refunds are granted after 7 days.",
    freeze_policy: "Memberships of 3 months or greater can be frozen for up to 30 continuous days once per subscription year with 48-hour prior written notice at reception.",
    late_fee_policy: "A 5-day grace period is granted following expiration date. Late renewals beyond grace period incur a ₹200 slot reactivation fee.",
    rules: "1. Personal sweat towel is mandatory on workout floors. 2. Re-rack all plates, dumbbells, and accessories after every set. 3. Lockers are for day-use only. 4. Clean machine touchpoints after use."
  }
};

const defaultMaintenanceDirectory = [
  {
    id: "dir_1",
    name: "Ramesh Sharma",
    category: "Technician",
    companyName: "Matrix Fitness Service Division",
    phone: "+91 98765 11223",
    alternatePhone: "+91 98765 11224",
    email: "ramesh.service@matrixfitness.in",
    address: "Sector 18, Industrial Area, Metro City",
    specialization: "Cable cross-overs, pin-select weight stacks, biomechanical pulley alignment",
    linkedEquipment: ["eq_2", "Dual Adjustable Cable Crossover Column"],
    contractStartDate: "2026-01-01",
    contractEndDate: "2026-12-31",
    serviceFrequency: "Monthly",
    lastServiceDate: "2026-10-01",
    nextServiceDue: "2026-10-12",
    rating: 5,
    notes: "Lead engineer for Matrix gear. Carries authentic aircraft cable replacements in vehicle.",
    isActive: true,
    createdAt: "2026-01-01T09:00:00.000Z",
    updatedAt: "2026-10-01T14:30:00.000Z"
  },
  {
    id: "dir_2",
    name: "Suresh Nair",
    category: "AMC/Service Contract",
    companyName: "Eleiko Nordic Sports AMC",
    phone: "+91 98111 22334",
    alternatePhone: "+91 98111 22335",
    email: "suresh.amc@eleiko.se",
    address: "Eleiko Experience Center, Plot 44, Metro North",
    specialization: "Olympic barbells knurling & sleeve bearings, calibrated powerlifting plates, rubber impact drop platforms",
    linkedEquipment: ["eq_1", "eq_4", "Olympic Flat Bench Press Station (Eleiko 4x)", "Eleiko IWF Olympic Platforms & Barbells (8x)"],
    contractStartDate: "2025-11-05",
    contractEndDate: "2026-11-05",
    serviceFrequency: "Quarterly",
    lastServiceDate: "2026-10-05",
    nextServiceDue: "2026-11-05",
    rating: 5,
    notes: "Annual AMC due for renewal in November (<30 days!). Handles torque inspection and wood insert waxing.",
    isActive: true,
    createdAt: "2025-11-05T09:00:00.000Z",
    updatedAt: "2026-10-05T12:00:00.000Z"
  },
  {
    id: "dir_3",
    name: "Rajiv Malhotra",
    category: "Vendor/Supplier",
    companyName: "Life Fitness Commercial Equipment Depot",
    phone: "+91 98222 33445",
    alternatePhone: "+91 98222 33446",
    email: "rajiv@lifefitness-india.com",
    address: "Warehouse #12, Expressway Logistics Park",
    specialization: "Commercial treadmill drive motors, inverter boards, StairMaster step chains, console motherboards",
    linkedEquipment: ["eq_5", "Commercial Treadmills & StairMasters (6x)"],
    contractStartDate: "2026-01-15",
    contractEndDate: "2026-12-31",
    serviceFrequency: "Bi-Annual",
    lastServiceDate: "2026-10-08",
    nextServiceDue: "2026-10-11",
    rating: 4,
    notes: "Supplies genuine motor belts and console firmware flash tools.",
    isActive: true,
    createdAt: "2026-01-15T10:00:00.000Z",
    updatedAt: "2026-10-08T16:00:00.000Z"
  },
  {
    id: "dir_4",
    name: "Dr. Anya Lindqvist",
    category: "AMC/Service Contract",
    companyName: "Nordic Cryo & Thermal Systems",
    phone: "+91 98333 44556",
    alternatePhone: "+91 98333 44557",
    email: "support@nordiccryo.eu",
    address: "Suite 502, Horizon Technology Park",
    specialization: "Sub-zero cold plunge chillers (4°C), titanium heat exchangers, ozone sanitization, infrared sauna carbon heaters",
    linkedEquipment: ["eq_6", "Infrared Sauna & Cold Plunge Cryo-Bath (4°C)"],
    contractStartDate: "2026-06-01",
    contractEndDate: "2027-06-01",
    serviceFrequency: "Monthly",
    lastServiceDate: "2026-10-09",
    nextServiceDue: "2026-10-16",
    rating: 5,
    notes: "24/7 priority support for cold plunge chiller loop and infrared sauna heaters.",
    isActive: true,
    createdAt: "2026-06-01T09:00:00.000Z",
    updatedAt: "2026-10-09T11:00:00.000Z"
  },
  {
    id: "dir_5",
    name: "Vikram Sethi",
    category: "Emergency Contact",
    companyName: "RapidFix 24/7 Commercial Plumbing & Steam",
    phone: "+91 98444 55667",
    alternatePhone: "+91 98444 55668",
    email: "emergency@rapidfixplumbing.com",
    address: "Shop 14, Main Market, Downtown Metro",
    specialization: "High-pressure locker showers, steam room boilers, cold plunge drainage pumps, backflow valves",
    linkedEquipment: [],
    contractStartDate: "",
    contractEndDate: "",
    serviceFrequency: "On-Call",
    lastServiceDate: "2026-09-15",
    nextServiceDue: "2026-11-15",
    rating: 5,
    notes: "Available 24/7 for locker room flooding or steam room steam boiler pressure drops.",
    isActive: true,
    createdAt: "2026-01-01T08:00:00.000Z",
    updatedAt: "2026-09-15T15:00:00.000Z"
  },
  {
    id: "dir_6",
    name: "Harish Verma",
    category: "Technician",
    companyName: "VoltSafe Industrial Electricians",
    phone: "+91 98555 66778",
    alternatePhone: "+91 98555 66779",
    email: "harish@voltsafe.in",
    address: "B-29, Phase 2, Industrial Estate",
    specialization: "Three-phase commercial power, gym floor DB panels, cardio surge protectors, backup generator link",
    linkedEquipment: ["eq_5"],
    contractStartDate: "2026-01-01",
    contractEndDate: "2026-12-31",
    serviceFrequency: "Quarterly",
    lastServiceDate: "2026-08-20",
    nextServiceDue: "2026-10-05",
    rating: 4,
    notes: "Overdue for quarterly load balancing inspection across cardio treadmill bank.",
    isActive: true,
    createdAt: "2026-01-01T09:00:00.000Z",
    updatedAt: "2026-08-20T10:00:00.000Z"
  },
  {
    id: "dir_7",
    name: "Meenakshi Devi",
    category: "Cleaning/Housekeeping",
    companyName: "CleanPro Facility Hygiene Solutions",
    phone: "+91 98666 77889",
    alternatePhone: "+91 98666 77890",
    email: "ops@cleanproindia.com",
    address: "Corporate Towers, 3rd Floor, Central Avenue",
    specialization: "Hospital-grade rubber floor sanitization, vinyl bench upholstery disinfection, sweat barrier treatments, chalk air filtration",
    linkedEquipment: ["eq_1", "eq_2", "eq_3", "eq_4", "eq_5", "eq_6"],
    contractStartDate: "2026-01-01",
    contractEndDate: "2026-12-31",
    serviceFrequency: "Daily",
    lastServiceDate: "2026-10-09",
    nextServiceDue: "2026-10-10",
    rating: 5,
    notes: "Provides 4 full-time floor sanitation crew members on rolling shifts.",
    isActive: true,
    createdAt: "2026-01-01T06:00:00.000Z",
    updatedAt: "2026-10-09T18:00:00.000Z"
  },
  {
    id: "dir_8",
    name: "Balwant Singh",
    category: "Vendor/Supplier",
    companyName: "SteelGrip Upholstery & Custom Gym Pads",
    phone: "+91 98777 88990",
    alternatePhone: "+91 98777 88991",
    email: "balwant@steelgrip.in",
    address: "Khasra 410, Artisan Hub, East Sector",
    specialization: "Heavy-duty 1000D vinyl pad re-covering, high-density foam injection, custom embroidered gym logo bench pads",
    linkedEquipment: ["eq_1", "eq_3", "Olympic Flat Bench Press Station (Eleiko 4x)", "45-Degree Heavy Duty Leg Press & Hack Squat"],
    contractStartDate: "",
    contractEndDate: "",
    serviceFrequency: "On-Call",
    lastServiceDate: "2026-09-10",
    nextServiceDue: "2026-12-01",
    rating: 5,
    notes: "Custom re-upholstery within 24-hour turnaround for torn bench pads.",
    isActive: true,
    createdAt: "2026-01-01T10:00:00.000Z",
    updatedAt: "2026-09-10T11:00:00.000Z"
  }
];

const defaultAdminNotes = [
  {
    id: "note_1",
    title: "Q4 Preventive Maintenance & Cable Replacement Cycle",
    body: "Technician Ramesh (Matrix Fitness) is arriving Saturday 10:00 AM for Cable Crossover Station left pulley replacement. Ensure Zone C is roped off for 45 minutes and spare aircraft cable is handed over from inventory storage. Confirm tension calibration before opening zone to members.",
    category: "Maintenance",
    isPinned: true,
    colorLabel: "amber",
    reminderDate: "2026-10-12T10:00:00.000Z",
    isPrivateToMe: false,
    createdBy: {
      id: "user_admin_001",
      name: "Coach Marcus Vance",
      email: "admin@example.com",
      role: "admin"
    },
    linkedDirectoryId: "dir_1",
    linkedEquipmentId: "eq_2",
    attachments: ["matrix_cable_diagram.pdf"],
    isActive: true,
    createdAt: "2026-10-08T15:00:00.000Z",
    updatedAt: "2026-10-08T15:00:00.000Z"
  },
  {
    id: "note_2",
    title: "Front Desk Cash Verification & Due Date Reconciliation Audit",
    body: "Audit of all receipt vouchers generated this month shows 100% synchronization with admin collaboration PIN 778899. Cash register reconciles at ₹1,245,000 without any variance. Next quarterly audit scheduled for Nov 1st. Ensure desk staff logs all manual cash overrides.",
    category: "Finance",
    isPinned: true,
    colorLabel: "emerald",
    reminderDate: "2026-11-01T09:00:00.000Z",
    isPrivateToMe: false,
    createdBy: {
      id: "user_admin_001",
      name: "Coach Marcus Vance",
      email: "admin@example.com",
      role: "admin"
    },
    linkedDirectoryId: "",
    linkedEquipmentId: "",
    attachments: [],
    isActive: true,
    createdAt: "2026-10-09T14:00:00.000Z",
    updatedAt: "2026-10-09T14:00:00.000Z"
  },
  {
    id: "note_3",
    title: "Nordic Cryo Chiller Ozone Filter & AMC Renewal",
    body: "Nordic Cryo Care AMC contract expires on Nov 5th (within 30 days). Contact Dr. Anya Lindqvist to negotiate multi-facility renewal discount. Also schedule ozone diffuser backwash on Tuesday morning before 6:00 AM opening.",
    category: "Reminders",
    isPinned: false,
    colorLabel: "cyan",
    reminderDate: "2026-10-16T06:00:00.000Z",
    isPrivateToMe: false,
    createdBy: {
      id: "user_admin_001",
      name: "Coach Marcus Vance",
      email: "admin@example.com",
      role: "admin"
    },
    linkedDirectoryId: "dir_4",
    linkedEquipmentId: "eq_6",
    attachments: [],
    isActive: true,
    createdAt: "2026-10-07T11:00:00.000Z",
    updatedAt: "2026-10-07T11:00:00.000Z"
  },
  {
    id: "note_4",
    title: "Confidential VIP Athlete Remarks: Member Athlete",
    body: "Member Member Athlete (FH-MEM-7829) is prepping for national Olympic powerlifting trials in December. Coach Elena is overseeing squat depth and recovery sauna sessions. Ensure chalk bowl is fully topped up at Platform #2 and reserve 20kg calibrated Eleiko bumper pairs.",
    category: "Members",
    isPinned: false,
    colorLabel: "violet",
    reminderDate: "2026-10-20T17:00:00.000Z",
    isPrivateToMe: true,
    createdBy: {
      id: "user_admin_001",
      name: "Coach Marcus Vance",
      email: "admin@example.com",
      role: "admin"
    },
    linkedDirectoryId: "",
    linkedEquipmentId: "eq_4",
    attachments: [],
    isActive: true,
    createdAt: "2026-10-06T16:00:00.000Z",
    updatedAt: "2026-10-06T16:00:00.000Z"
  },
  {
    id: "note_5",
    title: "Air Conditioning Duct Deep Clean & Locker Steam Boiler Check",
    body: "CleanPro hygiene crew will perform nocturnal deep cleaning of locker showers and AC intake vents on Sunday night (11:30 PM - 3:30 AM). RapidFix plumbing team on standby for boiler descaling. Issue temporary facility access passes.",
    category: "General",
    isPinned: false,
    colorLabel: "rose",
    reminderDate: "2026-10-11T23:30:00.000Z",
    isPrivateToMe: false,
    createdBy: {
      id: "user_admin_001",
      name: "Coach Marcus Vance",
      email: "admin@example.com",
      role: "admin"
    },
    linkedDirectoryId: "dir_7",
    linkedEquipmentId: "",
    attachments: [],
    isActive: true,
    createdAt: "2026-10-05T13:00:00.000Z",
    updatedAt: "2026-10-05T13:00:00.000Z"
  }
];

module.exports = {
  initialGyms,
  defaultSplitWorkouts,
  foodDatabase,
  supplementCatalog,
  stretchingGuide,
  defaultGymFeePlans,
  defaultGymTerms,
  defaultMaintenanceDirectory,
  defaultAdminNotes
};

