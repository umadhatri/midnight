'use client';

import React from 'react';
import Link from 'next/link';
import { Cpu, ShieldCheck, Lock, ArrowRight, Building2, Landmark, CheckCircle2 } from 'lucide-react';

export default function HowItWorksPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-16 animate-fadeIn">
      {/* Header */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-1 text-xs font-semibold text-blue-400">
          <Cpu className="w-4 h-4" />
          <span>Technical Architecture</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
          How Midnight Zero-Knowledge Compliance Works
        </h1>
        <p className="text-sm sm:text-base text-slate-300">
          Learn how Compact circuits verify financial ratios and liquidity constraints without exposing customer records or raw ledgers.
        </p>
      </div>

      {/* 4-Step Architecture Flow */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="rounded-2xl bg-slate-900 border border-slate-800 p-6 space-y-3">
          <div className="w-8 h-8 rounded-lg bg-blue-600/20 text-blue-400 font-bold flex items-center justify-center text-xs">
            01
          </div>
          <h3 className="font-bold text-white text-sm">Local CSV Ingestion</h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            The Fintech Compliance Officer selects raw financial data. Data stays 100% inside client memory—nothing is sent to external clouds.
          </p>
        </div>

        <div className="rounded-2xl bg-slate-900 border border-slate-800 p-6 space-y-3">
          <div className="w-8 h-8 rounded-lg bg-emerald-600/20 text-emerald-400 font-bold flex items-center justify-center text-xs">
            02
          </div>
          <h3 className="font-bold text-white text-sm">Compact Circuit Compilation</h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            Midnight's Compact DSL executes `proveSpendingRatio`, `proveRevenueRange`, and `proveReserves` circuits over private input variables.
          </p>
        </div>

        <div className="rounded-2xl bg-slate-900 border border-slate-800 p-6 space-y-3">
          <div className="w-8 h-8 rounded-lg bg-purple-600/20 text-purple-400 font-bold flex items-center justify-center text-xs">
            03
          </div>
          <h3 className="font-bold text-white text-sm">Midnight Network Verification</h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            Cryptographic proof tokens are committed to the Midnight settlement layer with block timestamps and verifier keys.
          </p>
        </div>

        <div className="rounded-2xl bg-slate-900 border border-slate-800 p-6 space-y-3">
          <div className="w-8 h-8 rounded-lg bg-teal-600/20 text-teal-400 font-bold flex items-center justify-center text-xs">
            04
          </div>
          <h3 className="font-bold text-white text-sm">Regulator Audit Portal</h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            Auditors receive the filing in their regulatory inbox, run 1-click on-chain verification, and issue certified compliance badges.
          </p>
        </div>
      </div>

      {/* Detailed Circuit Breakdown */}
      <div className="rounded-3xl bg-slate-900 border border-slate-800 p-8 sm:p-12 space-y-8 shadow-2xl">
        <h2 className="text-2xl font-bold text-white">The Three Compact Circuits Explained</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 rounded-2xl bg-slate-950 border border-slate-800 space-y-3 font-mono text-xs">
            <h4 className="font-bold text-emerald-400 font-sans">1. Spending Ratio Circuit</h4>
            <p className="text-slate-400 text-[11px] font-sans">
              Verifies that compliant transaction totals meet or exceed threshold ratio without showing individual items.
            </p>
            <pre className="text-blue-300 bg-slate-900 p-3 rounded-lg overflow-x-auto">
              {`proveSpendingRatio(
  compliantAmount,
  totalAmount,
  minRatioPct
): Boolean`}
            </pre>
          </div>

          <div className="p-6 rounded-2xl bg-slate-950 border border-slate-800 space-y-3 font-mono text-xs">
            <h4 className="font-bold text-blue-400 font-sans">2. Revenue Range Bounds</h4>
            <p className="text-slate-400 text-[11px] font-sans">
              Proves monthly or annual revenue is within regulatory bounds ($5M-$50M) without exposing monthly income statement details.
            </p>
            <pre className="text-blue-300 bg-slate-900 p-3 rounded-lg overflow-x-auto">
              {`proveRevenueRange(
  revenue,
  minRev,
  maxRev
): Boolean`}
            </pre>
          </div>

          <div className="p-6 rounded-2xl bg-slate-950 border border-slate-800 space-y-3 font-mono text-xs">
            <h4 className="font-bold text-purple-400 font-sans">3. Cash Reserves Cushion</h4>
            <p className="text-slate-400 text-[11px] font-sans">
              Confirms liquidity cushion exceeds statutory liquidity requirements (≥ $1.0M) without revealing exact bank reserves.
            </p>
            <pre className="text-blue-300 bg-slate-900 p-3 rounded-lg overflow-x-auto">
              {`proveReserves(
  reserves,
  minReserves
): Boolean`}
            </pre>
          </div>
        </div>

        <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-slate-800">
          <p className="text-xs text-slate-400">Ready to test the proof generation or regulator verification flow?</p>
          <div className="flex gap-3">
            <Link
              href="/dashboard"
              className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs transition flex items-center gap-1.5"
            >
              <Building2 className="w-4 h-4" />
              <span>Fintech Officer Portal</span>
            </Link>
            <Link
              href="/verify"
              className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs transition flex items-center gap-1.5"
            >
              <Landmark className="w-4 h-4" />
              <span>Regulator Audit Portal</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
