
import { GoogleGenAI, Type } from "@google/genai";
import { NutritionData, HealthScoreResult } from "../types";

const API_KEY = process.env.API_KEY || "";

export const analyzeFood = async (
  params: {
    manualData?: NutritionData;
    imageUri?: string;
    searchQuery?: string;
  }
): Promise<HealthScoreResult> => {
  const ai = new GoogleGenAI({ apiKey: API_KEY });

  const { manualData, imageUri, searchQuery } = params;

  const prompt = `
    Analyze the following food item using ARCHEtype-BASED SCORING.
    
    Data Source:
    ${searchQuery ? `Food: "${searchQuery}"` : ""}
    ${manualData ? `Macros provided: ${JSON.stringify(manualData)}` : ""}
    ${imageUri ? "Analyze the attached nutrition label." : ""}
    
    SCORING ENGINE RULES:
    1. Identify Archetype (e.g. Protein Source, Micronutrient Powerhouse).
    2. Context-Aware Weighting: Grade the food based on its intended role. High-protein foods are not penalized for low fiber.
    3. Exhaustive Micronutrient Analysis: You MUST evaluate every single nutrient listed below.
       If the amount is known/significant, provide a score (0-100) representing its contribution to RDA.
       If the amount is unknown or not reported in standard databases for this food, return null for the score.

    LIST OF NUTRIENTS TO EVALUATE:
    Vitamins: A (Retinol/Carotenoids), C (Ascorbic acid), D (D2/D3), E (Tocopherols), K (K1/K2), B1 (Thiamin), B2 (Riboflavin), B3 (Niacin), B5 (Pantothenic acid), B6 (Pyridoxine), B7 (Biotin), B9 (Folate), B12 (Cobalamin), Choline.
    Minerals: Calcium, Sulfur, Phosphorus, Magnesium, Sodium, Potassium, Iron, Zinc.

    Return the category in a catchy 2-3 word phrase.
  `;

  const contents: any = { parts: [] };
  if (imageUri) {
    const base64Data = imageUri.split(',')[1];
    contents.parts.push({
      inlineData: {
        mimeType: 'image/jpeg',
        data: base64Data
      }
    });
  }
  contents.parts.push({ text: prompt });

  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: contents,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          overallScore: { type: Type.NUMBER },
          satietyScore: { type: Type.NUMBER },
          proteinScore: { type: Type.NUMBER },
          fiberScore: { type: Type.NUMBER },
          micronutrientScore: { type: Type.NUMBER },
          category: { type: Type.STRING },
          vitamins: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                name: { type: Type.STRING },
                score: { type: Type.NUMBER, nullable: true }
              },
              required: ["name"]
            }
          },
          foodName: { type: Type.STRING },
          summary: { type: Type.STRING },
          scientificBacking: { type: Type.STRING },
          pros: { type: Type.ARRAY, items: { type: Type.STRING } },
          cons: { type: Type.ARRAY, items: { type: Type.STRING } },
          citations: { type: Type.ARRAY, items: { type: Type.STRING } }
        },
        required: ["overallScore", "satietyScore", "proteinScore", "fiberScore", "micronutrientScore", "vitamins", "summary", "scientificBacking", "pros", "cons", "citations", "category"]
      }
    }
  });

  const text = response.text;
  if (!text) throw new Error("No response from AI");
  
  return JSON.parse(text) as HealthScoreResult;
};
