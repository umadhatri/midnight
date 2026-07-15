import React from 'react';

interface ProgressBarProps {
  progressPct: number; // 0 to 100
  label?: string;
  statusText?: string;
  color?: 'blue' | 'emerald' | 'purple';
}

export const ProgressBar: React.FC<ProgressBarProps> = ({
  progressPct,
  label,
  statusText,
  color = 'emerald',
}) => {
  const colorGradients = {
    emerald: 'from-emerald-600 to-teal-400',
    blue: 'from-blue-600 to-cyan-400',
    purple: 'from-purple-600 to-indigo-400',
  };

  const clampedPct = Math.min(100, Math.max(0, progressPct));

  return (
    <div className="w-full space-y-2">
      {(label || statusText) && (
        <div className="flex justify-between items-center text-xs">
          {label && <span className="font-medium text-slate-300">{label}</span>}
          {statusText && <span className="text-slate-400 font-mono">{statusText}</span>}
        </div>
      )}
      <div className="relative w-full h-2.5 bg-slate-900 rounded-full overflow-hidden border border-slate-800">
        <div
          className={`h-full bg-gradient-to-r ${colorGradients[color]} transition-all duration-300 rounded-full shadow-lg shadow-emerald-500/20`}
          style={{ width: `${clampedPct}%` }}
        />
      </div>
    </div>
  );
};
