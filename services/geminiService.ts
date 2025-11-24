import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const getGeminiResponse = async (prompt: string): Promise<string> => {
  if (!apiKey) {
    return "API Key not found. Please ensure the environment variable is set.";
  }

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        systemInstruction: "You are the AI assistant for a smart electric car called 'Nebula'. You are helpful, concise, and focused on driving, navigation, vehicle maintenance, and entertainment. Keep responses short (under 50 words) suitable for a driver to read quickly.",
      }
    });
    return response.text || "I'm having trouble connecting to the network.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "System offline. Please try again later.";
  }
};
