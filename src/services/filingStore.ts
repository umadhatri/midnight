import { FullComplianceProofResult } from './proofService.js';

export interface FilingDispatchRecord {
  id: string;
  organizationName: string;
  submittedBy: string;
  timestamp: string;
  status: 'pending' | 'verified' | 'rejected' | 'flagged';
  proofResult: FullComplianceProofResult;
  notes?: string;
}

// Initial pre-loaded filings for Regulator Audit Inbox demo
const INITIAL_FILINGS: FilingDispatchRecord[] = [
  {
    id: 'FIL-2026-0091',
    organizationName: 'PayCorp Global Inc.',
    submittedBy: 'Alice Vance (Compliance Lead)',
    timestamp: new Date(Date.now() - 1000 * 60 * 45).toISOString(),
    status: 'pending',
    notes: 'Q2 2026 Monthly Statutory Compliance Proof Submission',
    proofResult: {
      submissionId: 'SUB-PAYCORP-Q2',
      organizationName: 'PayCorp Global Inc.',
      timestamp: new Date(Date.now() - 1000 * 60 * 45).toISOString(),
      overallCompliant: true,
      proofs: {
        spendingRatio: {
          circuitId: 'proveSpendingRatio',
          title: 'Spending Ratio Compliance',
          claim: 'Spending ratio verified at 84%',
          subtext: '84% of total expenditures met compliance requirements.',
          verified: true,
          timestamp: new Date(Date.now() - 1000 * 60 * 45).toISOString(),
          contractAddress: '0x0000000000000000000000000000000000000000000000000000000000000000',
          txHash: 'tx_spending_0x94827104bca910d83',
          blockNumber: 1048590,
          proofData: {
            circuit: 'proveSpendingRatio(Uint<64>, Uint<64>, Uint<64>): Boolean',
            publicOutput: { lastSpendingRatio: 84, isCompliant: true },
            zkProofHash: 'zkp_0x8f2c9e71a43b10294d7e6c51b3a2901c',
            verifierKeyHash: '0x8f2c9e71a43b10294d7e6c51b3a2901c',
          },
        },
        revenueRange: {
          circuitId: 'proveRevenueRange',
          title: 'Revenue Range Bounds',
          claim: 'Annual revenue verified within $5M - $50M range',
          subtext: 'Revenue bounds check passed.',
          verified: true,
          timestamp: new Date(Date.now() - 1000 * 60 * 45).toISOString(),
          contractAddress: '0x0000000000000000000000000000000000000000000000000000000000000000',
          txHash: 'tx_revenue_0xa736291bce92019482',
          blockNumber: 1048591,
          proofData: {
            circuit: 'proveRevenueRange(Uint<64>, Uint<64>, Uint<64>): Boolean',
            publicOutput: { lastRevenueVerified: true },
            zkProofHash: 'zkp_0x9a3e218b76c5432101df6b5c4a3b2a19',
            verifierKeyHash: '0x9a3e218b76c5432101df6b5c4a3b2a19',
          },
        },
        cashReserves: {
          circuitId: 'proveReserves',
          title: 'Cash Reserves Requirement',
          claim: 'Liquidity cushion confirmed above $1.0M threshold',
          subtext: 'Reserves condition satisfied.',
          verified: true,
          timestamp: new Date(Date.now() - 1000 * 60 * 45).toISOString(),
          contractAddress: '0x0000000000000000000000000000000000000000000000000000000000000000',
          txHash: 'tx_reserves_0x17c89f2a0134b9d87',
          blockNumber: 1048592,
          proofData: {
            circuit: 'proveReserves(Uint<64>, Uint<64>): Boolean',
            publicOutput: { lastReservesVerified: true },
            zkProofHash: 'zkp_0x17c89f2a0134b9d87e65432100abcde9',
            verifierKeyHash: '0x17c89f2a0134b9d87e65432100abcde9',
          },
        },
      },
    },
  },
  {
    id: 'FIL-2026-0088',
    organizationName: 'Apex Capital Ltd.',
    submittedBy: 'Marcus Brody (VP Risk)',
    timestamp: new Date(Date.now() - 1000 * 60 * 360).toISOString(),
    status: 'verified',
    notes: 'Bi-weekly liquidity reserve certificate',
    proofResult: {
      submissionId: 'SUB-APEX-BW12',
      organizationName: 'Apex Capital Ltd.',
      timestamp: new Date(Date.now() - 1000 * 60 * 360).toISOString(),
      overallCompliant: true,
      proofs: {
        spendingRatio: {
          circuitId: 'proveSpendingRatio',
          title: 'Spending Ratio Compliance',
          claim: 'Spending ratio verified at 79%',
          subtext: 'Compliant expenditures meet requirement.',
          verified: true,
          timestamp: new Date(Date.now() - 1000 * 60 * 360).toISOString(),
          contractAddress: '0x0000000000000000000000000000000000000000000000000000000000000000',
          txHash: 'tx_spending_0x3328190cba192',
          blockNumber: 1048400,
          proofData: {
            circuit: 'proveSpendingRatio',
            publicOutput: { lastSpendingRatio: 79, isCompliant: true },
            zkProofHash: 'zkp_0x3328190cba192',
            verifierKeyHash: '0x8f2c9e71a43b10294d7e6c51b3a2901c',
          },
        },
        revenueRange: {
          circuitId: 'proveRevenueRange',
          title: 'Revenue Range Bounds',
          claim: 'Annual revenue verified within $5M - $50M range',
          subtext: 'Revenue bounds check passed.',
          verified: true,
          timestamp: new Date(Date.now() - 1000 * 60 * 360).toISOString(),
          contractAddress: '0x0000000000000000000000000000000000000000000000000000000000000000',
          txHash: 'tx_revenue_0x4421890f',
          blockNumber: 1048401,
          proofData: {
            circuit: 'proveRevenueRange',
            publicOutput: { lastRevenueVerified: true },
            zkProofHash: 'zkp_0x4421890f',
            verifierKeyHash: '0x9a3e218b76c5432101df6b5c4a3b2a19',
          },
        },
        cashReserves: {
          circuitId: 'proveReserves',
          title: 'Cash Reserves Requirement',
          claim: 'Liquidity cushion confirmed above $1.0M threshold',
          subtext: 'Reserves verified.',
          verified: true,
          timestamp: new Date(Date.now() - 1000 * 60 * 360).toISOString(),
          contractAddress: '0x0000000000000000000000000000000000000000000000000000000000000000',
          txHash: 'tx_reserves_0x8891204c',
          blockNumber: 1048402,
          proofData: {
            circuit: 'proveReserves',
            publicOutput: { lastReservesVerified: true },
            zkProofHash: 'zkp_0x8891204c',
            verifierKeyHash: '0x17c89f2a0134b9d87e65432100abcde9',
          },
        },
      },
    },
  },
];

let filingMemoryStore: FilingDispatchRecord[] = [...INITIAL_FILINGS];

export function getFilings(): FilingDispatchRecord[] {
  return filingMemoryStore;
}

export function dispatchFiling(
  proofResult: FullComplianceProofResult,
  submittedBy: string = 'Fintech Compliance Officer',
  notes: string = ''
): FilingDispatchRecord {
  const newFiling: FilingDispatchRecord = {
    id: `FIL-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`,
    organizationName: proofResult.organizationName,
    submittedBy,
    timestamp: new Date().toISOString(),
    status: 'pending',
    proofResult,
    notes,
  };
  filingMemoryStore = [newFiling, ...filingMemoryStore];
  return newFiling;
}

export function updateFilingStatus(id: string, status: FilingDispatchRecord['status']): boolean {
  const target = filingMemoryStore.find((f) => f.id === id);
  if (target) {
    target.status = status;
    return true;
  }
  return false;
}
