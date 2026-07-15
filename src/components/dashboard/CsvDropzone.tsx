'use client';

import React, { useState } from 'react';
import { Upload, FileText, Sparkles, AlertCircle, Trash2 } from 'lucide-react';
import { parseFinancialCsv, SAMPLE_FINANCIAL_CSV, ParsedFinancialData } from '@/services/csvParser';

interface CsvDropzoneProps {
  onDataParsed: (parsed: ParsedFinancialData, rawCsv: string) => void;
}

export const CsvDropzone: React.FC<CsvDropzoneProps> = ({ onDataParsed }) => {
  const [dragActive, setDragActive] = useState(false);
  const [currentCsv, setCurrentCsv] = useState<string | null>(null);
  const [parsedSummary, setParsedSummary] = useState<ParsedFinancialData | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleProcessCsv = (csvText: string) => {
    try {
      setErrorMsg(null);
      const summary = parseFinancialCsv(csvText);
      if (summary.validRows === 0) {
        setErrorMsg('No valid financial transactions found in CSV. Please verify line formatting.');
        return;
      }
      setCurrentCsv(csvText);
      setParsedSummary(summary);
      onDataParsed(summary, csvText);
    } catch {
      setErrorMsg('Failed to parse CSV file. Ensure values are formatted as amount,category.');
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const text = event.target?.result as string;
        handleProcessCsv(text);
      };
      reader.readAsText(file);
    }
  };

  const handleLoadSample = () => {
    handleProcessCsv(SAMPLE_FINANCIAL_CSV);
  };

  const handleClear = () => {
    setCurrentCsv(null);
    setParsedSummary(null);
    setErrorMsg(null);
  };

  return (
    <div className="w-full space-y-6">
      {/* Upload Drop Area */}
      {!parsedSummary ? (
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setDragActive(true);
          }}
          onDragLeave={() => setDragActive(false)}
          onDrop={(e) => {
            e.preventDefault();
            setDragActive(false);
            const file = e.dataTransfer.files?.[0];
            if (file) {
              const reader = new FileReader();
              reader.onload = (event) => handleProcessCsv(event.target?.result as string);
              reader.readAsText(file);
            }
          }}
          className={`relative border-2 border-dashed rounded-2xl p-8 sm:p-12 text-center transition-all duration-200 ${
            dragActive
              ? 'border-emerald-400 bg-emerald-500/10 scale-[1.01]'
              : 'border-slate-800 bg-slate-900/60 hover:border-slate-700 hover:bg-slate-900'
          }`}
        >
          <div className="mx-auto w-16 h-16 rounded-2xl bg-blue-600/10 border border-blue-500/20 text-blue-400 flex items-center justify-center mb-4">
            <Upload className="w-8 h-8" />
          </div>
          <h3 className="text-lg font-bold text-white mb-1">Upload Financial Transactions (CSV)</h3>
          <p className="text-xs text-slate-400 max-w-md mx-auto mb-6">
            Drag and drop your transaction ledger file or click to browse. Raw transaction records stay on your machine—only zero-knowledge proofs are submitted to Midnight.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <label className="cursor-pointer px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold text-xs shadow-lg shadow-blue-600/20 transition">
              <span>Select CSV File</span>
              <input type="file" accept=".csv,.txt" onChange={handleFileUpload} className="hidden" />
            </label>

            <button
              onClick={handleLoadSample}
              className="px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-xs border border-slate-700 flex items-center gap-2 transition"
            >
              <Sparkles className="w-4 h-4 text-emerald-400" />
              <span>Load Realistic Sample Dataset</span>
            </button>
          </div>

          {errorMsg && (
            <div className="mt-4 p-3 rounded-lg bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs flex items-center justify-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}
        </div>
      ) : (
        /* Parsed Summary Table & File Indicator */
        <div className="space-y-4 animate-fadeIn">
          <div className="flex items-center justify-between p-4 rounded-xl bg-slate-900 border border-slate-800">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-lg bg-emerald-500/10 text-emerald-400">
                <FileText className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs font-semibold text-white">Financial Ledger Parsed Successfully</p>
                <p className="text-[11px] text-slate-400">
                  {parsedSummary.validRows} ledger entries • Spending Ratio: {parsedSummary.spendingRatioPct}%
                </p>
              </div>
            </div>

            <button
              onClick={handleClear}
              className="p-2 text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 rounded-lg transition text-xs flex items-center gap-1"
            >
              <Trash2 className="w-4 h-4" />
              <span className="hidden sm:inline">Clear Data</span>
            </button>
          </div>

          {/* Quick Preview Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800">
              <p className="text-[11px] text-slate-400">Compliant Expenditures</p>
              <p className="text-base font-bold text-emerald-400">
                ${parsedSummary.compliantAmount.toLocaleString()} USD
              </p>
              <p className="text-[10px] text-slate-500 mt-0.5">Ratio: {parsedSummary.spendingRatioPct}%</p>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800">
              <p className="text-[11px] text-slate-400">Annual Revenue</p>
              <p className="text-base font-bold text-blue-400">
                ${parsedSummary.revenueAmount.toLocaleString()} USD
              </p>
              <p className="text-[10px] text-slate-500 mt-0.5">Bounds: $5M - $50M</p>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800">
              <p className="text-[11px] text-slate-400">Cash Reserves Cushion</p>
              <p className="text-base font-bold text-purple-400">
                ${parsedSummary.reservesAmount.toLocaleString()} USD
              </p>
              <p className="text-[10px] text-slate-500 mt-0.5">Threshold: ≥ $1.0M</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
