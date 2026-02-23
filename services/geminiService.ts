
import { GoogleGenAI, Type, GenerateContentResponse } from "@google/genai";
import { AnalysisResult, AnalysisVerdict } from "../types";

/**
 * Utility to execute a function with exponential backoff retries.
 * Useful for handling temporary 503 (Overloaded) or 429 (Rate Limit) errors.
 */
async function withRetry<T>(
  fn: () => Promise<T>,
  retries = 3,
  delay = 2000
): Promise<T> {
  try {
    return await fn();
  } catch (error: any) {
    const isRetryable = 
      error.message?.includes('503') || 
      error.message?.includes('overloaded') || 
      error.message?.includes('429');

    if (retries > 0 && isRetryable) {
      console.warn(`Model overloaded or rate limited. Retrying in ${delay}ms... (${retries} retries left)`);
      await new Promise(resolve => setTimeout(resolve, delay));
      return withRetry(fn, retries - 1, delay * 2);
    }
    throw error;
  }
}

export const analyzeMedia = async (
  base64Data: string,
  mimeType: string,
  fileName: string
): Promise<AnalysisResult> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  
  // Using gemini-3-flash-preview for speed and efficiency
  const modelName = 'gemini-3-flash-preview';

  const systemInstruction = `
    You are a world-class AI forensic expert specializing in SynthID watermark technology.
    Your task is to analyze the provided media (image or video) to detect if it was created or edited by AI, specifically looking for SynthID signatures.

    CRITICAL INSTRUCTIONS:
    1. Provide a concise description of the media content (what is in the image or video).
    2. Check for SynthID watermarks (invisible digital signatures).
    3. Identify if the content was fully GENERATED or partially EDITED by AI.
    4. For videos, provide precise timestamp ranges for AI-affected segments (visual or audio).
    5. If no SynthID is found, clearly state "No AI watermark detected".

    You must return a valid JSON response matching the schema provided. Do not include markdown formatting like \`\`\`json.
  `;

  const prompt = mimeType.startsWith('video/')
    ? "Analyze this video for SynthID watermarks and AI-generated elements. Scan for structural synthetic patterns. Break down segments with timestamps if detected."
    : "Analyze this image for SynthID watermarks and AI-generated elements. Determine if it was created or edited by AI.";

  return withRetry(async () => {
    try {
      const response = await ai.models.generateContent({
        model: modelName,
        contents: {
          parts: [
            { inlineData: { data: base64Data, mimeType } },
            { text: prompt }
          ]
        },
        config: {
          systemInstruction,
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              verdict: {
                type: Type.STRING,
                description: "The primary verdict: 'CREATED_BY_AI', 'EDITED_BY_AI', 'NO_WATERMARK', or 'UNCERTAIN'.",
              },
              summary: {
                type: Type.STRING,
                description: "A 1-sentence headline verdict.",
              },
              mediaDescription: {
                type: Type.STRING,
                description: "A concise description of the media content.",
              },
              details: {
                type: Type.STRING,
                description: "Detailed explanation of findings.",
              },
              confidenceScore: {
                type: Type.NUMBER,
                description: "Value between 0 and 1 representing model confidence.",
              },
              segments: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    startTime: { type: Type.STRING },
                    endTime: { type: Type.STRING },
                    type: { type: Type.STRING, description: "'visual', 'audio', or 'both'" },
                    description: { type: Type.STRING }
                  },
                  required: ["startTime", "endTime", "type", "description"]
                }
              }
            },
            required: ["verdict", "summary", "details", "confidenceScore", "mediaDescription"]
          }
        }
      });

      const text = response.text;
      if (!text) {
        throw new Error("The AI model returned an empty response. This might be due to safety filters.");
      }

      return JSON.parse(text) as AnalysisResult;
    } catch (error: any) {
      console.error("Internal Gemini Error:", error);
      
      // Map complex error objects to user-friendly strings
      if (error.message?.includes('503') || error.message?.includes('overloaded')) {
        throw new Error("The AI server is currently busy. We're retrying, but it might take a moment. Please click 'Try Again'.");
      }
      if (error.message?.includes('429')) {
        throw new Error("Too many requests. Please wait a few seconds.");
      }
      
      // If it's a JSON string error from the server, try to parse the message
      try {
        const parsed = JSON.parse(error.message);
        if (parsed.error && parsed.error.message) {
          throw new Error(parsed.error.message);
        }
      } catch (e) {
        // Not a JSON error, proceed with original error
      }

      throw error;
    }
  });
};
