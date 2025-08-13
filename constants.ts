
import { type BodyPart, type MuscleGroup, type ExerciseSuggestion } from './types';

export const BODY_PARTS: BodyPart[] = ['Arms', 'Legs', 'Chest', 'Back', 'Shoulders', 'Core'];

export const BODY_PART_COLORS: Record<BodyPart, { bg: string; border: string; text: string; }> = {
  'Arms':      { bg: 'bg-orange-500/10', border: 'border-orange-500', text: 'text-orange-400' },
  'Legs':      { bg: 'bg-sky-500/10',   border: 'border-sky-500',   text: 'text-sky-400' },
  'Chest':     { bg: 'bg-red-500/10',    border: 'border-red-500',    text: 'text-red-400' },
  'Back':      { bg: 'bg-emerald-500/10', border: 'border-emerald-500', text: 'text-emerald-400' },
  'Shoulders': { bg: 'bg-purple-500/10', border: 'border-purple-500', text: 'text-purple-400' },
  'Core':      { bg: 'bg-yellow-500/10', border: 'border-yellow-500', text: 'text-yellow-400' },
};

export const MUSCLE_GROUPS: MuscleGroup[] = [
  { name: 'Biceps', bodyPart: 'Arms' },
  { name: 'Triceps', bodyPart: 'Arms' },
  { name: 'Forearms', bodyPart: 'Arms' },
  { name: 'Quads', bodyPart: 'Legs' },
  { name: 'Hamstrings', bodyPart: 'Legs' },
  { name: 'Calves', bodyPart: 'Legs' },
  { name: 'Glutes', bodyPart: 'Legs' },
  { name: 'Pectorals', bodyPart: 'Chest' },
  { name: 'Lats', bodyPart: 'Back' },
  { name: 'Traps', bodyPart: 'Back' },
  { name: 'Rhomboids', bodyPart: 'Back' },
  { name: 'Deltoids', bodyPart: 'Shoulders' },
  { name: 'Abs', bodyPart: 'Core' },
  { name: 'Obliques', bodyPart: 'Core' },
];

