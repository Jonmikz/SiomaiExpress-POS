
import { GoogleGenAI } from "@google/genai";
import { Transaction, Product } from "../types";

export const getBusinessInsights = async (transactions: Transaction[], products: Product[]) => {
  if (transactions.length === 0) return "Start making sales to see AI insights!";

  try {
    // Safely check for process existence to prevent ReferenceErrors in raw browser environments
    const apiKey = typeof process !== 'undefined' ? process.env.API_KEY : '';
    
    if (!apiKey) {
      console.warn("Siomai Express: API Key not found. AI insights disabled.");
      return "Focus on customer satisfaction to drive more sales!";
    }

    const ai = new GoogleGenAI({ apiKey });
    
    const summary = {
      totalSales: transactions.reduce((acc, t) => acc + t.total, 0),
      orderCount: transactions.length,
      topProducts: products.slice(0, 3).map(p => p.name),
      recentTransactions: transactions.slice(-5).map(t => ({ total: t.total, notes: t.notes }))
    };

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `You are a business consultant for "Siomai Express". Based on this data: ${JSON.stringify(summary)}, provide a 2-sentence encouraging insight or suggestion to boost sales today. Use a friendly tone.`,
    });

    return response.text || "Keep up the great work!";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "AI insights currently unavailable. Focus on customer satisfaction!";
  }
};
