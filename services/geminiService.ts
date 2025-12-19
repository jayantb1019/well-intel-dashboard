import { GoogleGenAI } from "@google/genai";
import { WellData } from '../types';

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
    Days to TD: ${wellData.drillingCurve[wellData.drillingCurve.length - 1].day}
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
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
      model: 'gemini-3-flash-preview',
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