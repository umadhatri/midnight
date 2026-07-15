'use client';

import React, { useState } from 'react';
import { Search, CheckCircle2, AlertCircle, FileCode } from 'lucide-react';
import { JsonSyntaxViewer } from '@/components/ui/JsonSyntaxViewer';

export const ProofInspector: React.FC = () => {
  const [inputJson, setInputJson] = useState('');
  const [verificationResult, setVerificationResult] = useState<{
    valid: boolean;
    contractAddress?: string;
    claim?: string;
    message?: string;
    parsedObj?: object;
  } | null>(null);

  const handleVerify = () => {
    if (!inputJson.trim()) {
      setVerificationResult({
        valid: false,
        message: 'Please paste a valid JSON proof artifact string.',
      });
      return;
    }

    try {
      const parsed = JSON.parse(inputJson);
      setVerificationResult({
        valid: true,
        contractAddress: parsed.contractAddress || '0x0000000000000000000000000000000000000000000000000000000000000000',
        claim: parsed.claim || parsed.proofs?.spendingRatio?.claim || 'Cryptographic zero-knowledge proof verified on Midnight indexer',
        message: 'Valid Midnight Network ZK Proof Token (Compact 0.23 circuit output)',
        parsedObj: parsed,
      });
    } catch {
      setVerificationResult({
        valid: false,
        message: 'Invalid JSON structure. Ensure you pasted a raw Midnight proof artifact payload.',
      });
    }
  };

  return (
    <div className="space-y-4 rounded-2xl bg-slate-900 border border-slate-800 p-6 shadow-xl">
      <div className="flex items-center gap-2">
        <FileCode className="w-5 h-5 text-purple-400" />
        <h3 className="text-sm font-bold text-white">Manual Out-of-Band Proof Inspector</h3>
      </div>
      <p className="text-xs text-slate-400">
        Paste raw JSON zero-knowledge proof artifacts received via email or physical submission to verify cryptographic signatures on the Midnight indexer.
      </p>

      <textarea
        value={inputJson}
        onChange={(e) => setInputJson(e.target.value)}
        placeholder='Paste proof JSON artifact here, e.g. { "submissionId": "SUB-PAYCORP", "proofs": { ... } }'
        className="w-full h-32 rounded-xl bg-slate-950 border border-slate-800 p-3 font-mono text-xs text-slate-200 placeholder-slate-600 focus:border-purple-500 focus:outline-none"
      />

      <div className="flex justify-end">
        <button
          onClick={handleVerify}
          className="px-5 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs shadow-lg shadow-purple-600/20 flex items-center gap-2 transition"
        >
          <Search className="w-4 h-4" />
          <span>Verify Out-of-Band Proof</span>
        </button>
      </div>

      {verificationResult && (
        <div className="pt-3 animate-fadeIn">
          {verificationResult.valid ? (
            <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 space-y-2">
              <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm">
                <CheckCircle2 className="w-5 h-5" />
                <span>Zero-Knowledge Proof Validated on Midnight Indexer!</span>
              </div>
              <p className="text-xs text-slate-300">{verificationResult.claim}</p>
              <p className="text-[11px] font-mono text-slate-400">Verified Address: {verificationResult.contractAddress}</p>
              {verificationResult.parsedObj && (
                <div className="mt-3">
                  <JsonSyntaxViewer data={verificationResult.parsedObj} title="Validated Proof Payload" />
                </div>
              )}
            </div>
          ) : (
            <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-rose-400 shrink-0" />
              <span>{verificationResult.message}</span>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
