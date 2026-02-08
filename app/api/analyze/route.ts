import { NextResponse } from 'next/server';
import { analyzeTransactions } from '../../../lib/ai';
import { mockTransactions } from '../../../lib/mockData';

export async function POST() {
    try {
        const subscriptions = await analyzeTransactions(mockTransactions);

        return NextResponse.json({
            success: true,
            subscriptions,
            totalMonthly: subscriptions.reduce((sum: number, sub: any) =>
                sum + (sub.amount || 0), 0
            )
        });
    } catch (error) {
        return NextResponse.json({
            success: false,
            error: 'Analysis failed'
        }, { status: 500 });
    }
}