export const EXERCISES: ExerciseSuggestion[] = [
  // Arms
  { name: 'Dumbbell Bicep Curl', description: 'Curl dumbbells towards your shoulders, keeping elbows at your sides.', muscleGroup: 'Biceps' },
  { name: 'Hammer Curl', description: 'Similar to bicep curls, but with palms facing each other.', muscleGroup: 'Biceps' },
  { name: 'Barbell Curl', description: 'Curl a barbell towards your chest.', muscleGroup: 'Biceps' },
  { name: 'Preacher Curl', description: 'Perform bicep curls with your upper arms resting on a slanted pad.', muscleGroup: 'Biceps' },
  { name: 'Concentration Curl', description: 'A seated curl, isolating the bicep by bracing the elbow against the thigh.', muscleGroup: 'Biceps' },
  { name: 'Tricep Dips (on bench)', description: 'Lower your body using a bench, focusing on your triceps.', muscleGroup: 'Triceps' },
  { name: 'Tricep Pushdown (cable)', description: 'Push down a cable bar until your arms are fully extended.', muscleGroup: 'Triceps' },
  { name: 'Overhead Tricep Extension', description: 'Extend a dumbbell overhead by straightening your elbows.', muscleGroup: 'Triceps' },
  { name: 'Skull Crushers', description: 'Lie on a bench and lower a barbell or dumbbells towards your forehead.', muscleGroup: 'Triceps' },
  { name: 'Wrist Curls', description: 'Resting forearms on thighs, curl a weight up with your wrists.', muscleGroup: 'Forearms' },
  { name: 'Reverse Wrist Curls', description: 'Same as wrist curls, but with palms facing down.', muscleGroup: 'Forearms' },

  // Legs
  { name: 'Barbell Squat', description: 'Squat down with a barbell on your upper back.', muscleGroup: 'Quads' },
  { name: 'Goblet Squat', description: 'Hold a single dumbbell or kettlebell close to your chest while squatting.', muscleGroup: 'Quads' },
  { name: 'Leg Press', description: 'Push a weighted platform away from you with your legs.', muscleGroup: 'Quads' },
  { name: 'Lunges', description: 'Step forward and lower your hips until both knees are bent at a 90-degree angle.', muscleGroup: 'Quads' },
  { name: 'Romanian Deadlift', description: 'Hinge at your hips to lower a weight, keeping legs relatively straight.', muscleGroup: 'Hamstrings' },
  { name: 'Leg Curls', description: 'Use a machine to curl your legs towards your glutes.', muscleGroup: 'Hamstrings' },
  { name: 'Good Mornings', description: 'Hinge at the hips with a barbell on your back, keeping your back straight.', muscleGroup: 'Hamstrings' },
  { name: 'Standing Calf Raises', description: 'Raise your heels to stand on your toes, holding weights.', muscleGroup: 'Calves' },
  { name: 'Seated Calf Raises', description: 'Raise your heels using a seated calf raise machine.', muscleGroup: 'Calves' },
  { name: 'Glute Bridges', description: 'Lie on your back and lift your hips off the floor.', muscleGroup: 'Glutes' },
  { name: 'Hip Thrusts', description: 'Similar to glute bridges, but with your upper back on a bench.', muscleGroup: 'Glutes' },

  // Chest
  { name: 'Bench Press', description: 'Lower a barbell to your chest, then press it back up.', muscleGroup: 'Pectorals' },
  { name: 'Incline Bench Press', description: 'Bench press on a bench angled upwards to target the upper chest.', muscleGroup: 'Pectorals' },
  { name: 'Decline Bench Press', description: 'Bench press on a bench angled downwards to target the lower chest.', muscleGroup: 'Pectorals' },
  { name: 'Dumbbell Press', description: 'Same as bench press, but with dumbbells for greater range of motion.', muscleGroup: 'Pectorals' },
  { name: 'Push-ups', description: 'Lower your body to the floor and push back up.', muscleGroup: 'Pectorals' },
  { name: 'Dumbbell Flyes', description: 'Lower dumbbells to your sides in a wide arc.', muscleGroup: 'Pectorals' },
  { name: 'Cable Crossovers', description: 'Bring two cable handles together in front of your body.', muscleGroup: 'Pectorals' },

  // Back
  { name: 'Pull-ups', description: 'Pull your body up until your chin is over the bar.', muscleGroup: 'Lats' },
  { name: 'Lat Pulldowns', description: 'Pull a bar down to your chest using a cable machine.', muscleGroup: 'Lats' },
  { name: 'Bent-Over Rows', description: 'Pull a barbell or dumbbells towards your stomach while bent over.', muscleGroup: 'Lats' },
  { name: 'T-Bar Row', description: 'Pull a weighted T-bar towards your chest.', muscleGroup: 'Lats' },
  { name: 'Barbell Shrugs', description: 'Hold a barbell and shrug your shoulders upwards.', muscleGroup: 'Traps' },
  { name: 'Dumbbell Shrugs', description: 'Hold dumbbells and shrug your shoulders upwards.', muscleGroup: 'Traps' },
  { name: 'Face Pulls', description: 'Pull a rope attachment on a cable machine towards your face.', muscleGroup: 'Rhomboids' },
  { name: 'Seated Cable Rows', description: 'Pull a handle towards your abdomen from a seated position.', muscleGroup: 'Rhomboids' },
  
  // Shoulders
  { name: 'Overhead Press (Barbell)', description: 'Press a barbell from your shoulders to overhead.', muscleGroup: 'Deltoids' },
  { name: 'Seated Dumbbell Press', description: 'Press dumbbells overhead from a seated position.', muscleGroup: 'Deltoids' },
  { name: 'Arnold Press', description: 'A rotational dumbbell press starting with palms facing you and ending with palms facing away.', muscleGroup: 'Deltoids' },
  { name: 'Lateral Raises', description: 'Raise dumbbells out to your sides up to shoulder height.', muscleGroup: 'Deltoids' },
  { name: 'Front Raises', description: 'Raise dumbbells in front of you up to shoulder height.', muscleGroup: 'Deltoids' },
  { name: 'Upright Rows', description: 'Lift a barbell or dumbbells vertically up to your collarbone.', muscleGroup: 'Deltoids' },

  // Core
  { name: 'Crunches', description: 'Lift your upper body towards your knees.', muscleGroup: 'Abs' },
  { name: 'Plank', description: 'Hold a push-up position, keeping your body in a straight line.', muscleGroup: 'Abs' },
  { name: 'Leg Raises', description: 'Lie on your back and raise your legs towards the ceiling.', muscleGroup: 'Abs' },
  { name: 'Hanging Knee Raises', description: 'While hanging from a bar, raise your knees to your chest.', muscleGroup: 'Abs' },
  { name: 'Russian Twists', description: 'Sit on the floor and twist your torso from side to side.', muscleGroup: 'Obliques' },
  { name: 'Side Plank', description: 'Hold a plank position on one side.', muscleGroup: 'Obliques' },
];
