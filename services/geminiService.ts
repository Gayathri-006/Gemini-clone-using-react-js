
import { GoogleGenAI, GenerateContentResponse, Type } from "@google/genai";
import { Message, Role } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export class GeminiService {
  /**
   * Sends a message to Gemini including the conversation history.
   * This ensures each session maintains its own context.
   */
  async sendMessage(text: string, history: Message[]): Promise<string> {
    try {
      // Map our internal Message format to the Gemini API format
      const contents = history.map(msg => ({
        role: msg.role === Role.USER ? 'user' : 'model',
        parts: [{ text: msg.content }]
      }));

      // Add the latest user message
      contents.push({
        role: 'user',
        parts: [{ text: text }]
      });

      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: contents,
        config: {
          systemInstruction: "You are Gemini, a highly capable AI assistant. Provide clear, accurate, and professional responses. Use Markdown for formatting. Be concise but helpful.",
          temperature: 0.7,
        },
      });

      return response.text || "I'm sorry, I couldn't generate a response.";
    } catch (error: any) {
      console.error("Gemini API Error:", error);
      if (error.message?.includes('API_KEY')) {
        throw new Error("Invalid or missing API Key.");
      }
      throw new Error(error.message || "Failed to communicate with AI");
    }
  }
}

export const geminiService = new GeminiService();
