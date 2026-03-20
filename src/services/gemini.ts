import { GoogleGenAI, Type } from "@google/genai";
import { Region, Resource, Recommendation, OutbreakPrediction } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export async function getAIRecommendations(
  region: Region,
  resources: Resource[]
): Promise<Recommendation[]> {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Analyze the following health data and provide 3-4 specific preventative recommendations.
      
      Region: ${region.name}
      Risk Score: ${region.riskScore}/100
      Trend: ${region.trend}
      Pathogens: ${JSON.stringify(region.pathogens)}
      Resources: ${JSON.stringify(resources)}`,
      config: {
        systemInstruction: "You are EpiSense AI, a public health expert. Provide structured, high-confidence recommendations for health agencies. Focus on vaccination, travel, testing, and resource deployment.",
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              type: { type: Type.STRING, enum: ["vaccination", "travel", "testing", "resource"] },
              title: { type: Type.STRING },
              description: { type: Type.STRING },
              confidence: { type: Type.NUMBER },
              impact: { type: Type.STRING, enum: ["high", "medium", "low"] }
            },
            required: ["id", "type", "title", "description", "confidence", "impact"]
          }
        }
      }
    });

    return JSON.parse(response.text || "[]");
  } catch (error) {
    console.error("AI Recommendation Error:", error);
    return [];
  }
}

export async function getOutbreakPrediction(
  region: Region
): Promise<OutbreakPrediction[]> {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Predict potential outbreaks for the following region based on environmental and pathogen data.
      
      Region: ${region.name}
      Environmental Data: ${JSON.stringify(region.environmental)}
      Current Pathogens: ${JSON.stringify(region.pathogens)}
      
      Provide predictions for 2-3 pathogens. Include heatmap points (lat/lng/intensity) centered around ${region.coordinates[0]}, ${region.coordinates[1]} with small variations.`,
      config: {
        systemInstruction: "You are EpiSense AI. Predict outbreaks using climate, density, and travel patterns. Return structured data including heatmap coordinates for visualization.",
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              pathogenName: { type: Type.STRING },
              probability: { type: Type.NUMBER },
              estimatedPeakDate: { type: Type.STRING },
              projectedCases: { type: Type.NUMBER },
              riskFactors: { type: Type.ARRAY, items: { type: Type.STRING } },
              heatmapPoints: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    lat: { type: Type.NUMBER },
                    lng: { type: Type.NUMBER },
                    intensity: { type: Type.NUMBER }
                  },
                  required: ["lat", "lng", "intensity"]
                }
              },
              historicalData: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    date: { type: Type.STRING },
                    cases: { type: Type.NUMBER }
                  },
                  required: ["date", "cases"]
                }
              }
            },
            required: ["pathogenName", "probability", "estimatedPeakDate", "projectedCases", "riskFactors", "heatmapPoints"]
          }
        }
      }
    });

    return JSON.parse(response.text || "[]");
  } catch (error) {
    console.error("AI Prediction Error:", error);
    return [];
  }
}
