import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { getApiKey, SYSTEM_INSTRUCTION } from "../constants";

// Initialize Gemini Client
const apiKey = getApiKey();
const ai = new GoogleGenAI({ apiKey });

export const sendMessageToGemini = async (
  prompt: string,
  history: { role: string; parts: { text: string }[] }[] = []
): Promise<{ text: string; sources: { title: string; uri: string }[] }> => {
  if (!apiKey) {
    return {
      text: "Error: API Key is missing. Please configure your environment variables.",
      sources: [],
    };
  }

  try {
    // We use the flash model for speed and grounding capabilities
    const modelId = "gemini-3-flash-preview"; 

    // Construct a prompt that encourages searching specific site content first
    // We append the instruction to the user's prompt to guide the search tool
    const augmentedPrompt = `${prompt} (Prioritize finding this on site:idea2grow.com if possible, otherwise search the web)`;

    const response: GenerateContentResponse = await ai.models.generateContent({
      model: modelId,
      contents: [
        ...history, // Previous chat context
        { role: "user", parts: [{ text: augmentedPrompt }] }
      ],
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        tools: [{ googleSearch: {} }], // Enable Google Search Grounding
      },
    });

    // Extract text
    const text = response.text || "I couldn't find an answer to that.";
    
    // Extract sources from grounding metadata
    const candidate = response.candidates?.[0];
    const groundingChunks = candidate?.groundingMetadata?.groundingChunks || [];
    
    const sources = groundingChunks
      .filter((chunk: any) => chunk.web?.uri && chunk.web?.title)
      .map((chunk: any) => ({
        title: chunk.web.title as string,
        uri: chunk.web.uri as string,
      }));

    // Deduplicate sources based on URI
    const uniqueSources: { title: string; uri: string }[] = Array.from(
      new Map(sources.map(s => [s.uri, s])).values()
    );

    return { text, sources: uniqueSources };

  } catch (error) {
    console.error("Gemini API Error:", error);
    return {
      text: "I'm having trouble connecting to the Idea2Grow knowledge base right now. Please try again in a moment.",
      sources: [],
    };
  }
};