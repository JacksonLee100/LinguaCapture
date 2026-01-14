
import { GoogleGenAI, Type } from "@google/genai";

const getAI = () => new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export interface PhraseInsights {
  term: string;
  pronunciation: string;
  translation: string;
  grammarBreakdown: {
    part: string;
    explanation: string;
  }[];
  examples: {
    phrase: string;
    translation: string;
  }[];
  culturalContext: string;
  synonyms: string[];
}

export const getPhraseInsights = async (phrase: string, targetLanguage: string): Promise<PhraseInsights> => {
  const ai = getAI();
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Analyze this foreign language phrase: "${phrase}". 
    Provide the analysis translated into ${targetLanguage}. 
    Provide grammatical breakdown, pronunciation, a clear primary translation in ${targetLanguage}, cultural context, and common usage examples.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          term: { type: Type.STRING },
          pronunciation: { type: Type.STRING },
          translation: { type: Type.STRING, description: `The primary translation in ${targetLanguage}` },
          grammarBreakdown: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                part: { type: Type.STRING },
                explanation: { type: Type.STRING }
              },
              required: ["part", "explanation"]
            }
          },
          examples: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                phrase: { type: Type.STRING },
                translation: { type: Type.STRING, description: `The translation of the example in ${targetLanguage}` }
              },
              required: ["phrase", "translation"]
            }
          },
          culturalContext: { type: Type.STRING },
          synonyms: { type: Type.ARRAY, items: { type: Type.STRING } }
        },
        required: ["term", "pronunciation", "translation", "grammarBreakdown", "examples", "culturalContext", "synonyms"]
      }
    }
  });

  try {
    return JSON.parse(response.text);
  } catch (e) {
    console.error("Failed to parse AI response", e);
    throw e;
  }
};
