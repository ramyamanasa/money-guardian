import { NextResponse } from 'next/server';
import { findRefundOpportunities } from '../../../lib/refundAnalysis';
import { mockReceipts } from '../../../lib/mockData';

export async function POST() {
    try {
        const refunds = await findRefundOpportunities(mockReceipts);

        return NextResponse.json({
            success: true,
            refunds,
            totalRefundable: refunds.reduce((sum: number, r: any) => sum + (r.amount || 0), 0)
        });
    } catch (error) {
        return NextResponse.json({
            success: false,
            error: 'Refund analysis failed'
        }, { status: 500 });
    }
}