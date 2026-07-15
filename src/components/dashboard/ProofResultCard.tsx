'use client';

import React, { useState } from 'react';
import { Badge } from '@/components/ui/Badge';
import { JsonSyntaxViewer } from '@/components/ui/JsonSyntaxViewer';
import { SingleProofArtifact } from '@/services/proofService';
import { CheckCircle2, XCircle, ChevronDown, ChevronUp, ExternalLink, Hash, Clock } from 'lucide-react';

interface ProofResultCardProps {
  artifact: SingleProofArtifact;
}

export const ProofResultCard: React.FC<ProofResultCardProps> = ({ artifact }) => {
  const [showJson, setShowJson] = useState(false);

  return (
    <div className="rounded-2xl bg-slate-900 border border-slate-800 p-6 shadow-xl space-y-4 hover:border-slate-700 transition">
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <h4 className="text-base font-bold text-white">{artifact.title}</h4>
            <Badge
              variant={artifact.verified ? 'success' : 'danger'}
              icon={artifact.verified ? <CheckCircle2 className="w-3.5 h-3.5" /> : <XCircle className="w-3.5 h-3.5" />}
            >
              {artifact.verified ? 'Verified on Midnight' : 'Non-Compliant'}
            </Badge>
          </div>
          <p className="text-xs font-semibold text-emerald-400">{artifact.claim}</p>
          <p className="text-xs text-slate-400 mt-0.5">{artifact.subtext}</p>
        </div>
      </div>

      {/* Metadata Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] bg-slate-950/60 p-3 rounded-xl border border-slate-800/80 font-mono text-slate-400">
        <div className="flex items-center gap-1.5 truncate">
          <Hash className="w-3.5 h-3.5 text-blue-400 shrink-0" />
          <span className="text-slate-500">Tx:</span>
          <span className="text-slate-300 truncate">{artifact.txHash}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <Clock className="w-3.5 h-3.5 text-purple-400 shrink-0" />
          <span className="text-slate-500">Block:</span>
          <span className="text-slate-300">#{artifact.blockNumber}</span>
          <span className="text-slate-500 ml-auto">{new Date(artifact.timestamp).toLocaleTimeString()}</span>
        </div>
      </div>

      {/* Toggle JSON */}
      <div className="pt-2 flex items-center justify-between border-t border-slate-800">
        <button
          onClick={() => setShowJson(!showJson)}
          className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-white transition"
        >
          <span>{showJson ? 'Hide Proof Payload' : 'Inspect ZK Circuit Proof'}</span>
          {showJson ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </button>

        <a
          href={`https://preprod.midnight.network/tx/${artifact.txHash}`}
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-1 text-[11px] text-blue-400 hover:underline"
        >
          <span>Explorer</span>
          <ExternalLink className="w-3 h-3" />
        </a>
      </div>

      {/* JSON Syntax Viewer */}
      {showJson && (
        <div className="pt-2 animate-fadeIn">
          <JsonSyntaxViewer data={artifact.proofData} title={`${artifact.circuitId} Output`} />
        </div>
      )}
    </div>
  );
};
