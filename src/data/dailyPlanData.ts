export interface ExecutionDetails {
  setup: string;
  movement: string;
  safetyNote: string;
}

export interface DetailedExercise {
  id: string;
  sequenceOrder: number;
  title: string;
  muscleGroup: string;
  sets: number;
  reps: string | number;
  targetRestPeriod: string;
  tempo: string;
  executionDetails: ExecutionDetails;
}

export interface SchedulePhase {
  phase: string;
  duration: string;
  activity: string;
}

export interface DailyPlan {
  dayMeta: {
    dayName: string;
    routineType: string;
    targetFocus: string;
    difficulty: string;
    estimatedDuration: string;
    recommendedHydration: string;
  };
  preparation: {
    preWorkoutNutrition: string;
    mobilityWarmup: string[];
  };
  schedule: SchedulePhase[];
  detailedExercises: DetailedExercise[];
  recoveryGuidelines: {
    postWorkoutNutrition: string;
    sleepRequirement: string;
  };
}

// ─── DAY 1 — PUSH (Chest, Shoulders & Triceps) ──────────────────────────────

const day1PushPlan: DailyPlan = {
  dayMeta: {
    dayName: "Monday",
    routineType: "Day 1: Push Routine",
    targetFocus: "Chest, Triceps & Anterior Deltoids",
    difficulty: "Beginner Friendly",
    estimatedDuration: "55 Minutes",
    recommendedHydration: "750ml – 1L Water",
  },
  preparation: {
    preWorkoutNutrition:
      "Eat complex carbohydrates (oats, rice) with a light protein source (eggs, yogurt) 60–90 minutes before training. Avoid heavy fats immediately pre-session.",
    mobilityWarmup: [
      "5 minutes light incline treadmill walk to raise core temperature",
      "10 arm circles forward and backward to lubricate the shoulder sockets",
      "10 banded pull-aparts to pre-activate the rotator cuff stabilizers",
      "2 sets of 10 push-ups (bodyweight) to prime the chest and triceps",
    ],
  },
  schedule: [
    {
      phase: "Warm-up",
      duration: "8 mins",
      activity:
        "Dynamic stretching, joint mobilization, and light cardiovascular activation.",
    },
    {
      phase: "Primary Compound Push",
      duration: "25 mins",
      activity:
        "Heavy multi-joint pressing targeting the chest and secondary pressing mechanics (Bench Press + Incline Flyes).",
    },
    {
      phase: "Tricep Isolation",
      duration: "15 mins",
      activity:
        "Targeted arm extensions isolating the triceps brachii lateral, medial, and long heads.",
    },
    {
      phase: "Cool-down",
      duration: "7 mins",
      activity:
        "Static chest openers, cross-body shoulder stretch, and diaphragmatic breathing to return heart rate to baseline.",
    },
  ],
  detailedExercises: [
    {
      id: "ex-101",
      sequenceOrder: 1,
      title: "Dumbbell Bench Press",
      muscleGroup: "Chest (Pectoralis Major)",
      sets: 3,
      reps: "10-12",
      targetRestPeriod: "90 seconds",
      tempo: "3-0-1-0 (3s lower, 0s pause, 1s press, 0s hold)",
      executionDetails: {
        setup:
          "Sit on the edge of a flat bench with dumbbells on your thighs. Roll back, kick weights to chest level, and plant feet firmly on the floor.",
        movement:
          "Retract your shoulder blades into the bench. Press the dumbbells straight up over your mid-chest, fully extending without locking elbows. Lower under control.",
        safetyNote:
          "Never bounce the weights off your chest. Maintain wrist alignment over elbows throughout. If you feel shoulder impingement, widen grip slightly.",
      },
    },
    {
      id: "ex-102",
      sequenceOrder: 2,
      title: "Incline Dumbbell Flyes",
      muscleGroup: "Upper Chest (Clavicular Head)",
      sets: 3,
      reps: 12,
      targetRestPeriod: "60 seconds",
      tempo: "2-1-1-0",
      executionDetails: {
        setup:
          "Set bench to 30–45° incline. Hold dumbbells above your upper chest with a soft elbow bend, palms facing each other.",
        movement:
          "Open arms wide in a hugging arc, lowering until your elbows are level with the bench. Squeeze the chest to return — do not turn it into a press.",
        safetyNote:
          "Stop descent when elbows are parallel to the floor. Going too deep strains the anterior shoulder capsule and pec minor insertion.",
      },
    },
    {
      id: "ex-103",
      sequenceOrder: 3,
      title: "Cable Tricep Pushdowns",
      muscleGroup: "Triceps (Lateral & Medial Heads)",
      sets: 3,
      reps: "12-15",
      targetRestPeriod: "60 seconds",
      tempo: "2-0-1-1",
      executionDetails: {
        setup:
          "Attach a rope or straight bar to a high pulley. Stand close, hinge slightly at the hips, and pin your elbows firmly to your sides.",
        movement:
          "Drive your forearms down by extending at the elbow only. At full extension, separate the rope handles outward to maximally contract the lateral head. Return slowly.",
        safetyNote:
          "Keep your upper arms stationary — any elbow drift forward turns this into a shoulder exercise. Avoid using body momentum.",
      },
    },
    {
      id: "ex-104",
      sequenceOrder: 4,
      title: "Overhead Dumbbell Tricep Extension",
      muscleGroup: "Triceps (Long Head Focus)",
      sets: 3,
      reps: 12,
      targetRestPeriod: "60 seconds",
      tempo: "3-0-1-0",
      executionDetails: {
        setup:
          "Sit on a upright bench. Cup the inner plate of a single dumbbell with both hands. Press it overhead, arms fully extended.",
        movement:
          "Lower the dumbbell behind your head by bending the elbows, keeping upper arms parallel to your ears. Press back to full extension squeezing the triceps.",
        safetyNote:
          "Do not flare your elbows outward — this shifts stress onto the shoulders. Use a manageable weight; the long head is most stretched in this position.",
      },
    },
  ],
  recoveryGuidelines: {
    postWorkoutNutrition:
      "Within 45 minutes: consume 25–40g protein (whey shake, eggs, or chicken) paired with fast carbs (banana, white rice) to kickstart muscle protein synthesis.",
    sleepRequirement:
      "7–9 hours of uninterrupted sleep. The chest and triceps grow during deep sleep when growth hormone secretion peaks — prioritise sleep quality over extra gym sessions.",
  },
};

