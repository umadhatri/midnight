'use client';

import React from 'react';
import { useAuth } from '@/context/AuthContext';
import { Building2, Landmark, ShieldCheck, X, ArrowRight } from 'lucide-react';

export const LoginModal: React.FC = () => {
  const { isLoginModalOpen, closeLoginModal, loginAsPreset, user } = useAuth();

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
            <h2 className="text-xl font-bold text-white">Select Persona & Access Portal</h2>
            <p className="text-sm text-slate-400">Experience Midnight ZK compliance from both perspectives</p>
          </div>
        </div>

        {/* Preset Cards */}
        <div className="space-y-4 my-6">
          {/* Fintech Officer Card */}
          <button
            onClick={() => loginAsPreset('fintech')}
            className={`w-full group text-left p-4 rounded-xl border transition-all duration-200 flex items-center justify-between ${
              user?.role === 'fintech_officer'
                ? 'border-emerald-500/60 bg-emerald-500/10 shadow-lg shadow-emerald-500/10'
                : 'border-slate-800 bg-slate-850 hover:border-blue-500/50 hover:bg-slate-800/80'
            }`}
          >
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-lg bg-blue-600/20 text-blue-400 group-hover:scale-105 transition">
                <Building2 className="w-6 h-6" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-white">Fintech Compliance Officer</span>
                  <span className="text-xs px-2 py-0.5 rounded-full bg-blue-500/20 text-blue-300 font-medium">
                    Enterprise
                  </span>
                </div>
                <p className="text-xs text-slate-400 mt-1">
                  PayCorp Inc. • Upload CSVs, run Midnight Compact circuits, dispatch proofs to regulators.
                </p>
              </div>
            </div>
            <ArrowRight className="w-5 h-5 text-slate-400 group-hover:text-blue-400 group-hover:translate-x-1 transition" />
          </button>

          {/* Regulator / Auditor Card */}
          <button
            onClick={() => loginAsPreset('regulator')}
            className={`w-full group text-left p-4 rounded-xl border transition-all duration-200 flex items-center justify-between ${
              user?.role === 'regulator_auditor'
                ? 'border-emerald-500/60 bg-emerald-500/10 shadow-lg shadow-emerald-500/10'
                : 'border-slate-800 bg-slate-850 hover:border-emerald-500/50 hover:bg-slate-800/80'
            }`}
          >
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-lg bg-emerald-600/20 text-emerald-400 group-hover:scale-105 transition">
                <Landmark className="w-6 h-6" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-white">Regulator / Financial Auditor</span>
                  <span className="text-xs px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-medium">
                    Regulatory Agency
                  </span>
                </div>
                <p className="text-xs text-slate-400 mt-1">
                  FinCEN Bureau • Review filing inbox, verify zero-knowledge claims on Midnight, issue certificates.
                </p>
              </div>
            </div>
            <ArrowRight className="w-5 h-5 text-slate-400 group-hover:text-emerald-400 group-hover:translate-x-1 transition" />
          </button>
        </div>

        {/* Modal Footer */}
        <div className="pt-4 border-t border-slate-800 text-center">
          <p className="text-xs text-slate-500">
            Hackathon Preset Switcher • Zero passwords required for demo testing
          </p>
        </div>
      </div>
    </div>
  );
};
