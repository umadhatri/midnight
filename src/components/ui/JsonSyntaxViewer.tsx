'use client';

import React, { useState } from 'react';
import { Copy, Check, Code } from 'lucide-react';

interface JsonSyntaxViewerProps {
  data: Record<string, unknown> | object;
  title?: string;
}

export const JsonSyntaxViewer: React.FC<JsonSyntaxViewerProps> = ({ data, title }) => {
  const [copied, setCopied] = useState(false);
  const jsonString = JSON.stringify(data, null, 2);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(jsonString);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback
    }
  };

  return (
    <div className="rounded-xl border border-slate-800 bg-slate-950 font-mono text-xs overflow-hidden shadow-xl">
      <div className="flex items-center justify-between px-4 py-2.5 bg-slate-900 border-b border-slate-800">
        <div className="flex items-center gap-2 text-slate-400">
          <Code className="w-4 h-4 text-emerald-400" />
          <span className="font-semibold text-slate-300">{title || 'Cryptographic Proof JSON Payload'}</span>
        </div>
        <button
          onClick={handleCopy}
          className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-sans transition"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-emerald-400" />
              <span className="text-emerald-400 font-medium">Copied!</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" />
              <span>Copy Proof</span>
            </>
          )}
        </button>
      </div>
      <div className="p-4 overflow-x-auto max-h-80 text-emerald-400/90 leading-relaxed bg-slate-950/90">
        <pre>{jsonString}</pre>
      </div>
    </div>
  );
};