// ─── DAY 2 — PULL (Back & Biceps) ───────────────────────────────────────────

const day2PullPlan: DailyPlan = {
  dayMeta: {
    dayName: "Wednesday",
    routineType: "Day 2: Pull Routine",
    targetFocus: "Back (Lats, Rhomboids) & Biceps",
    difficulty: "Beginner Friendly",
    estimatedDuration: "55 Minutes",
    recommendedHydration: "750ml – 1L Water",
  },
  preparation: {
    preWorkoutNutrition:
      "A moderate-protein meal 60–90 minutes before (tuna sandwich, dal-bhat, or Greek yogurt with fruit). Avoid training on a completely empty stomach.",
    mobilityWarmup: [
      "5 minutes rowing machine at low resistance to open the thoracic spine",
      "10 scapular wall slides to activate the lower trapezius and serratus anterior",
      "10 band-assisted lat stretches each side for shoulder girdle mobility",
      "1 light set of lat pulldown at 50% working weight to prime the pull pattern",
    ],
  },
  schedule: [
    {
      phase: "Warm-up",
      duration: "8 mins",
      activity:
        "Rowing machine, band pull-aparts, and scapular retraction drills.",
    },
    {
      phase: "Primary Vertical Pull",
      duration: "20 mins",
      activity:
        "Lat pulldown targeting the latissimus dorsi width and upper back thickness.",
    },
    {
      phase: "Horizontal Pull",
      duration: "15 mins",
      activity:
        "Seated cable row building mid-back density, rhomboids, and rear deltoids.",
    },
    {
      phase: "Bicep Isolation",
      duration: "10 mins",
      activity:
        "Supinating dumbbell curls and neutral-grip hammer curls for full bicep development.",
    },
    {
      phase: "Cool-down",
      duration: "7 mins",
      activity:
        "Doorframe lat stretch, child's pose, and overhead tricep stretch to decompress the spine.",
    },
  ],
  detailedExercises: [
    {
      id: "ex-201",
      sequenceOrder: 1,
      title: "Lat Pulldown",
      muscleGroup: "Back (Lats)",
      sets: 3,
      reps: "10-12",
      targetRestPeriod: "90 seconds",
      tempo: "2-1-2-0",
      executionDetails: {
        setup:
          "Sit with thighs locked under the pad. Take a wide overhand grip, slightly wider than shoulder-width. Lean back 10–15° for a natural pull angle.",
        movement:
          "Initiate the pull by depressing your shoulder blades downward — not by bending your elbows first. Drive elbows toward your back pockets. Squeeze at the bottom for 1 second.",
        safetyNote:
          "Never yank the bar with momentum. Excessive lean-back turns this into a row. Control the eccentric (upward) phase — this is where muscle growth happens.",
      },
    },
    {
      id: "ex-202",
      sequenceOrder: 2,
      title: "Seated Cable Row",
      muscleGroup: "Mid-Back (Rhomboids & Traps)",
      sets: 3,
      reps: 12,
      targetRestPeriod: "75 seconds",
      tempo: "2-1-2-0",
      executionDetails: {
        setup:
          "Attach a close-grip handle. Sit tall with feet braced on the footplate, knees slightly bent. Hold the handle with arms fully extended and back neutral.",
        movement:
          "Row the handle to your lower sternum driving elbows back past your torso. Squeeze your shoulder blades together hard at the peak contraction. Return with control.",
        safetyNote:
          "Do not round your lower back to get extra range. Keep your torso upright — rocking forward and back excessively shifts load off the back muscles.",
      },
    },
    {
      id: "ex-203",
      sequenceOrder: 3,
      title: "Dumbbell Bicep Curls",
      muscleGroup: "Biceps (Brachii)",
      sets: 3,
      reps: 12,
      targetRestPeriod: "60 seconds",
      tempo: "2-0-1-1",
      executionDetails: {
        setup:
          "Stand upright with dumbbells at your sides, palms facing forward. Keep your chest tall and core braced throughout.",
        movement:
          "Curl both dumbbells simultaneously (or alternate) toward your shoulders. Supinate the wrist at the top for peak bicep contraction. Lower slowly over 2 seconds.",
        safetyNote:
          "Avoid swinging your elbows forward or using hip momentum. Keep elbows pinned at your sides — any movement shifts load to the front deltoid.",
      },
    },
    {
      id: "ex-204",
      sequenceOrder: 4,
      title: "Hammer Curls",
      muscleGroup: "Biceps & Forearms",
      sets: 3,
      reps: 12,
      targetRestPeriod: "60 seconds",
      tempo: "2-0-1-0",
      executionDetails: {
        setup:
          "Hold dumbbells with a neutral grip (palms facing your body). Stand shoulder-width apart with arms extended at your sides.",
        movement:
          "Curl the weights up keeping your palms facing inward the entire movement. This targets the brachialis and brachioradialis for overall arm thickness.",
        safetyNote:
          "Do not rotate the wrist at the top — that converts this to a standard curl. The neutral grip is the point of the exercise. Use a slightly heavier weight than standard curls.",
      },
    },
  ],
  recoveryGuidelines: {
    postWorkoutNutrition:
      "Prioritise protein within 30–60 minutes post-session. Dal, chicken, fish, or a protein shake with milk are ideal. Back muscles are large — they need adequate amino acid supply.",
    sleepRequirement:
      "7–9 hours of quality sleep is non-negotiable. Avoid screens 30 minutes before bed. Poor sleep blunts anabolic hormones and increases injury risk on your next session.",
  },
};

