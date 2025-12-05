import { GoogleGenAI } from "@google/genai";

const getGeminiClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("API_KEY is missing from environment");
  }
  return new GoogleGenAI({ apiKey });
};

export const analyzePhotos = async (images: string[]) => {
  try {
    const ai = getGeminiClient();
    
    // Prepare the parts: Text prompt + Image Blobs
    const parts: ({ text: string } | { inlineData: { mimeType: string; data: string } })[] = [
      {
        text: "You are a cool, edgy art critic. Analyze these photobooth pictures. 1) Give them a short, witty, Gen-Z style collective caption. 2) Rate the 'vibe' from 1-10 with a funny reason. Return as JSON: { \"caption\": string, \"rating\": string, \"reason\": string }."
      }
    ];

    // Add images (convert base64 dataURL to raw base64)
    images.forEach((img) => {
      const base64Data = img.split(',')[1];
      if (base64Data) {
        parts.push({
          inlineData: {
            mimeType: 'image/png',
            data: base64Data
          }
        });
      }
    });

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: {
        parts: parts
      },
      config: {
        responseMimeType: 'application/json'
      }
    });

    const text = response.text;
    if (!text) return null;

    return JSON.parse(text);

  } catch (error) {
    console.error("Gemini analysis failed:", error);
    return {
      caption: "Vibe check failed. You're too cool for the AI.",
      rating: "???",
      reason: "System overload."
    };
  }
};