// server/ai/gemini.js

import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.GEMINI_API_KEY;

// Create Gemini client only when an API key exists.
const ai = apiKey
  ? new GoogleGenAI({
      apiKey
    })
  : null;

/**
 * Sends a prompt to Gemini and converts the response into JSON.
 */
export async function askGemini(prompt) {
  if (!ai) {
    throw new Error("GEMINI_API_KEY is missing.");
  }

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: prompt,
    config: {
      responseMimeType: "application/json"
    }
  });

  const text = response.text;

  if (!text) {
    throw new Error("Gemini returned an empty response.");
  }

  try {
    return JSON.parse(text);
  } catch (error) {
    console.error("Gemini JSON parsing failed.");
    console.error("Gemini response:", text);

    throw new Error("Gemini returned invalid JSON.");
  }
}