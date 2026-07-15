'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { ShieldCheck, ChevronDown, Building2, Landmark, LogOut, Lock, Sparkles, Activity } from 'lucide-react';

export const Navbar: React.FC = () => {
  const pathname = usePathname();
  const { user, role, switchRole, openLoginModal } = useAuth();
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'How It Works', href: '/how-it-works' },
    { name: 'Fintech Portal', href: '/dashboard', badge: 'Issuer', roleReq: 'fintech_officer' },
    { name: 'Audit Portal', href: '/verify', badge: 'Auditor', roleReq: 'regulator_auditor' },
    { name: 'Knowledge Base', href: '/learn-more' },
    { name: 'About Specs', href: '/about' },
  ];

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-800/80 bg-[#070b14]/85 backdrop-blur-xl">
      {/* Top Subtle Gradient Border Line */}
      <div className="h-[2px] w-full bg-gradient-to-r from-blue-600 via-emerald-500 to-purple-600" />

      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="relative flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-tr from-blue-600 via-teal-500 to-emerald-400 p-0.5 shadow-lg shadow-emerald-500/20 group-hover:scale-105 transition-transform duration-300">
            <div className="flex h-full w-full items-center justify-center rounded-[14px] bg-[#070b14]">
              <ShieldCheck className="h-6 w-6 text-emerald-400 group-hover:rotate-6 transition-transform" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-lg text-white tracking-tight font-sans">
                Privacy<span className="text-emerald-400">Verified</span>
              </span>
              <span className="rounded-full bg-emerald-500/10 px-2 py-0.5 text-[10px] font-bold text-emerald-400 border border-emerald-500/20 shadow-sm flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                Compact 0.23
              </span>
            </div>
            <p className="text-[11px] text-slate-400 font-medium">Midnight ZK Compliance Suite</p>
          </div>
        </Link>

        {/* Navigation Links */}
        <nav className="hidden md:flex items-center gap-1 bg-slate-900/60 p-1.5 rounded-2xl border border-slate-800/80 backdrop-blur-md">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            const isRoleMatch = link.roleReq && role === link.roleReq;

            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative px-3.5 py-1.5 text-xs font-semibold rounded-xl transition-all duration-200 flex items-center gap-1.5 ${
                  isActive
                    ? 'text-white bg-slate-800 shadow-md border border-slate-700/80'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
                }`}
              >
                {link.name}
                {link.badge && (
                  <span
                    className={`text-[9px] px-1.5 py-0.2 rounded-md font-extrabold tracking-wider uppercase ${
                      link.badge === 'Issuer'
                        ? 'bg-blue-500/20 text-blue-300 border border-blue-500/30'
                        : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                    }`}
                  >
                    {link.badge}
                  </span>
                )}
                {isRoleMatch && (
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shadow-sm shadow-emerald-400" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Active Role Control & Persona Quick Switcher */}
        <div className="flex items-center gap-3">
          <div className="relative">
            <button
              onClick={() => setDropdownOpen(!dropdownOpen)}
              className="flex items-center gap-2.5 px-3.5 py-2 rounded-2xl bg-slate-900/90 border border-slate-800 hover:border-slate-700 text-xs transition shadow-lg hover:shadow-emerald-500/5"
            >
              {role === 'fintech_officer' && (
                <div className="flex items-center gap-2">
                  <div className="p-1 rounded-lg bg-blue-500/20 text-blue-400">
                    <Building2 className="w-3.5 h-3.5" />
                  </div>
                  <div className="text-left">
                    <span className="block font-bold text-white leading-none">PayCorp Inc.</span>
                    <span className="text-[10px] text-blue-400 font-medium">Fintech Officer</span>
                  </div>
                </div>
              )}

              {role === 'regulator_auditor' && (
                <div className="flex items-center gap-2">
                  <div className="p-1 rounded-lg bg-emerald-500/20 text-emerald-400">
                    <Landmark className="w-3.5 h-3.5" />
                  </div>
                  <div className="text-left">
                    <span className="block font-bold text-white leading-none">FinCEN Bureau</span>
                    <span className="text-[10px] text-emerald-400 font-medium">Regulator Auditor</span>
                  </div>
                </div>
              )}

              {role === 'guest' && (
                <div className="flex items-center gap-2 text-slate-400">
                  <Lock className="w-3.5 h-3.5" />
                  <span className="font-semibold text-white">Select Persona</span>
                </div>
              )}

              <ChevronDown className="w-3.5 h-3.5 text-slate-400 ml-1" />
            </button>

            {/* Quick Persona Switcher Dropdown */}
            {dropdownOpen && (
              <div className="absolute right-0 mt-2 w-72 rounded-2xl bg-slate-900 border border-slate-800 shadow-2xl p-2 z-50 animate-fadeIn backdrop-blur-xl">
                <div className="px-3.5 py-2.5 border-b border-slate-800 mb-1">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    Active Session Role
                  </p>
                  <p className="text-xs font-bold text-white truncate">{user?.name || 'Guest User'}</p>
                  <p className="text-[11px] text-slate-400 truncate">{user?.organization || 'No organization set'}</p>
                </div>

                <div className="space-y-1">
                  <button
                    onClick={() => {
                      switchRole('fintech_officer');
                      setDropdownOpen(false);
                    }}
                    className={`w-full flex items-center justify-between p-2.5 rounded-xl text-xs font-semibold transition ${
                      role === 'fintech_officer'
                        ? 'bg-blue-600/20 border border-blue-500/30 text-blue-300 font-bold'
                        : 'text-slate-300 hover:bg-slate-800'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <Building2 className="w-4 h-4 text-blue-400" />
                      <div className="text-left">
                        <span className="block text-white">Fintech Officer View</span>
                        <span className="text-[10px] text-slate-400 font-normal">Upload CSV & Run Circuits</span>
                      </div>
                    </div>
                    {role === 'fintech_officer' && <span className="w-2 h-2 rounded-full bg-blue-400" />}
                  </button>

                  <button
                    onClick={() => {
                      switchRole('regulator_auditor');
                      setDropdownOpen(false);
                    }}
                    className={`w-full flex items-center justify-between p-2.5 rounded-xl text-xs font-semibold transition ${
                      role === 'regulator_auditor'
                        ? 'bg-emerald-600/20 border border-emerald-500/30 text-emerald-300 font-bold'
                        : 'text-slate-300 hover:bg-slate-800'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <Landmark className="w-4 h-4 text-emerald-400" />
                      <div className="text-left">
                        <span className="block text-white">Regulator Audit View</span>
                        <span className="text-[10px] text-slate-400 font-normal">Filing Inbox & Verification</span>
                      </div>
                    </div>
                    {role === 'regulator_auditor' && <span className="w-2 h-2 rounded-full bg-emerald-400" />}
                  </button>

                  <button
                    onClick={() => {
                      setDropdownOpen(false);
                      openLoginModal();
                    }}
                    className="w-full flex items-center gap-2 p-2.5 rounded-xl text-xs font-semibold text-slate-400 hover:text-white hover:bg-slate-800/80 transition border-t border-slate-800 mt-1"
                  >
                    <Sparkles className="w-4 h-4 text-amber-400" />
                    <span>Open Persona Preset Switcher</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
