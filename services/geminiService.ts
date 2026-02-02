
import { GoogleGenAI, Type } from "@google/genai";

// Initialize Gemini client strictly using the named parameter as per guidelines
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const geminiService = {
  getDailyAffirmation: async (currentStreak: number) => {
    try {
      // Use gemini-3-flash-preview for basic text tasks
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Generate a single, powerful, non-cliché daily affirmation for someone on a ${currentStreak}-day streak of overcoming a difficult personal habit. Keep it short, supportive, and empowering. Return only the affirmation text.`,
        config: {
          temperature: 0.8,
        }
      });
      // Correctly access .text property from GenerateContentResponse
      return response.text || "You have the strength within you to choose a better path today.";
    } catch (error) {
      console.error("Affirmation Error:", error);
      return "Every step forward is a victory in your journey to resilience.";
    }
  },

  getEmergencyGrounding: async () => {
    try {
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: "Give me a quick 30-second grounding exercise for someone experiencing a sudden intense urge to relapse into a bad habit. Focus on immediate sensory engagement.",
        config: {
          temperature: 0.7,
        }
      });
      return response.text || "Close your eyes. Focus on the feeling of your feet touching the ground. Breathe in for 4 seconds, hold for 4, exhale for 4. This urge will pass.";
    } catch (error) {
      return "Place your hands in cold water. Focus entirely on the temperature. Breathe deeply and slowly.";
    }
  },

  getHabitAdvice: async (habitName: string) => {
    try {
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Provide 3 actionable tips for managing urges related to "${habitName}". Focus on cognitive reframing and habit replacement.`,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                recipeName: { // Note: The example uses recipeName/ingredients structure in instructions, adapting for tips
                  type: Type.STRING,
                  description: 'The title of the advice.',
                },
                advice: {
                  type: Type.STRING,
                  description: 'The advice content.',
                },
              },
              required: ["recipeName", "advice"]
            }
          }
        }
      });
      // In the implementation, we use JSON.parse on response.text
      const data = JSON.parse(response.text || "[]");
      // Map back to our local format if needed or adjust properties
      return data.map((item: any) => ({
        title: item.recipeName || item.title,
        advice: item.advice
      }));
    } catch (error) {
      return [
        { title: "Pause", advice: "Wait 10 minutes before acting." },
        { title: "Reflect", advice: "Think about why you started this journey." },
        { title: "Replace", advice: "Engage in a different positive activity immediately." }
      ];
    }
  }
};
