import { GoogleGenerativeAI } from "@google/generative-ai";

/**
 * Gemini API utility for Om Shree Sales Corporation
 * Handles business name generation and email subject lines
 */

const getGeminiClient = () => {
  const apiKey = process.env.NEXT_PUBLIC_GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("NEXT_PUBLIC_GEMINI_API_KEY is not defined");
  }
  return new GoogleGenerativeAI(apiKey);
};

export async function generateBusinessNames(
  industry: string, 
  keywords: string, 
  style: string, 
  language: string
) {
  const genAI = getGeminiClient();
  const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

  const prompt = `Generate 10 creative and catchy business name suggestions for a business in the ${industry} industry. 
  Keywords to incorporate: ${keywords}. 
  Brand style: ${style}. 
  Language: ${language}.
  
  For each name, provide:
  1. The name itself
  2. A short catchy tagline
  
  Format the response as a JSON array of objects with 'name' and 'tagline' keys. Do not include markdown code blocks, just the raw JSON.`;

  try {
    const result = await model.generateContent(prompt);
    const text = result.response.text();
    // Basic cleaning of potential markdown tags if Gemini ignores the instruction
    const cleanText = text.replace(/```json/g, '').replace(/```/g, '').trim();
    return JSON.parse(cleanText) as { name: string; tagline: string }[];
  } catch (error) {
    console.error("Gemini Name Generation Error:", error);
    throw new Error("Failed to generate names. Please try again.");
  }
}

export async function generateEmailSubjects(
  content: string, 
  tone: string, 
  industry: string
) {
  const genAI = getGeminiClient();
  const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

  const prompt = `Generate 8 high-performing email subject line suggestions based on the following content: "${content}".
  Tone: ${tone}.
  Industry: ${industry}.
  
  Include emoji variants for some.
  Estimate an 'openRate' (High, Medium, Low) for each based on the tone and content.
  
  Format the response as a JSON array of objects with 'subject' and 'openRate' (High/Medium/Low) keys. Do not include markdown code blocks, just the raw JSON.`;

  try {
    const result = await model.generateContent(prompt);
    const text = result.response.text();
    const cleanText = text.replace(/```json/g, '').replace(/```/g, '').trim();
    return JSON.parse(cleanText) as { subject: string; openRate: 'High' | 'Medium' | 'Low' }[];
  } catch (error) {
    console.error("Gemini Email Subject Error:", error);
    throw new Error("Failed to generate subject lines. Please try again.");
  }
}
