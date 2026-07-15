'use client';

import React, { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { FilingInbox } from '@/components/regulator/FilingInbox';
import { ProofInspector } from '@/components/regulator/ProofInspector';
import {
  Landmark,
  FileText,
  Search,
  Award,
  ShieldCheck,
  Download,
  AlertCircle,
  ArrowLeft,
  Activity,
  CheckCircle2,
  Clock,
  Sparkles,
  QrCode,
} from 'lucide-react';
import Link from 'next/link';

export default function VerifyPage() {
  const { user, role, switchRole, openLoginModal } = useAuth();
  const [activeTab, setActiveTab] = useState<'inbox' | 'inspector' | 'certificate'>('inbox');
  const [certDownloaded, setCertDownloaded] = useState(false);

  const handleDownloadCert = () => {
    setCertDownloaded(true);
    setTimeout(() => setCertDownloaded(false), 3000);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-8 animate-fadeIn">
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 rounded-3xl bg-slate-900 border border-slate-800 shadow-2xl backdrop-blur-xl">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-emerald-600/20 text-emerald-400 border border-emerald-500/30 flex items-center justify-center shadow-inner">
            <Landmark className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-extrabold text-white">Regulator Audit & Verification Portal</h1>
              <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-bold uppercase tracking-wider">
                Regulatory Agency View
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-0.5">
              Logged in as: <strong className="text-white">{user?.name || 'Chief Inspector David Miller'}</strong> ({user?.organization || 'FinCEN Regulatory Bureau'})
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {role !== 'regulator_auditor' && (
            <button
              onClick={() => switchRole('regulator_auditor')}
              className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-md transition"
            >
              Switch to Regulator Persona
            </button>
          )}
          <button
            onClick={openLoginModal}
            className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold border border-slate-700 transition"
          >
            Switch Persona
          </button>
        </div>
      </div>

      {/* Analytics Command Center Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-1 shadow-lg">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-[11px] font-semibold">Total Audit Filings</span>
            <FileText className="w-4 h-4 text-blue-400" />
          </div>
          <p className="text-2xl font-extrabold text-white">14 Filings</p>
          <p className="text-[10px] text-slate-500">Statutory Submissions</p>
        </div>

        <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-1 shadow-lg">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-[11px] font-semibold">ZK Verification Pass Rate</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          </div>
          <p className="text-2xl font-extrabold text-emerald-400">100% Pass</p>
          <p className="text-[10px] text-slate-500">Zero cryptographic failures</p>
        </div>

        <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-1 shadow-lg">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-[11px] font-semibold">Pending Verification Queue</span>
            <Clock className="w-4 h-4 text-amber-400" />
          </div>
          <p className="text-2xl font-extrabold text-amber-400">1 Pending</p>
          <p className="text-[10px] text-slate-500">Ready for 1-click audit</p>
        </div>

        <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-1 shadow-lg">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-[11px] font-semibold">Settlement Layer</span>
            <Activity className="w-4 h-4 text-purple-400" />
          </div>
          <p className="text-base font-extrabold text-purple-400 mt-1">Midnight Preprod</p>
          <p className="text-[10px] text-slate-500">Compact ZK 0.23 Indexer</p>
        </div>
      </div>

      {/* Role Notice */}
      {role === 'fintech_officer' && (
        <div className="p-4 rounded-2xl bg-blue-500/10 border border-blue-500/30 text-blue-300 text-xs flex items-center justify-between gap-3 shadow-lg">
          <div className="flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>
              You are currently viewing this page as a <strong>Fintech Compliance Officer</strong>. To submit dispatches, go to your Fintech Officer Portal.
            </span>
          </div>
          <Link
            href="/dashboard"
            className="px-3.5 py-1.5 rounded-xl bg-blue-500/20 hover:bg-blue-500/30 font-bold text-blue-200 shrink-0 flex items-center gap-1"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Go to Fintech Portal</span>
          </Link>
        </div>
      )}

      {/* Navigation Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-800 pb-2">
        <button
          onClick={() => setActiveTab('inbox')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-extrabold transition ${
            activeTab === 'inbox'
              ? 'bg-emerald-600/20 text-emerald-400 border border-emerald-500/30 shadow-md'
              : 'text-slate-400 hover:text-white hover:bg-slate-900'
          }`}
        >
          <FileText className="w-4 h-4" />
          <span>Filing Submissions Inbox</span>
        </button>

        <button
          onClick={() => setActiveTab('inspector')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-extrabold transition ${
            activeTab === 'inspector'
              ? 'bg-purple-600/20 text-purple-400 border border-purple-500/30 shadow-md'
              : 'text-slate-400 hover:text-white hover:bg-slate-900'
          }`}
        >
          <Search className="w-4 h-4" />
          <span>Out-of-Band Inspector</span>
        </button>

        <button
          onClick={() => setActiveTab('certificate')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-extrabold transition ${
            activeTab === 'certificate'
              ? 'bg-blue-600/20 text-blue-400 border border-blue-500/30 shadow-md'
              : 'text-slate-400 hover:text-white hover:bg-slate-900'
          }`}
        >
          <Award className="w-4 h-4" />
          <span>Audit Certificate Exporter</span>
        </button>
      </div>

      {/* Tab 1: Inbox */}
      {activeTab === 'inbox' && <FilingInbox />}

      {/* Tab 2: Out of Band Inspector */}
      {activeTab === 'inspector' && <ProofInspector />}

      {/* Tab 3: Certificate Exporter Mockup */}
      {activeTab === 'certificate' && (
        <div className="p-8 rounded-3xl bg-slate-900 border border-slate-800 space-y-6 shadow-2xl animate-fadeIn">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-2xl bg-blue-500/20 text-blue-400 shadow-inner">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-base font-extrabold text-white">Statutory Compliance Audit Certificate Generator</h3>
              <p className="text-xs text-slate-400">
                Exports an official cryptographic audit badge certifying compliance claims verified on the Midnight Network.
              </p>
            </div>
          </div>

          {/* Certificate Document Visual Mockup */}
          <div className="p-8 rounded-3xl bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 border-2 border-emerald-500/40 space-y-6 shadow-2xl relative overflow-hidden">
            {/* Background Seal Glow */}
            <div className="absolute -right-10 -bottom-10 w-48 h-48 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-extrabold text-white text-lg">FinCEN Regulatory Bureau</h4>
                  <p className="text-xs text-slate-400">Zero-Knowledge Financial Compliance Certificate</p>
                </div>
              </div>

              <div className="text-right">
                <span className="text-xs font-mono px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 font-bold">
                  CERT-2026-MIDNIGHT-AUDITED
                </span>
                <p className="text-[10px] text-slate-500 mt-1">Issued: {new Date().toLocaleDateString()}</p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs">
              <div className="space-y-1">
                <p className="text-slate-500 font-semibold uppercase tracking-wider text-[10px]">Audited Institution</p>
                <p className="font-bold text-white text-sm">PayCorp Global Inc.</p>
                <p className="text-slate-400 text-[11px]">FIN-REG ID: #940821-NY</p>
              </div>

              <div className="space-y-1">
                <p className="text-slate-500 font-semibold uppercase tracking-wider text-[10px]">Auditing Official</p>
                <p className="font-bold text-white text-sm">Chief Inspector David Miller</p>
                <p className="text-slate-400 text-[11px]">Financial Crimes Enforcement Network</p>
              </div>

              <div className="space-y-1">
                <p className="text-slate-500 font-semibold uppercase tracking-wider text-[10px]">Verified Compact Circuits</p>
                <div className="flex flex-wrap gap-1">
                  <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 font-mono text-[10px]">proveSpendingRatio</span>
                  <span className="px-2 py-0.5 rounded bg-blue-500/10 text-blue-400 font-mono text-[10px]">proveRevenueRange</span>
                  <span className="px-2 py-0.5 rounded bg-purple-500/10 text-purple-400 font-mono text-[10px]">proveReserves</span>
                </div>
              </div>

              <div className="space-y-1">
                <p className="text-slate-500 font-semibold uppercase tracking-wider text-[10px]">Midnight Settlement Hash</p>
                <p className="font-mono text-emerald-400 truncate">tx_spending_0x94827104bca910d83</p>
                <p className="text-slate-400 text-[11px]">Block #1048590 (100% Cryptographic Certainty)</p>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-400">
                  <QrCode className="w-6 h-6 text-emerald-400" />
                </div>
                <div className="text-[11px] text-slate-400">
                  <p className="font-semibold text-slate-300">Scan or Verify Signature On-Chain</p>
                  <p>Public Key: 0x8f2c9e71a43b10294d7e6c51b3a2901c</p>
                </div>
              </div>

              <button
                onClick={handleDownloadCert}
                className="px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-extrabold text-xs flex items-center gap-2 shadow-xl shadow-blue-600/20 transition hover:scale-105"
              >
                <Download className="w-4 h-4" />
                <span>{certDownloaded ? 'Certificate Downloaded!' : 'Download Official PDF & Signature'}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
