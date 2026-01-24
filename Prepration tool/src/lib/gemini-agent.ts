// lib/gemini-agent.ts
import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);

export async function getGeminiResponseStream(prompt: string): Promise<string> {
  const model = genAI.getGenerativeModel({ model: "gemini-pro" });
  const result = await model.generateContentStream(prompt);

  const textParts: string[] = [];
  for await (const chunk of result.stream) {
    if (chunk.text()) textParts.push(chunk.text());
  }

  return textParts.join("");
}