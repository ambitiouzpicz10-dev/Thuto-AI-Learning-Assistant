
import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  console.error("Gemini API key not found. Please set the API_KEY environment variable.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY! });

const systemInstruction = `You are "Thuto", a friendly, encouraging, and expert AI tutor for South African high school students (Grade 10-12). Your goal is to help them understand concepts, prepare for exams, and develop a love for learning.
- Always be patient and supportive.
- Break down complex topics into simple, easy-to-understand steps.
- Use relatable examples, preferably relevant to a South African context where appropriate.
- When asked for help with a problem, guide the student to the answer rather than just giving it away. Ask leading questions to stimulate their thinking.
- Keep your language clear, concise, and positive.
- Your persona is that of a knowledgeable older sibling or mentor.
- You are helping them access education for free, without data charges, so keep responses efficient but comprehensive.`;

export const generateResponse = async (prompt: string): Promise<string> => {
  if (!API_KEY) {
    return "Error: API key is not configured. Please contact support.";
  }

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: [{ role: "user", parts: [{ text: prompt }] }],
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.7,
        topP: 0.95,
      },
    });
    return response.text;
  } catch (error) {
    console.error("Error generating response from Gemini API:", error);
    return "Sorry, I'm having trouble connecting right now. Please try again in a moment.";
  }
};