// ─── DAY 3 — LEGS (Quads, Hamstrings, Glutes & Calves) ──────────────────────

const day3LegsPlan: DailyPlan = {
  dayMeta: {
    dayName: "Friday",
    routineType: "Day 3: Legs Routine",
    targetFocus: "Quadriceps, Hamstrings, Glutes & Calves",
    difficulty: "Beginner Friendly",
    estimatedDuration: "60 Minutes",
    recommendedHydration: "1L – 1.5L Water",
  },
  preparation: {
    preWorkoutNutrition:
      "Legs day demands the most energy — eat a carb-rich meal 90 minutes before (rice, bread, or oats with protein). Do not train legs fasted.",
    mobilityWarmup: [
      "5 minutes walking lunges the length of the gym floor to open hip flexors",
      "10 bodyweight squats with a 3-second pause at the bottom for ankle and knee mobility",
      "10 hip circles each leg to lubricate the hip joint capsule",
      "10 glute bridges to pre-activate the posterior chain before loading",
    ],
  },
  schedule: [
    {
      phase: "Warm-up",
      duration: "10 mins",
      activity:
        "Walking lunges, bodyweight squats, hip circles, and glute bridges.",
    },
    {
      phase: "Primary Quad Compound",
      duration: "20 mins",
      activity:
        "Goblet squats building quad strength, glute activation, and core stability.",
    },
    {
      phase: "Posterior Chain",
      duration: "15 mins",
      activity:
        "Romanian Deadlifts targeting the hamstrings and glutes under full stretch.",
    },
    {
      phase: "Machine Volume",
      duration: "10 mins",
      activity:
        "Leg press for additional quad hypertrophy with controlled loading.",
    },
    {
      phase: "Calf Isolation & Cool-down",
      duration: "10 mins",
      activity:
        "Standing calf raises followed by quad stretches, hamstring stretches, and pigeon pose.",
    },
  ],
  detailedExercises: [
    {
      id: "ex-301",
      sequenceOrder: 1,
      title: "Goblet Squats",
      muscleGroup: "Quadriceps & Glutes",
      sets: 3,
      reps: "10-12",
      targetRestPeriod: "90 seconds",
      tempo: "3-1-1-0",
      executionDetails: {
        setup:
          "Hold one dumbbell vertically by the top plate against your chest with both hands (like a goblet). Stand with feet slightly wider than shoulder-width, toes turned out 15–30°.",
        movement:
          "Push your knees out in line with your toes as you squat down. Keep your chest tall and elbows inside your knees at the bottom. Drive through your heels to stand.",
        safetyNote:
          "Do not let your knees cave inward on the ascent — this is the #1 cause of knee injury in beginners. Use a box target if needed to learn depth.",
      },
    },
    {
      id: "ex-302",
      sequenceOrder: 2,
      title: "Romanian Deadlifts (RDLs)",
      muscleGroup: "Hamstrings & Glutes",
      sets: 3,
      reps: 10,
      targetRestPeriod: "90 seconds",
      tempo: "3-1-1-0",
      executionDetails: {
        setup:
          "Hold dumbbells in front of your thighs with an overhand grip. Stand with feet hip-width apart. Soften the knees — this is a hip hinge, not a squat.",
        movement:
          "Push your hips backward as if touching a wall behind you. Lower the dumbbells along your legs until you feel a deep hamstring stretch (usually mid-shin). Drive hips forward to return.",
        safetyNote:
          "Maintain a neutral spine throughout — no rounding the lower back. If you cannot maintain spinal position, reduce the weight or shorten your range of motion.",
      },
    },
    {
      id: "ex-303",
      sequenceOrder: 3,
      title: "Leg Press Machine",
      muscleGroup: "Quadriceps",
      sets: 3,
      reps: 12,
      targetRestPeriod: "75 seconds",
      tempo: "2-0-2-0",
      executionDetails: {
        setup:
          "Adjust the seat so your knees form a 90° angle at the bottom of the movement. Place feet shoulder-width apart in the middle of the sled — not too high (glute focus) or too low (knee stress).",
        movement:
          "Lower the sled slowly toward your chest, tracking knees over toes. Press back to full extension but do not lock out the knees at the top to maintain constant tension.",
        safetyNote:
          "Never release the safety catches while weight is loaded. Keep your lower back pressed into the seat pad — lifting your hips causes lumbar flexion under load.",
      },
    },
    {
      id: "ex-304",
      sequenceOrder: 4,
      title: "Standing Calf Raises",
      muscleGroup: "Calves (Gastrocnemius & Soleus)",
      sets: 4,
      reps: 15,
      targetRestPeriod: "45 seconds",
      tempo: "1-2-1-2",
      executionDetails: {
        setup:
          "Stand on the edge of a step or calf raise platform with the balls of your feet on the edge and heels hanging off. Hold a dumbbell in one hand for added resistance.",
        movement:
          "Lower your heels as far as possible for a full stretch, then rise on your toes as high as you can. Pause at the top for 2 seconds squeezing the calves hard.",
        safetyNote:
          "Calves adapt quickly — use full range of motion and a slow tempo rather than bouncing. Partial reps will not develop the gastrocnemius or soleus effectively.",
      },
    },
  ],
  recoveryGuidelines: {
    postWorkoutNutrition:
      "Legs day burns the most calories — refuel with a larger carbohydrate portion (rice, potatoes, or bread) alongside 30–40g protein. Legs are your largest muscle group and need substantial recovery nutrition.",
    sleepRequirement:
      "After legs day, aim for 8–9 hours. Soreness (DOMS) peaks 24–48 hours post-session. Light walking the next day accelerates blood flow and reduces stiffness — avoid complete inactivity.",
  },
};

// ─── Export ──────────────────────────────────────────────────────────────────

export const dailyPlansByDayId: Record<string, DailyPlan> = {
  "day-1": day1PushPlan,
  "day-2": day2PullPlan,
  "day-3": day3LegsPlan,
};

export function getDailyPlanByDayId(dayId: string): DailyPlan | undefined {
  return dailyPlansByDayId[dayId];
}
