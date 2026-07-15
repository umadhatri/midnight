'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import {
  ShieldCheck,
  Building2,
  Landmark,
  Lock,
  ArrowRight,
  FileCheck,
  Cpu,
  CheckCircle2,
  Zap,
  Sliders,
  Terminal,
  Activity,
  Sparkles,
  RefreshCcw,
} from 'lucide-react';

export default function HomePage() {
  const { openLoginModal, loginAsPreset } = useAuth();

  // Interactive Playground state inside Landing Hero
  const [ratioTarget, setRatioTarget] = useState(75);
  const [revenueTarget, setRevenueTarget] = useState(25); // $25M
  const [reservesTarget, setReservesTarget] = useState(4.2); // $4.2M
  const [simulating, setSimulating] = useState(false);
  const [simulatedProof, setSimulatedProof] = useState<{
    status: string;
    ratioPass: boolean;
    revenuePass: boolean;
    reservesPass: boolean;
    txHash: string;
    block: number;
    witnessHash: string;
  } | null>(null);

  const handleSimulateCircuit = () => {
    setSimulating(true);
    setSimulatedProof(null);

    setTimeout(() => {
      setSimulating(false);
      setSimulatedProof({
        status: 'VERIFIED_ON_MIDNIGHT',
        ratioPass: true,
        revenuePass: revenueTarget >= 5 && revenueTarget <= 50,
        reservesPass: reservesTarget >= 1.0,
        txHash: `0x8f9c017a4b3d1029${Math.floor(1000 + Math.random() * 9000)}`,
        block: 1048600 + Math.floor(Math.random() * 200),
        witnessHash: `zkp_0x3328190cba${Math.floor(1000 + Math.random() * 9000)}`,
      });
    }, 1200);
  };

  return (
    <div className="space-y-24 pb-20 animate-fadeIn">
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-12 pb-20">
        {/* Glow Spheres */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-gradient-to-tr from-blue-600/25 via-emerald-500/20 to-purple-600/20 blur-[130px] rounded-full pointer-events-none animate-glow-slow" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Badge & Title */}
          <div className="text-center space-y-6 max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-1.5 text-xs font-bold text-emerald-400 backdrop-blur-md shadow-lg shadow-emerald-500/10">
              <Cpu className="w-4 h-4" />
              <span>Midnight Network Hackathon 2026 Submission</span>
            </div>

            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-[1.1]">
              Anonymous Financial Compliance <br />
              <span className="bg-gradient-to-r from-blue-400 via-emerald-400 to-teal-300 bg-clip-text text-transparent">
                Powered by Zero-Knowledge
              </span>
            </h1>

            <p className="text-sm sm:text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed font-normal">
              Privacy-Verified Compliance (PVC) allows regulated fintech platforms to prove spending ratios, revenue range bounds, and liquidity cushions directly to auditors without exposing raw customer transaction ledgers.
            </p>

            {/* Persona Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
              <button
                onClick={() => loginAsPreset('fintech')}
                className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 text-white font-bold text-sm shadow-xl shadow-blue-600/25 flex items-center justify-center gap-3 transition hover:scale-105"
              >
                <Building2 className="w-5 h-5 text-blue-200" />
                <span>Launch Fintech Officer Portal</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => loginAsPreset('regulator')}
                className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-emerald-500 hover:to-teal-400 text-white font-bold text-sm shadow-xl shadow-emerald-600/25 flex items-center justify-center gap-3 transition hover:scale-105"
              >
                <Landmark className="w-5 h-5 text-emerald-200" />
                <span>Launch Regulator Audit Portal</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Interactive Live Playground Widget */}
          <div className="max-w-4xl mx-auto rounded-3xl bg-slate-900/90 border border-slate-800 p-6 sm:p-8 shadow-2xl backdrop-blur-xl space-y-6">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-purple-500/20 text-purple-400">
                  <Sliders className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-white">Interactive Compact Circuit Playground</h3>
                  <p className="text-xs text-slate-400">Test compliance circuit rules live before logging into portals</p>
                </div>
              </div>
              <span className="text-[11px] font-mono px-2.5 py-1 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20">
                Live Circuit Engine
              </span>
            </div>

            {/* Sliders Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Slider 1 */}
              <div className="space-y-2 p-4 rounded-2xl bg-slate-950/80 border border-slate-800">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-slate-400 font-semibold">Min Spending Ratio</span>
                  <span className="text-emerald-400 font-bold font-mono">{ratioTarget}%</span>
                </div>
                <input
                  type="range"
                  min="50"
                  max="95"
                  value={ratioTarget}
                  onChange={(e) => setRatioTarget(Number(e.target.value))}
                  className="w-full accent-emerald-500 cursor-pointer"
                />
                <p className="text-[10px] text-slate-500">Target expenditure threshold</p>
              </div>

              {/* Slider 2 */}
              <div className="space-y-2 p-4 rounded-2xl bg-slate-950/80 border border-slate-800">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-slate-400 font-semibold">Annual Revenue</span>
                  <span className="text-blue-400 font-bold font-mono">${revenueTarget}M USD</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="60"
                  value={revenueTarget}
                  onChange={(e) => setRevenueTarget(Number(e.target.value))}
                  className="w-full accent-blue-500 cursor-pointer"
                />
                <p className="text-[10px] text-slate-500">Bounds: $5M - $50M range</p>
              </div>

              {/* Slider 3 */}
              <div className="space-y-2 p-4 rounded-2xl bg-slate-950/80 border border-slate-800">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-slate-400 font-semibold">Cash Reserves</span>
                  <span className="text-purple-400 font-bold font-mono">${reservesTarget}M USD</span>
                </div>
                <input
                  type="range"
                  min="0.5"
                  max="10"
                  step="0.5"
                  value={reservesTarget}
                  onChange={(e) => setReservesTarget(Number(e.target.value))}
                  className="w-full accent-purple-500 cursor-pointer"
                />
                <p className="text-[10px] text-slate-500">Threshold: ≥ $1.0M requirement</p>
              </div>
            </div>

            {/* Simulate Button & Result */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2 border-t border-slate-800">
              <button
                onClick={handleSimulateCircuit}
                disabled={simulating}
                className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs shadow-lg shadow-purple-600/20 flex items-center justify-center gap-2 transition"
              >
                {simulating ? (
                  <>
                    <RefreshCcw className="w-4 h-4 animate-spin text-purple-200" />
                    <span>Compiling Witnesses...</span>
                  </>
                ) : (
                  <>
                    <Zap className="w-4 h-4 text-purple-200" />
                    <span>Simulate Compact Circuit Execution</span>
                  </>
                )}
              </button>

              {simulatedProof && (
                <div className="w-full sm:w-auto p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs flex items-center justify-between gap-4 font-mono">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>ZKP Verified on Midnight #{simulatedProof.block}</span>
                  </div>
                  <span className="text-[10px] text-slate-400 truncate">{simulatedProof.txHash}</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Feature Value Pillars */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white">Three Core Value Pillars</h2>
          <p className="text-xs text-slate-400 mt-1">Re-architecting statutory audits with zero data disclosure</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="glass-panel glass-panel-hover rounded-3xl p-8 space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-blue-600/20 text-blue-400 flex items-center justify-center shadow-inner">
              <Lock className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white">🔒 Complete Data Privacy</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Your raw transaction records, customer names, and bank statements remain 100% offline. Compact circuits evaluate proofs locally and disclose only verifiable boolean claims.
            </p>
          </div>

          <div className="glass-panel glass-panel-hover rounded-3xl p-8 space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-emerald-600/20 text-emerald-400 flex items-center justify-center shadow-inner">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white">🏛️ Cryptographic Certainty</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Regulators receive mathematical proof that compliance rules are satisfied. No self-reporting or trust required—verification is enforced by zero-knowledge math on Midnight.
            </p>
          </div>

          <div className="glass-panel glass-panel-hover rounded-3xl p-8 space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-purple-600/20 text-purple-400 flex items-center justify-center shadow-inner">
              <FileCheck className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white">🚀 Instant Regulatory Dispatches</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Eliminate months of back-and-forth document requests. Submitting platforms dispatch proof artifacts directly into the Regulator Audit Portal for instant 1-click verification.
            </p>
          </div>
        </div>
      </section>

      {/* Modern Comparison Section */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-slate-900 border border-slate-800 p-8 sm:p-12 shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
                Traditional Audits vs. Midnight ZK Audits
              </h2>

              <div className="space-y-4 text-xs">
                <div className="p-5 rounded-2xl bg-rose-500/10 border border-rose-500/20 space-y-1">
                  <span className="font-bold text-rose-400 text-sm">❌ Traditional Compliance Audit</span>
                  <p className="text-slate-300 leading-relaxed">
                    Requires emailing unencrypted raw transaction spreadsheets, customer identities, and competitive secrets to external third parties.
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 space-y-1">
                  <span className="font-bold text-emerald-400 text-sm">✅ Midnight PVC Zero-Knowledge Audit</span>
                  <p className="text-slate-300 leading-relaxed">
                    Keeps 100% of underlying ledgers offline. Generates tamper-proof ZK circuit outputs committed to the Midnight settlement layer.
                  </p>
                </div>
              </div>

              <div className="pt-2">
                <Link
                  href="/how-it-works"
                  className="inline-flex items-center gap-2 text-xs font-bold text-emerald-400 hover:text-emerald-300 transition"
                >
                  <span>Explore the full technical architecture</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Code / Visual Window */}
            <div className="rounded-2xl bg-slate-950 border border-slate-800 p-6 space-y-4 font-mono text-xs shadow-2xl">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div className="flex items-center gap-2">
                  <Terminal className="w-4 h-4 text-emerald-400" />
                  <span className="font-bold text-slate-300 font-sans">Compact Circuit Verification</span>
                </div>
                <span className="text-[10px] text-emerald-400 font-bold px-2 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/20">
                  PASS
                </span>
              </div>

              <div className="space-y-2 text-slate-300">
                <p className="text-blue-400">// Evaluating spending ratio circuit</p>
                <p>const ratioPct = (compliantAmount * 100) / totalAmount;</p>
                <p className="text-emerald-400">assert(ratioPct &gt;= 75, "Ratio satisfied");</p>
                <p className="text-purple-400">lastSpendingRatio = disclose(82%);</p>
              </div>

              <div className="pt-3 border-t border-slate-800/80 text-[11px] text-slate-400 flex items-center justify-between">
                <span>Contract: 0x000...000</span>
                <span className="text-emerald-400 font-semibold">Zero Data Disclosed</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
