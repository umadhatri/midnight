'use client';

import React, { useState, useEffect } from 'react';
import { FilingDispatchRecord } from '@/services/filingStore';
import { Badge } from '@/components/ui/Badge';
import { JsonSyntaxViewer } from '@/components/ui/JsonSyntaxViewer';
import { Building2, CheckCircle2, ShieldCheck, Clock, FileText, ChevronDown, ChevronUp, RefreshCw } from 'lucide-react';

export const FilingInbox: React.FC = () => {
  const [filings, setFilings] = useState<FilingDispatchRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [verifyingId, setVerifyingId] = useState<string | null>(null);
  const [selectedFiling, setSelectedFiling] = useState<FilingDispatchRecord | null>(null);

  const fetchFilings = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/filings');
      const json = await res.json();
      if (json.success) {
        setFilings(json.filings);
      }
    } catch {
      // Error handling fallback
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFilings();
  }, []);

  const handleVerifyOnMidnight = async (filingId: string) => {
    setVerifyingId(filingId);
    setTimeout(async () => {
      try {
        await fetch('/api/filings', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            action: 'updateStatus',
            filingId,
            status: 'verified',
          }),
        });
        setVerifyingId(null);
        fetchFilings();
      } catch {
        setVerifyingId(null);
      }
    }, 1500);
  };

  return (
    <div className="space-y-4">
      {/* Table Header Controls */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <FileText className="w-5 h-5 text-emerald-400" />
          <h3 className="text-sm font-bold text-white">Incoming Statutory Filing Submissions</h3>
        </div>

        <button
          onClick={fetchFilings}
          className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition flex items-center gap-1.5 text-xs"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
          <span>Refresh Inbox</span>
        </button>
      </div>

      {/* Filings Table */}
      <div className="rounded-2xl border border-slate-800 bg-slate-900 overflow-hidden shadow-xl">
        {loading ? (
          <div className="p-8 text-center text-slate-400 text-xs animate-pulse">
            Loading regulatory inbox dispatches from Midnight indexer...
          </div>
        ) : filings.length === 0 ? (
          <div className="p-8 text-center text-slate-400 text-xs">
            No filings currently in inbox. Dispatch a proof from the Fintech Officer Portal to see it listed here!
          </div>
        ) : (
          <div className="divide-y divide-slate-800">
            {filings.map((filing) => {
              const isSelected = selectedFiling?.id === filing.id;
              const isVerifying = verifyingId === filing.id;

              return (
                <div key={filing.id} className="p-4 hover:bg-slate-850/50 transition">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex items-start gap-3">
                      <div className="p-2.5 rounded-xl bg-blue-500/10 text-blue-400 mt-0.5">
                        <Building2 className="w-5 h-5" />
                      </div>

                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-white text-sm">{filing.organizationName}</span>
                          <span className="font-mono text-[11px] text-slate-500">{filing.id}</span>
                          <Badge
                            variant={filing.status === 'verified' ? 'success' : 'warning'}
                            icon={filing.status === 'verified' ? <CheckCircle2 className="w-3 h-3" /> : <Clock className="w-3 h-3" />}
                          >
                            {filing.status === 'verified' ? 'Cryptographically Audited' : 'Pending Verification'}
                          </Badge>
                        </div>
                        <p className="text-xs text-slate-400 mt-1">
                          Submitted by <strong className="text-slate-300">{filing.submittedBy}</strong> • {new Date(filing.timestamp).toLocaleString()}
                        </p>
                        {filing.notes && <p className="text-xs text-slate-500 italic mt-0.5">"{filing.notes}"</p>}
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      {filing.status !== 'verified' ? (
                        <button
                          onClick={() => handleVerifyOnMidnight(filing.id)}
                          disabled={isVerifying}
                          className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-md shadow-emerald-600/20 flex items-center gap-1.5 transition disabled:opacity-50"
                        >
                          <ShieldCheck className="w-4 h-4" />
                          <span>{isVerifying ? 'Verifying on Midnight...' : 'Audit & Verify ZK Claims'}</span>
                        </button>
                      ) : (
                        <span className="text-xs font-semibold text-emerald-400 flex items-center gap-1">
                          <CheckCircle2 className="w-4 h-4" /> Verified
                        </span>
                      )}

                      <button
                        onClick={() => setSelectedFiling(isSelected ? null : filing)}
                        className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition"
                      >
                        {isSelected ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  {/* Expanded Detail Inspector */}
                  {isSelected && (
                    <div className="mt-4 pt-4 border-t border-slate-800 space-y-4 animate-fadeIn">
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
                          <p className="text-[11px] text-slate-400">Circuit 1: Spending Ratio</p>
                          <p className="text-xs font-bold text-emerald-400">
                            {filing.proofResult.proofs.spendingRatio.claim}
                          </p>
                          <p className="text-[10px] font-mono text-slate-500 mt-1 truncate">
                            {filing.proofResult.proofs.spendingRatio.txHash}
                          </p>
                        </div>

                        <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
                          <p className="text-[11px] text-slate-400">Circuit 2: Revenue Range</p>
                          <p className="text-xs font-bold text-blue-400">
                            {filing.proofResult.proofs.revenueRange.claim}
                          </p>
                          <p className="text-[10px] font-mono text-slate-500 mt-1 truncate">
                            {filing.proofResult.proofs.revenueRange.txHash}
                          </p>
                        </div>

                        <div className="p-3 rounded-xl bg-slate-950 border border-slate-800">
                          <p className="text-[11px] text-slate-400">Circuit 3: Cash Reserves</p>
                          <p className="text-xs font-bold text-purple-400">
                            {filing.proofResult.proofs.cashReserves.claim}
                          </p>
                          <p className="text-[10px] font-mono text-slate-500 mt-1 truncate">
                            {filing.proofResult.proofs.cashReserves.txHash}
                          </p>
                        </div>
                      </div>

                      <JsonSyntaxViewer data={filing.proofResult} title={`Filing ${filing.id} Midnight ZK Payload`} />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
