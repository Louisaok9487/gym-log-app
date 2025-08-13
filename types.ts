
export interface LogEntry {
  id: number;
  date: string;
  exercise_name: string;
  body_part: BodyPart;
  created_at: string;
  weight: number;
}

/** The data captured from the form, before a date is added. */
export type LogEntryInput = {
  exercise_name: string;
  body_part: BodyPart;
  weight: number;
};

export interface ExerciseSuggestion {
  name: string;
  description: string;
  muscleGroup: string;
}

export type BodyPart = 'Arms' | 'Legs' | 'Chest' | 'Back' | 'Shoulders' | 'Core';

export interface MuscleGroup {
  name: string;
  bodyPart: BodyPart;
}
