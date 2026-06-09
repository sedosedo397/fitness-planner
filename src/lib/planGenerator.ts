interface UserInfo {
  age: number;
  weight: number;
  equipment: string;
  goal: string;
  daysPerWeek: number;
}

function getWorkoutSplit(days: number): string {
  if (days <= 2) return "Full Body";
  if (days === 3) return "Push / Pull / Legs";
  if (days === 4) return "Upper / Lower Split";
  if (days === 5) return "Push / Pull / Legs + Upper/Lower";
  return "Bro Split (Chest/Triceps, Back/Biceps, Legs/Shoulders)";
}

function getExercise(exercises: string[], count: number): string[] {
  const shuffled = [...exercises].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
}

function getExercisesForEquipment(equipment: string) {
  const bodyweight = {
    chest: ["Push-ups", "Incline Push-ups", "Decline Push-ups", "Diamond Push-ups", "Wide Push-ups"],
    back: ["Pull-ups", "Chin-ups", "Bodyweight Rows", "Superman Holds", "Reverse Snow Angels"],
    legs: ["Squats", "Lunges", "Bulgarian Split Squats", "Glute Bridges", "Step-ups", "Calf Raises"],
    shoulders: ["Pike Push-ups", "Handstand Holds", "Lateral Raises (no weight)", "Arm Circles"],
    arms: ["Tricep Dips", "Tricep Push-ups", "Chin-ups (biceps)", "Plank to Downward Dog"],
    core: ["Planks", "Crunches", "Russian Twists", "Leg Raises", "Mountain Climbers", "Bicycle Crunches"],
    cardio: ["Jumping Jacks", "Burpees", "High Knees", "Jump Squats", "Box Jumps (on sturdy surface)"],
  };

  const dumbbells = {
    chest: ["Dumbbell Bench Press", "Dumbbell Flyes", "Incline Dumbbell Press", "Dumbbell Pullover"],
    back: ["Dumbbell Rows", "Single-Arm Dumbbell Row", "Dumbbell Deadlifts", "Renegade Rows"],
    legs: ["Dumbbell Squats", "Dumbbell Lunges", "Dumbbell Romanian Deadlifts", "Goblet Squats", "Dumbbell Calf Raises"],
    shoulders: ["Dumbbell Shoulder Press", "Dumbbell Lateral Raises", "Dumbbell Front Raises", "Dumbbell Shrugs"],
    arms: ["Dumbbell Bicep Curls", "Dumbbell Tricep Extensions", "Hammer Curls", "Overhead Tricep Press"],
    core: ["Weighted Russian Twists", "Dumbbell Side Bends", "Dumbbell Woodchops"],
    cardio: ["Dumbbell Thrusters", "Dumbbell Burpees", "Farmer's Walks"],
  };

  const barbell = {
    chest: ["Barbell Bench Press", "Incline Barbell Press", "Close-Grip Bench Press"],
    back: ["Barbell Rows", "Deadlifts", "T-Bar Rows", "Barbell Shrugs"],
    legs: ["Barbell Squats", "Barbell Lunges", "Romanian Deadlifts", "Good Mornings", "Hip Thrusts"],
    shoulders: ["Overhead Press", "Barbell Front Raises", "Barbell Upright Rows"],
    arms: ["Barbell Curls", "Skull Crushers", "Close-Grip Bench Press", "Reverse Barbell Curls"],
    core: ["Barbell Rollouts", "Barbell Side Bends", "Landmine Twists"],
    cardio: ["Barbell Complex", "Power Cleans"],
  };

  const gym = {
    chest: ["Barbell Bench Press", "Dumbbell Bench Press", "Cable Flyes", "Machine Chest Press", "Pec Deck Flyes"],
    back: ["Deadlifts", "Pull-ups", "Lat Pulldowns", "Seated Cable Rows", "T-Bar Rows"],
    legs: ["Barbell Squats", "Leg Press", "Leg Extensions", "Leg Curls", "Hack Squats"],
    shoulders: ["Overhead Press", "Lateral Raises (cable/dumbbell)", "Face Pulls", "Rear Delt Flyes"],
    arms: ["Barbell Curls", "Tricep Pushdowns", "Preacher Curls", "Overhead Tricep Extensions"],
    core: ["Cable Crunches", "Hanging Leg Raises", "Ab Machine", "Russian Twists"],
    cardio: ["Treadmill Sprints", "Assault Bike", "Rowing Machine", "Jump Rope"],
  };

  switch (equipment) {
    case "bodyweight": return bodyweight;
    case "dumbbells": return dumbbells;
    case "barbell": return barbell;
    case "gym": return gym;
    default: return bodyweight;
  }
}

