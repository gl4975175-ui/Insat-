import { GoogleGenAI } from "@google/genai";
import { CaptionRequest } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateCaption = async (request: CaptionRequest): Promise<string> => {
  const prompt = `
    Act as a world-class social media copywriter. Create a ${request.platform} caption based on the following details:
    
    **Context:**
    - Content Type: ${request.contentType}
    - Tone: ${request.tone}
    - Target Audience: ${request.targetAudience}
    - Goal: ${request.goal}
    
    **Content Details:**
    - Product/Service: ${request.productName}
    - Key Message: ${request.keyMessage}
    - Unique Angle: ${request.uniqueAngle}
    - Call-to-Action: ${request.callToAction}
    
    **Requirements:**
    - Length: ${request.length}
    - Use Emojis: ${request.useEmojis ? 'Yes (3-4 relevant emojis)' : 'No'}
    - Include Question: ${request.includeQuestions ? 'Yes' : 'No'}
    - Hashtag Strategy: ${request.hashtagStrategy}

    Output ONLY the caption text followed by the hashtags. Do not include any conversational filler or "Here is your caption:" text.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    
    return response.text || "Failed to generate caption. Please try again.";
  } catch (error) {
    console.error("Error generating caption:", error);
    return "An error occurred while generating the caption. Please check your API key and try again.";
  }
};