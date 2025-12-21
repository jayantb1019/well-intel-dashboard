import { GoogleGenAI, Type } from "@google/genai";
import { WellData } from '../types';

const MODEL_NAME = 'gemini-3-flash-preview';

export const parseWellReport = async (fileName: string): Promise<WellData | null> => {
  if (!process.env.API_KEY) {
    console.error("API Key is missing.");
    return null;
  }

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  try {
    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: `Generate a realistic structured Well Completion Data object for a well named "${fileName}". 
      Ensure the data is technically plausible for the petroleum industry. 
      Include metadata, a petroleum system summary, a drilling curve (day vs depth), daily logs (at least 5 entries), and logging runs.
      The well depth should be between 8,000 and 18,000 ft.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            metadata: {
              type: Type.OBJECT,
              properties: {
                id: { type: Type.STRING },
                name: { type: Type.STRING },
                operator: { type: Type.STRING },
                field: { type: Type.STRING },
                basin: { type: Type.STRING },
                basinType: { type: Type.STRING },
                spudDate: { type: Type.STRING },
                completionDate: { type: Type.STRING },
                td: { type: Type.NUMBER },
                waterDepth: { type: Type.NUMBER },
                status: { type: Type.STRING, enum: ['Active', 'Suspended', 'P&A', 'Completed'] },
                targetFormation: { type: Type.STRING }
              },
              required: ['id', 'name', 'operator', 'field', 'basin', 'basinType', 'spudDate', 'completionDate', 'td', 'waterDepth', 'status', 'targetFormation']
            },
            petroleumSystem: {
              type: Type.OBJECT,
              properties: {
                sourceRock: { type: Type.STRING },
                reservoir: { type: Type.STRING },
                seal: { type: Type.STRING },
                shows: { type: Type.ARRAY, items: { type: Type.STRING } }
              }
            },
            drillingCurve: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  day: { type: Type.NUMBER },
                  depth: { type: Type.NUMBER },
                  phase: { type: Type.STRING }
                }
              }
            },
            dailyLogs: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  date: { type: Type.STRING },
                  depthStart: { type: Type.NUMBER },
                  depthEnd: { type: Type.NUMBER },
                  activity: { type: Type.STRING },
                  remarks: { type: Type.STRING },
                  npt: { type: Type.NUMBER }
                }
              }
            },
            loggingRuns: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  runNumber: { type: Type.NUMBER },
                  date: { type: Type.STRING },
                  intervalTop: { type: Type.NUMBER },
                  intervalBottom: { type: Type.NUMBER },
                  tools: { type: Type.ARRAY, items: { type: Type.STRING } },
                  vendor: { type: Type.STRING }
                }
              }
            }
          }
        }
      }
    });

    return JSON.parse(response.text || '{}') as WellData;
  } catch (error) {
    console.error("Parsing Error:", error);
    return null;
  }
};

export const generateWellSummary = async (wellData: WellData): Promise<string> => {
  if (!process.env.API_KEY) {
    return "API Key is missing. Unable to generate AI summary.";
  }

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const context = `
    Well Name: ${wellData.metadata.name}
    Operator: ${wellData.metadata.operator}
    Basin: ${wellData.metadata.basin}
    Target: ${wellData.metadata.targetFormation}
    Total Depth: ${wellData.metadata.td} ft
    Status: ${wellData.metadata.status}
    
    Petroleum System Indicators:
    ${JSON.stringify(wellData.petroleumSystem)}

    Daily Logs Sample:
    ${JSON.stringify(wellData.dailyLogs)}
    
    Drilling Metrics:
    Days to TD: ${wellData.drillingCurve[wellData.drillingCurve.length - 1]?.day || 'N/A'}
  `;

  try {
    const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: `
        Act as a Senior Petroleum Engineer. Review the following extracted data from a Well Completion Report (WCR).
        
        Data:
        ${context}

        Task:
        Provide a concise Executive Summary (max 200 words) formatted in Markdown.
        Include:
        1. Operational efficiency assessment (Speed, NPT indications).
        2. Geological outcome (Success of reaching target, shows).
        3. Key risks identified during operations.
        
        Do not include generic introductions. Go straight to the point.
      `,
    });

    return response.text || "No summary generated.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Failed to generate summary. Please check API configuration.";
  }
};

export const chatWithWell = async (wellData: WellData, question: string, history: string[]): Promise<string> => {
  if (!process.env.API_KEY) {
    return "API Key is missing.";
  }

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const context = JSON.stringify(wellData);

  try {
     const response = await ai.models.generateContent({
      model: MODEL_NAME,
      contents: `
        You are an AI assistant built into a Well Completion Dashboard.
        You have access to the following parsed well data: ${context}
        
        Conversation History: ${history.join('\n')}
        
        User Question: ${question}
        
        Answer based strictly on the provided data. If the answer is not in the data, state that clearly.
        Keep answers short and technical.
      `
     });
     return response.text || "I couldn't understand that.";
  } catch (e) {
      return "Error communicating with AI.";
  }
}
