import { NextRequest, NextResponse } from 'next/server';
import { parseFinancialCsv, SAMPLE_FINANCIAL_CSV } from '@/services/csvParser';
import { generateMidnightProofs } from '@/services/proofService';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => ({}));
    const csvData = body.csvData || SAMPLE_FINANCIAL_CSV;
    const orgName = body.orgName || 'PayCorp Inc.';

    const parsedData = parseFinancialCsv(csvData);
    const proofResult = await generateMidnightProofs(parsedData, orgName);

    return NextResponse.json({
      success: true,
      parsedMetrics: {
        compliantAmount: parsedData.compliantAmount.toString(),
        totalAmount: parsedData.totalAmount.toString(),
        spendingRatioPct: parsedData.spendingRatioPct,
        revenueAmount: parsedData.revenueAmount.toString(),
        reservesAmount: parsedData.reservesAmount.toString(),
        validRows: parsedData.validRows,
      },
      proofResult,
    });
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : 'Failed to generate Midnight compliance proof',
      },
      { status: 500 }
    );
  }
}
