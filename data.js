// Home exercises, no gym: name | group | how it is counted (w = weight and reps, r = reps only, s = seconds)
const EX = `Bodyweight squat|Legs|r
Chair squat|Legs|r
Wall sit|Legs|s
Lunge|Legs|w
Side lunge|Legs|r
Bulgarian split squat|Legs|w
Step up|Legs|w
Goblet squat|Legs|w
Backpack deadlift|Legs|w
Glute bridge|Legs|r
Single-leg glute bridge|Legs|r
Donkey kick|Legs|r
Calf raise|Legs|w
Push up|Chest|r
Knee push up|Chest|r
Incline push up|Chest|r
Wall push up|Chest|r
Pike push up|Shoulders|r
Chair dip|Arms|r
Backpack row|Back|w
Superman|Back|r
Bird dog|Back|r
Bottle shoulder press|Shoulders|w
Bottle lateral raise|Shoulders|w
Bottle curl|Arms|w
Overhead triceps extension|Arms|w
Plank|Core|s
Side plank|Core|s
Crunch|Core|r
Sit up|Core|r
Leg raise|Core|r
Dead bug|Core|r
Mountain climber|Core|r
Bicycle crunch|Core|r
Flutter kicks|Core|s
Jumping jack|Cardio|s
High knees|Cardio|s
March in place|Cardio|s
Squat jump|Cardio|r
Shadow boxing|Cardio|s
Burpee|Cardio|r
Cat cow|Stretch|s
Child's pose|Stretch|s
Seated forward fold|Stretch|s
Cobra stretch|Stretch|s
Hip flexor stretch|Stretch|s`.split('\n').map(l => { const [name, group, type] = l.split('|'); return { name, group, type }; });
// Gym exercises from the first version. They are no longer offered, but workouts logged with them still open and count correctly.
const OLD_EX = `Barbell squat|Legs|w
Front squat|Legs|w
Leg press|Legs|w
Leg extension|Legs|w
Leg curl|Legs|w
Romanian deadlift|Legs|w
Hip thrust|Legs|w
Deadlift|Back|w
Barbell row|Back|w
Dumbbell row|Back|w
Seated cable row|Back|w
Lat pulldown|Back|w
Pull up|Back|r
Chin up|Back|r
Face pull|Back|w
Back extension|Back|r
Shrug|Back|w
Bench press|Chest|w
Incline bench press|Chest|w
Dumbbell bench press|Chest|w
Incline dumbbell press|Chest|w
Cable fly|Chest|w
Machine chest press|Chest|w
Dip|Chest|r
Overhead press|Shoulders|w
Dumbbell shoulder press|Shoulders|w
Lateral raise|Shoulders|w
Rear delt fly|Shoulders|w
Barbell curl|Arms|w
Dumbbell curl|Arms|w
Hammer curl|Arms|w
Triceps pushdown|Arms|w
Skull crusher|Arms|w
Hanging leg raise|Core|r
Russian twist|Core|r
Ab wheel|Core|r
Kettlebell swing|Full body|w
Farmer carry|Full body|s
Clean and press|Full body|w`.split('\n').map(l => { const [name, group, type] = l.split('|'); return { name, group, type }; });

// Home programs: name, what is needed, then exercise, sets, reps (or seconds)
const ROUTINES = [
  ["Start here, 12 minutes", "Beginner. No equipment, no jumping.", [["March in place", 1, 60], ["Chair squat", 2, 10], ["Wall push up", 2, 10], ["Glute bridge", 2, 12], ["Bird dog", 2, 10], ["Cat cow", 1, 40]]],
  ["Full body at home", "No equipment.", [["Bodyweight squat", 3, 15], ["Push up", 3, 10], ["Lunge", 3, 12], ["Superman", 3, 12], ["Plank", 3, 40]]],
  ["Legs and glutes", "You need a sofa and a stair.", [["Bodyweight squat", 3, 15], ["Bulgarian split squat", 3, 10], ["Step up", 3, 12], ["Glute bridge", 3, 15], ["Donkey kick", 3, 12], ["Calf raise", 3, 20]]],
  ["Chest, shoulders and arms", "You need a steady chair and two water bottles.", [["Push up", 3, 10], ["Incline push up", 3, 10], ["Bottle shoulder press", 3, 12], ["Chair dip", 3, 10], ["Bottle lateral raise", 3, 12], ["Overhead triceps extension", 2, 12]]],
  ["Back and arms", "You need a backpack with books and two water bottles.", [["Backpack row", 4, 12], ["Superman", 3, 12], ["Bird dog", 3, 12], ["Backpack deadlift", 3, 12], ["Bottle curl", 3, 12]]],
  ["Abs", "No equipment.", [["Dead bug", 3, 12], ["Bicycle crunch", 3, 20], ["Leg raise", 3, 10], ["Side plank", 2, 30], ["Plank", 3, 40]]],
  ["Fat burner", "No equipment, with jumping.", [["Jumping jack", 3, 40], ["High knees", 3, 30], ["Squat jump", 3, 10], ["Mountain climber", 3, 20], ["Shadow boxing", 3, 40], ["Burpee", 2, 8]]],
  ["Stretch and relax", "No equipment.", [["Cat cow", 2, 40], ["Child's pose", 2, 40], ["Cobra stretch", 2, 30], ["Hip flexor stretch", 2, 40], ["Seated forward fold", 2, 40]]],
].map(([name, need, ex], i) => ({ id: 'h' + i, name, need, ex: ex.map(([n, s, r]) => ({ name: n, sets: s, reps: r })) }));

// Cardio: name | MET (rounded values in the range of the Compendium of Physical Activities)
const CARDIO = `Walking, easy|3
Walking, brisk|4.3
Running, easy (8 km/h)|8.3
Running, steady (10 km/h)|9.8
Running, fast (12 km/h)|11.8
Cycling, easy|5.8
Cycling, steady|8
Swimming laps, easy|5.8
Swimming laps, hard|9.8
Skipping rope|11
Home cardio|8
Stairs at home|8
Football|7
Basketball|6.5
Tennis|7.3
Padel|6
Hiking|6
Yoga|2.5
Pilates|3
Dancing|5`.split('\n').map(l => { const [name, m] = l.split('|'); return { name, met: +m }; });

// Words people type that differ from the names in foods.csv
const SYN = { yoghurt: 'yogurt', aubergine: 'eggplant', courgette: 'zucchini', prawn: 'shrimp', mince: 'ground', maize: 'corn', chips: 'fries', kabsa: 'machboos', majboos: 'machboos', garbanzo: 'chickpea', chickpea: 'garbanzo', coke: 'cola', pepsi: 'cola', omelette: 'omelet', labaneh: 'labneh', roti: 'chapati', porridge: 'oatmeal', crisps: 'potato chips', ketchup: 'catsup' };
