'use client';

import React from 'react';
import { useAuth } from '@/context/AuthContext';
import { Building2, Landmark, ShieldCheck, X, ArrowRight, Wallet, Loader2, ExternalLink } from 'lucide-react';

export const LoginModal: React.FC = () => {
  const {
    isLoginModalOpen,
    closeLoginModal,
    loginAsPreset,
    user,
    connectExtensionWallet,
    isConnectingWallet,
    walletError,
    walletAddress,
  } = useAuth();

  if (!isLoginModalOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-md p-4 animate-fadeIn">
      <div className="relative w-full max-w-lg rounded-2xl bg-slate-900 border border-slate-800 p-6 sm:p-8 shadow-2xl shadow-emerald-500/10">
        {/* Close Button */}
        <button
          onClick={closeLoginModal}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-blue-600 to-emerald-500 flex items-center justify-center shadow-lg shadow-blue-500/20">
            <ShieldCheck className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-white">Select Persona or Connect Wallet</h2>
            <p className="text-sm text-slate-400">Midnight Network Zero-Knowledge Authentication</p>
          </div>
        </div>

        {/* 1AM Browser Wallet Section */}
        <div className="p-4 rounded-xl bg-gradient-to-r from-emerald-500/10 via-teal-500/10 to-blue-500/10 border border-emerald-500/30 mb-6 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Wallet className="w-5 h-5 text-emerald-400" />
              <span className="font-bold text-white text-sm">1AM Midnight Browser Wallet</span>
            </div>
            <a
              href="https://1am.xyz/developers#quick-start"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[11px] text-emerald-400 hover:underline flex items-center gap-1 font-semibold"
            >
              <span>1AM Docs</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>

          <p className="text-xs text-slate-300">
            Connect your installed 1AM Browser Extension. Zero dust needed — the 1AM Proof Station sponsors all fee proof generation.
          </p>

          {walletError && (
            <div className="p-2.5 rounded-lg bg-red-500/10 border border-red-500/30 text-red-300 text-xs font-medium">
              {walletError}
            </div>
          )}

          <button
            onClick={connectExtensionWallet}
            disabled={isConnectingWallet}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-extrabold text-xs shadow-lg shadow-emerald-600/20 flex items-center justify-center gap-2 transition hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50"
          >
            {isConnectingWallet ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Detecting & Connecting 1AM Extension...</span>
              </>
            ) : (
              <>
                <Wallet className="w-4 h-4" />
                <span>{walletAddress ? `Connected: ${walletAddress.slice(0, 16)}...` : 'Connect 1AM / Lace Browser Extension'}</span>
              </>
            )}
          </button>
        </div>

        <div className="relative flex py-2 items-center">
          <div className="flex-grow border-t border-slate-800" />
          <span className="flex-shrink mx-4 text-[11px] text-slate-500 uppercase tracking-widest font-bold">Or Select Hackathon Demo Persona</span>
          <div className="flex-grow border-t border-slate-800" />
        </div>

        {/* Preset Cards */}
        <div className="space-y-3 my-4">
          {/* Fintech Officer Card */}
          <button
            onClick={() => loginAsPreset('fintech')}
            className={`w-full group text-left p-3.5 rounded-xl border transition-all duration-200 flex items-center justify-between ${
              user?.role === 'fintech_officer' && !walletAddress
                ? 'border-emerald-500/60 bg-emerald-500/10 shadow-lg shadow-emerald-500/10'
                : 'border-slate-800 bg-slate-850 hover:border-blue-500/50 hover:bg-slate-800/80'
            }`}
          >
            <div className="flex items-start gap-3">
              <div className="p-2.5 rounded-lg bg-blue-600/20 text-blue-400 group-hover:scale-105 transition shrink-0">
                <Building2 className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-white text-xs sm:text-sm">PayCorp Global (Fintech Officer)</span>
                </div>
                <p className="text-[11px] text-slate-400 mt-0.5">
                  Preset Fintech Compliance Officer • Upload ledger CSVs & run Compact proofs.
                </p>
              </div>
            </div>
            <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-blue-400 group-hover:translate-x-1 transition shrink-0" />
          </button>

          {/* Regulator / Auditor Card */}
          <button
            onClick={() => loginAsPreset('regulator')}
            className={`w-full group text-left p-3.5 rounded-xl border transition-all duration-200 flex items-center justify-between ${
              user?.role === 'regulator_auditor'
                ? 'border-emerald-500/60 bg-emerald-500/10 shadow-lg shadow-emerald-500/10'
                : 'border-slate-800 bg-slate-850 hover:border-emerald-500/50 hover:bg-slate-800/80'
            }`}
          >
            <div className="flex items-start gap-3">
              <div className="p-2.5 rounded-lg bg-emerald-600/20 text-emerald-400 group-hover:scale-105 transition shrink-0">
                <Landmark className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-white text-xs sm:text-sm">FinCEN Bureau (Regulator Auditor)</span>
                </div>
                <p className="text-[11px] text-slate-400 mt-0.5">
                  Preset Regulatory Auditor • Review submissions inbox, verify claims & issue certificates.
                </p>
              </div>
            </div>
            <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-emerald-400 group-hover:translate-x-1 transition shrink-0" />
          </button>
        </div>

        {/* Modal Footer */}
        <div className="pt-3 border-t border-slate-800 text-center">
          <p className="text-[11px] text-slate-500">
            Powered by 1AM Wallet Extension & Midnight Compact 0.23 ZK Framework
          </p>
        </div>
      </div>
    </div>
  );
};