function generateTrainingPlan(info: UserInfo) {
  const { goal, daysPerWeek, equipment } = info;
  const exercises = getExercisesForEquipment(equipment);
  const split = getWorkoutSplit(daysPerWeek);

  const setsReps = goal === "build muscle"
    ? { sets: "3-4", reps: "8-12" }
    : goal === "lose weight"
    ? { sets: "3-4", reps: "12-15" }
    : goal === "strength"
    ? { sets: "4-5", reps: "5-8" }
    : { sets: "3", reps: "10-12" };

  const restTime = goal === "strength"
    ? "90-120 seconds"
    : goal === "lose weight"
    ? "30-45 seconds"
    : "60 seconds";

  const days: { day: number; focus: string; exercises: string[] }[] = [];

  if (daysPerWeek <= 2) {
    for (let i = 0; i < daysPerWeek; i++) {
      days.push({
        day: i + 1,
        focus: "Full Body",
        exercises: [
          ...getExercise(exercises.legs, 2),
          ...getExercise(exercises.chest, 1),
          ...getExercise(exercises.back, 1),
          ...getExercise(exercises.shoulders, 1),
          ...getExercise(exercises.arms, 1),
          ...getExercise(exercises.core, 1),
          ...getExercise(exercises.cardio, 1),
        ],
      });
    }
  } else if (daysPerWeek === 3) {
    const focuses = ["Push (Chest, Shoulders, Triceps)", "Pull (Back, Biceps)", "Legs + Core"];
    const muscleGroups = [
      [exercises.chest, exercises.shoulders, exercises.arms],
      [exercises.back, exercises.arms],
      [exercises.legs, exercises.core],
    ];
    for (let i = 0; i < 3; i++) {
      days.push({
        day: i + 1,
        focus: focuses[i],
        exercises: muscleGroups[i].flatMap((g) => getExercise(g, 2)),
      });
    }
  } else if (daysPerWeek === 4) {
    const focuses = ["Upper Body", "Lower Body", "Upper Body", "Lower Body"];
    const upper = [exercises.chest, exercises.back, exercises.shoulders, exercises.arms];
    const lower = [exercises.legs, exercises.core];
    for (let i = 0; i < 4; i++) {
      days.push({
        day: i + 1,
        focus: focuses[i],
        exercises: (i % 2 === 0 ? upper : lower).flatMap((g) => getExercise(g, 2)),
      });
    }
  } else if (daysPerWeek === 5) {
    const focuses = ["Chest + Triceps", "Back + Biceps", "Legs + Core", "Shoulders + Abs", "Full Body / Conditioning"];
    const groups = [
      [exercises.chest, exercises.arms],
      [exercises.back, exercises.arms],
      [exercises.legs, exercises.core],
      [exercises.shoulders, exercises.core],
      [exercises.chest, exercises.back, exercises.legs, exercises.cardio],
    ];
    for (let i = 0; i < 5; i++) {
      days.push({
        day: i + 1,
        focus: focuses[i],
        exercises: groups[i].flatMap((g) => getExercise(g, i === 4 ? 1 : 2)).slice(0, 8),
      });
    }
  } else {
    const focuses = [
      "Chest + Triceps", "Back + Biceps", "Legs + Core",
      "Shoulders + Abs", "Chest + Back", "Legs + Arms", "Active Recovery / Cardio",
    ];
    const groups = [
      [exercises.chest, exercises.arms],
      [exercises.back, exercises.arms],
      [exercises.legs, exercises.core],
      [exercises.shoulders, exercises.core],
      [exercises.chest, exercises.back],
      [exercises.legs, exercises.arms],
      [exercises.cardio],
    ];
    const actualDays = Math.min(daysPerWeek, focuses.length);
    for (let i = 0; i < actualDays; i++) {
      days.push({
        day: i + 1,
        focus: focuses[i],
        exercises: groups[i].flatMap((g) => getExercise(g, 2)),
      });
    }
  }

  return { split, days, setsReps, restTime };
}

