import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);

export async function analyzeTransactions(transactions: any[]) {
  const model = genAI.getGenerativeModel({ model: "gemini-pro" });

  const prompt = `Analyze these bank transactions and find recurring subscriptions.
  
  Transactions: ${JSON.stringify(transactions)}
  
  Return ONLY valid JSON array: [{"name": "Netflix", "amount": 15.99, "frequency": "monthly"}]`;

  const result = await model.generateContent(prompt);
  const text = result.response.text();
  const jsonMatch = text.match(/\[[\s\S]*\]/);
  return jsonMatch ? JSON.parse(jsonMatch[0]) : [];
}