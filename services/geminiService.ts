
import { GoogleGenAI } from "@google/genai";

export const generateClinicalSummary = async (notes: string) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `As a senior medical scribe, summarize the following clinical notes into a professional Discharge Summary format with sections for Diagnosis, Investigations, and Follow-up Advice. Clinical Notes: ${notes}`,
    config: {
      temperature: 0.7,
      maxOutputTokens: 1000,
    }
  });
  return response.text;
};

export const suggestDrugAlternatives = async (drugName: string) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `The drug "${drugName}" is currently out of stock. Suggest 3 common Indian brand alternatives with the same generic composition and strength. Format as a clean bulleted list.`,
  });
  return response.text;
};

export const suggestBillingHeads = async (diagnosis: string) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Based on the diagnosis: "${diagnosis}", suggest common billing heads (e.g., specific lab tests, imaging, common medications) for a hospital bill in JSON format.`,
    config: {
        responseMimeType: "application/json"
    }
  });
  return response.text;
};
