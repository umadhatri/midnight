'use client';

import React from 'react';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { Cpu, ShieldCheck, CheckCircle2 } from 'lucide-react';

interface ProofProgressProps {
  currentStage: number; // 0: Idle, 1: Spending Ratio, 2: Revenue Range, 3: Cash Reserves, 4: Done
}

export const ProofProgress: React.FC<ProofProgressProps> = ({ currentStage }) => {
  const steps = [
    { id: 1, name: 'proveSpendingRatio Circuit', desc: 'Cross-evaluating compliant expenditure ratio' },
    { id: 2, name: 'proveRevenueRange Circuit', desc: 'Validating annual revenue bounds ($5M-$50M)' },
    { id: 3, name: 'proveReserves Circuit', desc: 'Verifying minimum cash reserve threshold ($1.0M)' },
  ];

  return (
    <div className="w-full p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-6 shadow-xl animate-fadeIn">
      <div className="flex items-center justify-between border-b border-slate-800 pb-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-blue-600/20 text-blue-400 animate-pulse">
            <Cpu className="w-6 h-6" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-white">Midnight ZK Proof Generation in Progress</h4>
            <p className="text-xs text-slate-400">Compiling circuits and creating zero-knowledge cryptographic proofs</p>
          </div>
        </div>
        <span className="text-xs font-mono px-2.5 py-1 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20 font-medium">
          Stage {Math.min(currentStage, 3)} of 3
        </span>
      </div>

      <div className="space-y-4">
        {steps.map((step) => {
          let statusText = 'Queued';
          let progress = 0;
          let color: 'blue' | 'emerald' | 'purple' = 'blue';

          if (currentStage > step.id) {
            statusText = 'Completed ✅';
            progress = 100;
            color = 'emerald';
          } else if (currentStage === step.id) {
            statusText = 'Evaluating Circuit...';
            progress = 65;
            color = 'blue';
          }

          return (
            <div key={step.id} className="p-3.5 rounded-xl bg-slate-950/60 border border-slate-800/80">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  {currentStage > step.id ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  ) : (
                    <ShieldCheck className={`w-4 h-4 ${currentStage === step.id ? 'text-blue-400 animate-pulse' : 'text-slate-600'}`} />
                  )}
                  <span className="text-xs font-semibold text-white">{step.name}</span>
                </div>
                <span className="text-[11px] text-slate-400 font-mono">{statusText}</span>
              </div>
              <p className="text-[11px] text-slate-400 mb-2">{step.desc}</p>
              <ProgressBar progressPct={progress} color={color} />
            </div>
          );
        })}
      </div>
    </div>
  );
};
