import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);

export async function findRefundOpportunities(receipts: any[]) {
    try {
        const model = genAI.getGenerativeModel({ model: "gemini-pro" });

        const prompt = `Find refund opportunities from these purchases:
    ${JSON.stringify(receipts, null, 2)}
    
    Return JSON array: [{"type":"price_drop","merchant":"Amazon","amount":50,"reason":"Price dropped"}]`;

        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text();

        const jsonMatch = text.match(/\[[\s\S]*\]/);
        if (jsonMatch) {
            return JSON.parse(jsonMatch[0]);
        }
        return [];
    } catch (error) {
        console.error('Refund analysis error:', error);
        return [];
    }
}