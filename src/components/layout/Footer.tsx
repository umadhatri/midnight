'use client';

import React from 'react';
import Link from 'next/link';
import { ShieldCheck, ExternalLink, Github, Cpu } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="w-full border-t border-slate-800 bg-slate-950 text-slate-400 text-sm py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Col 1: Brand Info */}
          <div className="space-y-3 md:col-span-1">
            <div className="flex items-center gap-2 text-white font-bold text-lg">
              <div className="p-1.5 rounded-lg bg-emerald-500/20 text-emerald-400">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <span>PVC Network</span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Anonymous Financial Accountability Platform powered by zero-knowledge proofs on the Midnight Network.
            </p>
            <div className="flex items-center gap-2 text-xs text-emerald-400">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span>Midnight Preprod Node Connected</span>
            </div>
          </div>

          {/* Col 2: Navigation */}
          <div>
            <h4 className="text-xs font-semibold text-slate-300 uppercase tracking-wider mb-3">Portals & Flow</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/" className="hover:text-white transition">Home / Overview</Link>
              </li>
              <li>
                <Link href="/how-it-works" className="hover:text-white transition">How ZK Proofs Work</Link>
              </li>
              <li>
                <Link href="/dashboard" className="hover:text-white transition">Fintech Officer Portal</Link>
              </li>
              <li>
                <Link href="/verify" className="hover:text-white transition">Regulator Audit Portal</Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Resources */}
          <div>
            <h4 className="text-xs font-semibold text-slate-300 uppercase tracking-wider mb-3">Docs & FAQ</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/learn-more" className="hover:text-white transition">Technical FAQ</Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white transition">Team & Hackathon Story</Link>
              </li>
              <li>
                <a
                  href="https://midnight.network"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-white transition flex items-center gap-1"
                >
                  <span>Midnight Docs</span>
                  <ExternalLink className="w-3 h-3 text-slate-500" />
                </a>
              </li>
            </ul>
          </div>

          {/* Col 4: Tech Stack */}
          <div>
            <h4 className="text-xs font-semibold text-slate-300 uppercase tracking-wider mb-3">Built With</h4>
            <div className="space-y-2 text-xs">
              <div className="flex items-center gap-2">
                <Cpu className="w-4 h-4 text-emerald-400" />
                <span>Compact DSL 0.23</span>
              </div>
              <div className="flex items-center gap-2">
                <Github className="w-4 h-4 text-blue-400" />
                <span>TypeScript & Next.js 14</span>
              </div>
              <p className="text-[11px] text-slate-500 mt-2">
                Midnight Network Hackathon Submission (July 2026).
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-800/60 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© 2026 Privacy-Verified Compliance (PVC). Open source under MIT License.</p>
          <p className="text-slate-500 italic">Proof of concept demo for hackathon rating purposes.</p>
        </div>
      </div>
    </footer>
  );
};
