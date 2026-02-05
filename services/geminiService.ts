import { GoogleGenAI, Type } from "@google/genai";
import { SupportedPlatform, VideoMetadata } from '../types';

// NOTE: In a real-world scenario, you might use a backend scraper.
// Here we use Gemini to "analyze" the URL context or simulate metadata extraction
// for the demo experience requested.

export const analyzeUrlWithGemini = async (url: string): Promise<VideoMetadata> => {
  if (!process.env.API_KEY) {
    throw new Error("API Key is missing");
  }

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  // We ask Gemini to deduce metadata from the URL structure or known patterns.
  // Note: Gemini cannot browse the live web to scrape content in real-time without specific tools,
  // but it can identify the platform and generate a plausible title for demo purposes or
  // if the URL contains slug information.

  const prompt = `
    Analyze the following social media video URL: ${url}

    1. Identify the platform (YouTube, Instagram, Facebook, X (Twitter), TikTok, Vimeo).
    2. Extract or generate a plausible, user-friendly title based on the URL structure (e.g. if it has a slug) or return a generic "Social Media Video" title if unknown.
    3. Determine if it looks like a valid public video link.

    Return the response in JSON format.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            platform: { type: Type.STRING, enum: Object.values(SupportedPlatform) },
            title: { type: Type.STRING },
            description: { type: Type.STRING },
            isValid: { type: Type.BOOLEAN },
            author: { type: Type.STRING }
          },
          required: ['platform', 'title', 'isValid']
        }
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");

    const data = JSON.parse(text);

    if (!data.isValid) {
      throw new Error("Invalid or private URL detected");
    }

    return {
      title: data.title || "Unknown Video",
      description: data.description || "No description available",
      platform: data.platform as SupportedPlatform,
      author: data.author || "Unknown Author",
      // Use a placeholder image since we can't scrape the real one client-side easily without CORS issues
      thumbnailUrl: 'https://picsum.photos/600/340'
    };

  } catch (error) {
    console.error("Gemini Analysis Failed:", error);
    // Fallback if AI fails (e.g., quota or network)
    return {
      title: "Video Content",
      description: "Ready for download",
      platform: SupportedPlatform.Unknown,
      thumbnailUrl: 'https://picsum.photos/600/340'
    };
  }
};