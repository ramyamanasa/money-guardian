export const mockTransactions = [
    { date: "2026-01-15", merchant: "Netflix", amount: -15.99 },
    { date: "2026-01-10", merchant: "Spotify", amount: -10.99 },
    { date: "2025-12-15", merchant: "Netflix", amount: -15.99 },
    { date: "2026-01-20", merchant: "Adobe", amount: -54.99 },
];

export const mockReceipts = [
    {
        merchant: "Amazon",
        item: "AirPods Pro",
        purchaseDate: "2026-01-15",
        pricePaid: 249,
        currentPrice: 199,
        status: "Price dropped $50"
    },
    {
        merchant: "Uber Eats",
        orderNumber: "ORD-847392",
        orderDate: "2026-02-05 7:30 PM",
        promisedDelivery: "8:00 PM",
        actualDelivery: "8:47 PM",
        amount: 38.42,
        status: "47 minutes late"
    },
    {
        merchant: "Target",
        item: "Headphones",
        purchaseDate: "2026-01-28",
        pricePaid: 89.99,
        currentPrice: 69.99,
        status: "Price dropped $20"
    }
];