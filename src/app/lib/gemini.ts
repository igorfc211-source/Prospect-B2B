import { GoogleGenAI } from "@google/genai";

let geminiClient: GoogleGenAI | null = null;

export function getGeminiClient(): GoogleGenAI {
  if (!geminiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      throw new Error("GEMINI_API_KEY environment variable is required");
    }
    geminiClient = new GoogleGenAI({
      apiKey: key,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return geminiClient;
}

export async function generateContentWithRetry(
  ai: GoogleGenAI,
  params: {
    contents: any;
    config: any;
  }
) {
  const modelsToTry = [
    "gemini-3.5-flash",
    "gemini-flash-latest",
    "gemini-3.1-flash-lite"
  ];

  let lastError: any = null;

  for (const modelName of modelsToTry) {
    let retries = 2; // Try up to 2 times for each model
    for (let attempt = 1; attempt <= retries; attempt++) {
      try {
        console.log(`[Gemini API] Attempting generateContent with model="${modelName}", attempt=${attempt}...`);
        const response = await ai.models.generateContent({
          model: modelName,
          contents: params.contents,
          config: params.config,
        });
        console.log(`[Gemini API] Success using model="${modelName}"`);
        return response;
      } catch (error: any) {
        lastError = error;
        console.warn(`[Gemini API Warning] Failed with model="${modelName}", attempt=${attempt}:`, error.message || error);
        
        if (error.status === 400 || error.message?.includes("400") || error.message?.includes("INVALID_ARGUMENT")) {
          throw error;
        }

        if (attempt < retries) {
          const delay = attempt * 1000;
          await new Promise((resolve) => setTimeout(resolve, delay));
        }
      }
    }
  }

  throw lastError || new Error("Failed to generate content with all available models.");
}
