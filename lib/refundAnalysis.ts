import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);

export async function findRefundOpportunities(receipts: any[]) {
    const refunds = [];

    for (const receipt of receipts) {
        // Price drop detection
        if (receipt.pricePaid && receipt.currentPrice && receipt.pricePaid > receipt.currentPrice) {
            refunds.push({
                type: "price_drop",
                merchant: receipt.merchant,
                item: receipt.item,
                amount: receipt.pricePaid - receipt.currentPrice,
                reason: `Price dropped from $${receipt.pricePaid} to $${receipt.currentPrice}`
            });
        }

        // Late delivery detection
        if (receipt.status && receipt.status.includes("late")) {
            refunds.push({
                type: "late_delivery",
                merchant: receipt.merchant,
                amount: receipt.amount,
                reason: receipt.status
            });
        }
    }

    return refunds;
}