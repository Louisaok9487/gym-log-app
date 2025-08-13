import { GoogleGenAI, Type } from "@google/genai";
import { type ExerciseSuggestion } from '../types';

// This file assumes that process.env.API_KEY is available in the execution environment.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

// Define the schema for a single exercise suggestion for structured output.
const exerciseSchema = {
  type: Type.OBJECT,
  properties: {
    name: {
      type: Type.STRING,
      description: 'The common name of the gym exercise. Should be concise.'
    },
    description: {
      type: Type.STRING,
      description: 'A brief, 1-sentence description of how to perform the exercise.'
    }
  },
  required: ['name', 'description'],
};

// Define the schema for the overall response from the API.
const responseSchema = {
    type: Type.ARRAY,
    items: exerciseSchema,
};

/**
 * Gets exercise suggestions from the Gemini API based on a user query.
 * @param query - The user's natural language description of an exercise.
 * @param muscleGroup - The muscle group to provide context for the search.
 * @returns A promise that resolves to an array of exercise suggestions.
 */
export async function getAiExerciseSuggestions(query: string, muscleGroup: string): Promise<Omit<ExerciseSuggestion, 'muscleGroup'>[]> {
  try {
    const prompt = `Based on the user's description: "${query}", suggest up to 5 relevant gym exercises for the "${muscleGroup}" muscle group. Provide only the exercise name and a short description. If the description is unclear or doesn't match the muscle group, return an empty list.`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: responseSchema,
        temperature: 0.3, // Lower temperature for more predictable, factual exercise names
      },
    });

    const jsonText = response.text.trim();
    if (!jsonText) {
      return [];
    }

    // The response is a JSON string, which needs to be parsed.
    const suggestions = JSON.parse(jsonText);
    return suggestions;
    
  } catch (error) {
    console.error("Error fetching AI suggestions:", error);
    // Re-throw a more user-friendly error to be caught by the UI component.
    throw new Error("Could not get suggestions from AI. Please try again later.");
  }
}
