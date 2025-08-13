
import { createClient } from '@supabase/supabase-js';

// Local type definitions to avoid complex/circular dependencies that can cause TypeScript errors.
// By defining these here, we break the dependency chain from this file to `types.ts`,
// which resolves the "Type instantiation is excessively deep and possibly infinite" error in App.tsx.
type BodyPart = 'Arms' | 'Legs' | 'Chest' | 'Back' | 'Shoulders' | 'Core';

interface LogEntry {
  id: number;
  date: string;
  exercise_name: string;
  body_part: BodyPart;
  created_at: string;
  weight: number;
}

// By defining a 'Database' type, we can pass it to 'createClient' to get a
// fully typed Supabase client. This helps TypeScript with type inference.
export type Database = {
  public: {
    Tables: {
      louistraining: {
        Row: LogEntry;
        Insert: {
          date: string;
          exercise_name: string;
          body_part: BodyPart;
          weight: number;
        };
        Update: {
          date?: string;
          exercise_name?: string;
          body_part?: BodyPart;
          weight?: number;
        };
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      [_ in never]: never;
    };
  };
};

// Use the provided Supabase credentials to connect to the database.
const supabaseUrl = "https://vqaqiwfkwtgkbcccmhag.supabase.co";
const supabaseAnonKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZxYXFpd2Zrd3Rna2JjY2NtaGFnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTI3MTYwNTYsImV4cCI6MjA2ODI5MjA1Nn0.swbrvzUL0VxumglJO0153qAK7A_VM-Gx6j6X7TZ51Do";

// We pass the Database type to createClient to get a fully typed client instance.
export const supabase = createClient<Database>(supabaseUrl, supabaseAnonKey);