'use client';

import React from 'react';
import { ShieldCheck, Cpu, ExternalLink, Code2, Layers, Heart } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8 space-y-12 animate-fadeIn">
      {/* Header */}
      <div className="text-center space-y-3">
        <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-1 text-xs font-semibold text-emerald-400">
          <ShieldCheck className="w-4 h-4" />
          <span>Midnight Hackathon 2026 Submission</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
          About Privacy-Verified Compliance
        </h1>
        <p className="text-sm text-slate-300">
          Bridging regulatory compliance and data privacy using zero-knowledge technology on Midnight.
        </p>
      </div>

      {/* Main Story Card */}
      <div className="rounded-3xl bg-slate-900 border border-slate-800 p-8 sm:p-12 space-y-6 shadow-2xl">
        <h2 className="text-xl font-bold text-white">Project Vision & Motivation</h2>
        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
          Financial regulation today faces a fundamental dilemma: to prove accountability, organizations must surrender sensitive business ledgers and customer transaction histories. This exposes commercial secrets and creates immense cyber breach targets.
        </p>
        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
          Privacy-Verified Compliance (PVC) solves this using Midnight's Compact language. By compiling compliance rules into zero-knowledge circuits, fintechs can generate verifiable proofs of solvency, spending thresholds, and liquidity reserve compliance—enabling regulators to audit claims instantly without ever touching underlying transaction records.
        </p>
      </div>

      {/* Tech Stack Grid */}
      <div className="space-y-4">
        <h3 className="text-lg font-bold text-white">Tech Stack & Frameworks</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-2">
            <Cpu className="w-6 h-6 text-emerald-400" />
            <h4 className="font-bold text-white text-xs">Compact DSL 0.23</h4>
            <p className="text-[11px] text-slate-400">Midnight zero-knowledge circuit language and compiler engine.</p>
          </div>

          <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-2">
            <Code2 className="w-6 h-6 text-blue-400" />
            <h4 className="font-bold text-white text-xs">Next.js 14 & React 18</h4>
            <p className="text-[11px] text-slate-400">Modern App Router frontend with dual-portal role authentication.</p>
          </div>

          <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-2">
            <Layers className="w-6 h-6 text-purple-400" />
            <h4 className="font-bold text-white text-xs">Tailwind CSS</h4>
            <p className="text-[11px] text-slate-400">Custom design system tokens, micro-animations, and responsive layouts.</p>
          </div>

          <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-2">
            <Heart className="w-6 h-6 text-rose-400" />
            <h4 className="font-bold text-white text-xs">Vitest & Midnight SDK</h4>
            <p className="text-[11px] text-slate-400">Unit test suite for Compact circuits and Midnight contract bindings.</p>
          </div>
        </div>
      </div>

      {/* Resource Links */}
      <div className="flex flex-wrap items-center justify-between p-6 rounded-2xl bg-slate-900 border border-slate-800 gap-4">
        <div>
          <h4 className="text-sm font-bold text-white">Explore Midnight Ecosystem Resources</h4>
          <p className="text-xs text-slate-400">Learn more about the Midnight Network and Compact development</p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href="https://midnight.network"
            target="_blank"
            rel="noreferrer"
            className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-700 flex items-center gap-1.5 transition"
          >
            <span>Midnight Website</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
          <a
            href="https://discord.gg/midnight"
            target="_blank"
            rel="noreferrer"
            className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold shadow-md flex items-center gap-1.5 transition"
          >
            <span>Midnight Discord</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
}
