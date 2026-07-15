import { NextRequest, NextResponse } from 'next/server';
import { getFilings, dispatchFiling, updateFilingStatus } from '@/services/filingStore';

export async function GET() {
  const filings = getFilings();
  return NextResponse.json({ success: true, filings });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    if (body.action === 'dispatch') {
      const { proofResult, submittedBy, notes } = body;
      if (!proofResult) {
        return NextResponse.json({ success: false, error: 'Missing proofResult' }, { status: 400 });
      }
      const filing = dispatchFiling(proofResult, submittedBy, notes);
      return NextResponse.json({ success: true, filing });
    }

    if (body.action === 'updateStatus') {
      const { filingId, status } = body;
      const updated = updateFilingStatus(filingId, status);
      return NextResponse.json({ success: updated });
    }

    return NextResponse.json({ success: false, error: 'Invalid action' }, { status: 400 });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: error instanceof Error ? error.message : 'Filing action failed' },
      { status: 500 }
    );
  }
}