function generateDietPlan(info: UserInfo) {
  const { goal, weight, daysPerWeek } = info;

  const bmr = 10 * weight + 625;
  const activityMultiplier = daysPerWeek <= 2 ? 1.2 : daysPerWeek <= 4 ? 1.375 : 1.55;
  const tdee = Math.round(bmr * activityMultiplier);

  let calories: number;
  let macros: { protein: number; carbs: number; fats: number };
  let mealPlan: { meal: string; foods: string[] }[];

  if (goal === "lose weight") {
    calories = tdee - 500;
    macros = {
      protein: Math.round(weight * 2),
      carbs: Math.round((calories * 0.35) / 4),
      fats: Math.round((calories * 0.25) / 9),
    };
    mealPlan = [
      { meal: "Breakfast", foods: ["Scrambled eggs with spinach", "Whole grain toast", "Black coffee or green tea"] },
      { meal: "Lunch", foods: ["Grilled chicken salad with mixed greens", "Olive oil & lemon dressing", "Quinoa (1/2 cup)"] },
      { meal: "Snack", foods: ["Greek yogurt", "Handful of almonds", "Apple"] },
      { meal: "Dinner", foods: ["Baked salmon with herbs", "Steamed broccoli", "Sweet potato (medium)"] },
    ];
  } else if (goal === "build muscle") {
    calories = tdee + 300;
    macros = {
      protein: Math.round(weight * 2.2),
      carbs: Math.round((calories * 0.45) / 4),
      fats: Math.round((calories * 0.25) / 9),
    };
    mealPlan = [
      { meal: "Breakfast", foods: ["Oatmeal with whey protein", "Banana", "Whole eggs (3)"] },
      { meal: "Lunch", foods: ["Chicken breast (200g)", "Brown rice (1 cup cooked)", "Mixed vegetables"] },
      { meal: "Post-Workout", foods: ["Protein shake with milk", "Rice cakes with peanut butter"] },
      { meal: "Dinner", foods: ["Lean beef or turkey (200g)", "Sweet potato (large)", "Asparagus or green beans"] },
    ];
  } else if (goal === "strength") {
    calories = tdee + 200;
    macros = {
      protein: Math.round(weight * 2),
      carbs: Math.round((calories * 0.40) / 4),
      fats: Math.round((calories * 0.30) / 9),
    };
    mealPlan = [
      { meal: "Breakfast", foods: ["Eggs (4) with cheese", "Oatmeal with berries", "Glass of milk"] },
      { meal: "Lunch", foods: ["Chicken thighs (200g)", "White rice (1.5 cups)", "Roasted vegetables"] },
      { meal: "Snack", foods: ["Cottage cheese with fruit", "Mixed nuts"] },
      { meal: "Dinner", foods: ["Red meat or fatty fish (200g)", "Potatoes (mashed or roasted)", "Sauteed spinach"] },
    ];
  } else {
    calories = tdee;
    macros = {
      protein: Math.round(weight * 1.8),
      carbs: Math.round((calories * 0.40) / 4),
      fats: Math.round((calories * 0.30) / 9),
    };
    mealPlan = [
      { meal: "Breakfast", foods: ["Smoothie bowl with fruits and granola", "Scrambled eggs (2)"] },
      { meal: "Lunch", foods: ["Grilled chicken or tofu wrap", "Side salad with vinaigrette"] },
      { meal: "Snack", foods: ["Hummus with vegetable sticks", "Rice cakes"] },
      { meal: "Dinner", foods: ["Fish or lean protein", "Roasted vegetables", "Quinoa or couscous"] },
    ];
  }

  return {
    calories,
    protein: macros.protein,
    carbs: macros.carbs,
    fats: macros.fats,
    mealPlan,
    tips: [
      "Drink at least 3L of water per day",
      goal === "lose weight" ? "Avoid processed foods and added sugars" : "Eat whole foods and avoid skipping meals",
      "Get 7-9 hours of sleep for optimal recovery",
      "Consider tracking your food intake with an app",
    ],
  };
}

export function generatePlan(info: UserInfo) {
  const trainingPlan = generateTrainingPlan(info);
  const dietPlan = generateDietPlan(info);

  return { trainingPlan, dietPlan };
}
