'use client';

import React, { useState } from 'react';
import { HelpCircle, ChevronDown, ChevronUp, ShieldCheck, Cpu } from 'lucide-react';

export default function LearnMorePage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const faqs = [
    {
      q: 'What is a Zero-Knowledge Proof (ZKP) in simple terms?',
      a: 'A zero-knowledge proof allows one party (a fintech platform) to mathematically prove to another party (a regulator) that a statement is true (e.g. "Our cash reserves exceed $1M"), without revealing any underlying data (such as bank balances, transaction histories, or customer details).',
    },
    {
      q: 'Why do regulated fintech entities need privacy during audits?',
      a: 'Traditional audits require fintechs to expose competitive trade secrets, raw customer names, and transaction data. This poses massive cybersecurity breach risks and commercial exposure. PVC allows compliance verification while preserving complete ledger privacy.',
    },
    {
      q: 'How does Midnight Network enable this compliance model?',
      a: 'Midnight is a privacy-centric blockchain platform. Its Compact programming language compiles privacy logic directly into zero-knowledge circuits, managing public ledger disclosures and private execution state automatically.',
    },
    {
      q: 'Can regulators trust zero-knowledge proofs without raw data?',
      a: 'Yes! Zero-knowledge proofs are backed by immutable mathematical cryptography. A regulator does not need to trust self-reported statements—the proof is cryptographically impossible to forge unless the underlying compliance conditions were truly satisfied.',
    },
    {
      q: 'How fast is proof generation on Midnight?',
      a: 'Compact circuits generate proofs in seconds locally on client hardware or proof servers, allowing real-time audit filings rather than quarter-long audit delays.',
    },
    {
      q: 'Can I test both the Fintech and Regulator workflows?',
      a: 'Yes! Use the Quick Switcher in the top header menu to switch instantly between the Fintech Compliance Officer persona and the Regulator / Auditor persona.',
    },
  ];

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8 space-y-12 animate-fadeIn">
      {/* Header */}
      <div className="text-center space-y-3">
        <div className="inline-flex items-center gap-2 rounded-full border border-purple-500/30 bg-purple-500/10 px-4 py-1 text-xs font-semibold text-purple-400">
          <HelpCircle className="w-4 h-4" />
          <span>Knowledge Base & FAQs</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
          Frequently Asked Questions
        </h1>
        <p className="text-sm text-slate-300">
          Everything you need to know about Privacy-Verified Compliance, Midnight circuits, and ZK audits.
        </p>
      </div>

      {/* FAQ Accordion */}
      <div className="space-y-4">
        {faqs.map((faq, idx) => {
          const isOpen = openFaq === idx;
          return (
            <div
              key={idx}
              className="rounded-2xl bg-slate-900 border border-slate-800 overflow-hidden shadow-lg transition"
            >
              <button
                onClick={() => setOpenFaq(isOpen ? null : idx)}
                className="w-full flex items-center justify-between p-6 text-left hover:bg-slate-850/50 transition"
              >
                <span className="font-bold text-white text-sm sm:text-base pr-4">{faq.q}</span>
                {isOpen ? <ChevronUp className="w-5 h-5 text-emerald-400 shrink-0" /> : <ChevronDown className="w-5 h-5 text-slate-400 shrink-0" />}
              </button>

              {isOpen && (
                <div className="px-6 pb-6 text-xs sm:text-sm text-slate-300 leading-relaxed border-t border-slate-800/60 pt-4 animate-fadeIn">
                  {faq.a}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
