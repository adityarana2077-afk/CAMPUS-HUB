
import { GoogleGenAI, Type } from "@google/genai";

const API_KEY = process.env.API_KEY || "";

export const summarizeEmail = async (emailContent: string) => {
  if (!API_KEY) {
    return {
      summary: "API Key not configured. Please provide a valid Gemini API key.",
      actionItems: ["Configure API Key"],
      priority: "Medium" as const
    };
  }

  try {
    const ai = new GoogleGenAI({ apiKey: API_KEY });
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Summarize the following college email. Provide a concise summary, a list of actionable items for the student, and a priority level (High, Medium, or Low). \n\nEmail Content:\n${emailContent}`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            summary: { type: Type.STRING },
            actionItems: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            priority: {
              type: Type.STRING,
              description: "High, Medium, or Low"
            }
          },
          required: ["summary", "actionItems", "priority"]
        }
      }
    });

    const result = JSON.parse(response.text);
    return result;
  } catch (error) {
    console.error("Gemini Summarization Error:", error);
    return {
      summary: "Failed to summarize email. " + (error instanceof Error ? error.message : ""),
      actionItems: [],
      priority: "Medium" as const
    };
  }
};

export const generateStudyPlan = async (subjects: string[], goal: string) => {
  if (!API_KEY) return "API Key Required.";

  try {
    const ai = new GoogleGenAI({ apiKey: API_KEY });
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Generate a 7-day intensive academic study plan for these subjects: ${subjects.join(', ')}. The goal is: ${goal}. Format as an editorial briefing with daily objectives and focus areas. Use a sophisticated, academic tone.`,
    });
    return response.text;
  } catch (error) {
    console.error("AI Planner Error:", error);
    return "The intelligence core is offline. Manual planning required.";
  }
};
