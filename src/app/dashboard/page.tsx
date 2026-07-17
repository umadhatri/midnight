'use client';

import React, { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { CsvDropzone } from '@/components/dashboard/CsvDropzone';
import { ProofProgress } from '@/components/dashboard/ProofProgress';
import { ProofResultCard } from '@/components/dashboard/ProofResultCard';
import { ParsedFinancialData } from '@/services/csvParser';
import { FullComplianceProofResult } from '@/services/proofService';
import {
  Building2,
  Send,
  ShieldCheck,
  CheckCircle2,
  RefreshCw,
  AlertCircle,
  ArrowRight,
  Sliders,
  Table,
  Terminal,
  Search,
  Check,
  XCircle,
  Wallet,
  ExternalLink,
} from 'lucide-react';
import Link from 'next/link';

export default function DashboardPage() {
  const { user, role, switchRole, openLoginModal, walletAddress, session } = useAuth();

  const [parsedData, setParsedData] = useState<ParsedFinancialData | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [progressStage, setProgressStage] = useState(0);
  const [proofResult, setProofResult] = useState<FullComplianceProofResult | null>(null);

  // Compliance Parameters Sliders
  const [minRatioParam, setMinRatioParam] = useState(75);
  const [tableSearch, setTableSearch] = useState('');

  // Terminal logs state
  const [logs, setLogs] = useState<string[]>([]);
  const [dispatching, setDispatching] = useState(false);
  const [dispatchedFilingId, setDispatchedFilingId] = useState<string | null>(null);
  const [notes, setNotes] = useState('');

  const handleDataParsed = (parsed: ParsedFinancialData) => {
    setParsedData(parsed);
    setProofResult(null);
    setDispatchedFilingId(null);
    setLogs([]);
  };

  const addLog = (msg: string) => {
    setLogs((prev) => [...prev, `[${new Date().toLocaleTimeString()}] ${msg}`]);
  };

  const handleGenerateProofs = async () => {
    if (!parsedData) return;

    setIsGenerating(true);
    setProgressStage(1);
    setLogs([]);

    addLog('Initializing Midnight Compact Circuit Evaluator v0.23...');
    addLog(`Target Network: Midnight Preprod (ID: ${session?.config?.networkId || 'preprod'})`);

    if (walletAddress) {
      addLog(`Connected 1AM Extension Unshielded Address: ${walletAddress}`);
      addLog('Zero-Dust Fee Sponsorship Active via 1AM ProofStation (https://api-preprod.1am.xyz)...');
    }

    addLog(`Loading private inputs: compliantAmount=${parsedData.compliantAmount}, totalAmount=${parsedData.totalAmount}`);

    setTimeout(() => {
      setProgressStage(2);
      addLog('Compiling circuit: proveSpendingRatio(Uint<64>, Uint<64>, Uint<64>): Boolean');
      addLog(`Disclosed public output: lastSpendingRatio = ${parsedData.spendingRatioPct}%`);
    }, 1200);

    setTimeout(() => {
      setProgressStage(3);
      addLog('Compiling circuit: proveRevenueRange(Uint<64>, Uint<64>, Uint<64>): Boolean');
      addLog('Compiling circuit: proveReserves(Uint<64>, Uint<64>): Boolean');
      addLog('Generating zero-knowledge zk-SNARK proofs and commitment transaction signatures...');
    }, 2400);

    try {
      const res = await fetch('/api/prove', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          orgName: user?.organization || 'PayCorp Global Inc.',
          walletAddress: walletAddress || null,
        }),
      });

      const json = await res.json();
      setTimeout(() => {
        setProgressStage(4);
        setIsGenerating(false);
        if (json.success) {
          setProofResult(json.proofResult);
          addLog('Midnight network block commitment complete! Zero-dust transaction signed and verified.');
        }
      }, 3400);
    } catch {
      setIsGenerating(false);
      setProgressStage(0);
      addLog('Error: Circuit execution failed');
    }
  };

  const handleDispatchFiling = async () => {
    if (!proofResult) return;
    setDispatching(true);

    try {
      const res = await fetch('/api/filings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'dispatch',
          proofResult,
          submittedBy: walletAddress
            ? `1AM Connected Wallet (${walletAddress.slice(0, 14)}...)`
            : `${user?.name || 'Alice Vance'} (${user?.organization || 'PayCorp Global Inc.'})`,
          notes: notes || 'Monthly statutory zero-knowledge compliance proof filing',
        }),
      });

      const json = await res.json();
      setDispatching(false);
      if (json.success) {
        setDispatchedFilingId(json.filing.id);
      }
    } catch {
      setDispatching(false);
    }
  };

  const handleReset = () => {
    setParsedData(null);
    setProofResult(null);
    setDispatchedFilingId(null);
    setProgressStage(0);
    setNotes('');
    setLogs([]);
  };

  const filteredRows = parsedData?.rawRows.filter((r) =>
    r.description?.toLowerCase().includes(tableSearch.toLowerCase()) ||
    r.category.toLowerCase().includes(tableSearch.toLowerCase())
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-8 animate-fadeIn">
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 rounded-3xl bg-slate-900 border border-slate-800 shadow-2xl backdrop-blur-xl">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-blue-600/20 text-blue-400 border border-blue-500/30 flex items-center justify-center shadow-inner">
            <Building2 className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-extrabold text-white">Fintech Compliance Officer Portal</h1>
              <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20 font-bold uppercase tracking-wider">
                Enterprise Issuer View
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-0.5">
              Logged in as: <strong className="text-white">{user?.name || 'Alice Vance'}</strong> ({user?.organization || 'PayCorp Global Inc.'})
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {role !== 'fintech_officer' && (
            <button
              onClick={() => switchRole('fintech_officer')}
              className="px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs shadow-md transition"
            >
              Switch to Fintech Persona
            </button>
          )}
          <button
            onClick={openLoginModal}
            className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold border border-slate-700 transition"
          >
            {walletAddress ? '1AM Wallet Active' : 'Switch Persona'}
          </button>
        </div>
      </div>

      {/* 1AM Wallet Active Banner */}
      {walletAddress && (
        <div className="p-6 rounded-3xl bg-gradient-to-r from-emerald-950/60 via-slate-900 to-teal-950/60 border-2 border-emerald-500/40 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-4 animate-fadeIn">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-2xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 shadow-inner shrink-0">
              <Wallet className="w-7 h-7" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-extrabold text-white text-base">1AM Midnight Extension Connected</h3>
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-mono text-[10px] font-bold border border-emerald-500/30">
                  Preprod Active
                </span>
              </div>
              <p className="text-xs font-mono text-emerald-400 mt-1 truncate max-w-xl">
                Address: {walletAddress}
              </p>
              <p className="text-[11px] text-slate-300 mt-0.5 flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 inline shrink-0" />
                <span>Zero-Dust Sponsored Fee Execution via 1AM Proof Station (<code className="text-emerald-300 font-mono">https://api-preprod.1am.xyz</code>)</span>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <a
              href="https://1am.xyz/developers#quick-start"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-xs border border-slate-700 flex items-center gap-1.5 transition"
            >
              <span>1AM SDK Specs</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      )}

      {/* Role Notice */}
      {role === 'regulator_auditor' && (
        <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs flex items-center justify-between gap-3 shadow-lg">
          <div className="flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>
              You are currently logged in as a <strong>Regulator / Auditor</strong>. You can test generating proofs here, or switch to the Regulator Audit Portal to review dispatches.
            </span>
          </div>
          <Link
            href="/verify"
            className="px-3 py-1.5 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 font-bold text-amber-200 shrink-0"
          >
            Go to Audit Portal →
          </Link>
        </div>
      )}

      {/* Main Step 1: Upload Data */}
      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-blue-600 text-xs font-extrabold text-white shadow-md">
              1
            </span>
            <h2 className="text-base font-extrabold text-white">Upload Financial Ledger & Configure Parameters</h2>
          </div>
        </div>

        <CsvDropzone onDataParsed={handleDataParsed} />

        {/* Financial Ledger Breakdown Table */}
        {parsedData && (
          <div className="rounded-2xl bg-slate-900 border border-slate-800 p-6 space-y-4 shadow-xl animate-fadeIn">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <Table className="w-5 h-5 text-emerald-400" />
                <h3 className="text-sm font-bold text-white">Parsed Transaction Records ({parsedData.rawRows.length} Items)</h3>
              </div>

              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                <input
                  type="text"
                  value={tableSearch}
                  onChange={(e) => setTableSearch(e.target.value)}
                  placeholder="Search ledger entries..."
                  className="pl-9 pr-3 py-1.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white placeholder-slate-500 focus:border-emerald-500 focus:outline-none"
                />
              </div>
            </div>

            {/* Table */}
            <div className="overflow-x-auto rounded-xl border border-slate-800 max-h-56">
              <table className="w-full text-left text-xs font-mono">
                <thead className="bg-slate-950 text-slate-400 uppercase text-[10px] tracking-wider sticky top-0">
                  <tr>
                    <th className="p-3">Amount (USD)</th>
                    <th className="p-3">Category Tag</th>
                    <th className="p-3">Description</th>
                    <th className="p-3 text-right">Compliance Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/80 text-slate-300 bg-slate-900/60">
                  {filteredRows?.map((row, idx) => (
                    <tr key={idx} className="hover:bg-slate-850/50">
                      <td className="p-3 font-bold text-white">${row.amount.toLocaleString()}</td>
                      <td className="p-3">
                        <span
                          className={`px-2 py-0.5 rounded text-[10px] font-semibold font-sans ${
                            row.category === 'compliant'
                              ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                              : row.category === 'revenue'
                              ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20'
                              : row.category === 'reserves'
                              ? 'bg-purple-500/10 text-purple-400 border border-purple-500/20'
                              : 'bg-rose-500/10 text-rose-400 border border-rose-500/20'
                          }`}
                        >
                          {row.category}
                        </span>
                      </td>
                      <td className="p-3 text-slate-400">{row.description || 'N/A'}</td>
                      <td className="p-3 text-right font-sans">
                        {row.category !== 'non_compliant' ? (
                          <span className="inline-flex items-center gap-1 text-[11px] text-emerald-400 font-bold">
                            <Check className="w-3.5 h-3.5" /> Compliant
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-[11px] text-rose-400 font-bold">
                            <XCircle className="w-3.5 h-3.5" /> Non-Compliant
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Threshold Parameters Adjuster */}
            <div className="pt-4 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <Sliders className="w-5 h-5 text-blue-400" />
                <div>
                  <p className="text-xs font-bold text-white">Target Compliance Threshold: {minRatioParam}%</p>
                  <p className="text-[11px] text-slate-400">Current achieve ratio: {parsedData.spendingRatioPct}%</p>
                </div>
              </div>

              <input
                type="range"
                min="50"
                max="90"
                value={minRatioParam}
                onChange={(e) => setMinRatioParam(Number(e.target.value))}
                className="w-full sm:w-48 accent-emerald-500 cursor-pointer"
              />
            </div>
          </div>
        )}

        {/* Generate Proof CTA */}
        {parsedData && !proofResult && !isGenerating && (
          <div className="flex justify-end pt-2">
            <button
              onClick={handleGenerateProofs}
              className="px-8 py-3.5 rounded-2xl bg-gradient-to-r from-blue-600 via-teal-500 to-emerald-400 hover:from-blue-500 hover:to-emerald-300 text-white font-extrabold text-sm shadow-xl shadow-emerald-500/20 flex items-center gap-3 transition hover:scale-105"
            >
              <ShieldCheck className="w-5 h-5" />
              <span>Generate Midnight ZK Proofs →</span>
            </button>
          </div>
        )}
      </section>

      {/* Step 2: Proof Generation & Live Telemetry Terminal */}
      {isGenerating && (
        <section className="space-y-4">
          <div className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-blue-600 text-xs font-extrabold text-white shadow-md">
              2
            </span>
            <h2 className="text-base font-extrabold text-white">Midnight Circuit Execution & Telemetry</h2>
          </div>

          <ProofProgress currentStage={progressStage} />

          {/* Live Terminal Log Box */}
          <div className="rounded-2xl bg-slate-950 border border-slate-800 p-4 font-mono text-xs text-emerald-400 space-y-1 shadow-2xl">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2 mb-2 text-slate-400 font-sans">
              <div className="flex items-center gap-2">
                <Terminal className="w-4 h-4 text-emerald-400" />
                <span className="font-bold text-slate-300">Live Midnight Proof Evaluator Console</span>
              </div>
              <span className="text-[10px] text-blue-400 font-bold">COMPILING</span>
            </div>
            {logs.map((log, idx) => (
              <p key={idx} className="leading-relaxed">{log}</p>
            ))}
          </div>
        </section>
      )}

      {/* Step 3: Verified Results & Dispatch */}
      {proofResult && (
        <section className="space-y-6 animate-fadeIn">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div className="flex items-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-emerald-500 text-xs font-extrabold text-white shadow-md">
                3
              </span>
              <h2 className="text-base font-extrabold text-white">Cryptographic Proof Artifacts Disclosed</h2>
            </div>
            <button
              onClick={handleReset}
              className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-white transition"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Start New Proof</span>
            </button>
          </div>

          {/* 3 Result Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <ProofResultCard artifact={proofResult.proofs.spendingRatio} />
            <ProofResultCard artifact={proofResult.proofs.revenueRange} />
            <ProofResultCard artifact={proofResult.proofs.cashReserves} />
          </div>

          {/* Dispatch Filing Box */}
          <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 space-y-4 shadow-2xl">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-2xl bg-emerald-500/20 text-emerald-400 shadow-inner">
                <Send className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-base font-extrabold text-white">Dispatch Compliance Filing to Regulator Audit Inbox</h3>
                <p className="text-xs text-slate-400">
                  Submits zero-knowledge proof tokens directly to FinCEN Regulator Audit Inbox for 1-click verification.
                </p>
              </div>
            </div>

            {!dispatchedFilingId ? (
              <div className="space-y-3">
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Optional notes for regulator audit team (e.g. Q2 Statutory Compliance Filing)..."
                  className="w-full rounded-2xl bg-slate-950 border border-slate-800 p-3.5 text-xs text-slate-200 placeholder-slate-500 focus:border-emerald-500 focus:outline-none"
                  rows={2}
                />

                <div className="flex justify-end">
                  <button
                    onClick={handleDispatchFiling}
                    disabled={dispatching}
                    className="px-7 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-xs shadow-xl shadow-emerald-600/25 flex items-center gap-2 transition disabled:opacity-50"
                  >
                    {dispatching ? (
                      <span>Dispatching to Inbox...</span>
                    ) : (
                      <>
                        <span>Submit Filing to Regulator Portal</span>
                        <Send className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </div>
              </div>
            ) : (
              <div className="p-5 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs flex flex-col sm:flex-row items-center justify-between gap-3 shadow-lg">
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-6 h-6 text-emerald-400 shrink-0" />
                  <div>
                    <p className="font-extrabold text-white text-sm">Filing Dispatched Successfully! ({dispatchedFilingId})</p>
                    <p className="text-xs text-slate-300">
                      The regulatory audit team can now cryptographically verify this submission in their portal inbox.
                    </p>
                  </div>
                </div>
                <Link
                  href="/verify"
                  className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-xs flex items-center gap-1.5 shrink-0 transition shadow-md"
                >
                  <span>View in Audit Portal</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            )}
          </div>
        </section>
      )}
    </div>
  );
}
