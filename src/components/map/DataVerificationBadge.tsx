import React, { useState } from 'react';
import { ShieldCheck, AlertCircle, Info, Database, Clock, HelpCircle } from 'lucide-react';

interface DataVerificationBadgeProps {
  status: 'Verified' | 'Pending verification';
  source: string;
  lastUpdated: string;
  validatorAgency?: string;
  isDemoData?: boolean;
  compact?: boolean;
  className?: string;
}

export const DataVerificationBadge: React.FC<DataVerificationBadgeProps> = ({
  status,
  source,
  lastUpdated,
  validatorAgency,
  isDemoData = true,
  compact = false,
  className = '',
}) => {
  const [showTooltip, setShowTooltip] = useState(false);

  const isVerified = status === 'Verified';

  if (compact) {
    return (
      <div className={`relative inline-flex items-center gap-1.5 ${className}`}>
        <span
          className={`inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded-md border ${
            isVerified
              ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
              : 'bg-amber-50 text-amber-800 border-amber-200'
          }`}
        >
          {isVerified ? (
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
          ) : (
            <AlertCircle className="w-3.5 h-3.5 text-amber-600" />
          )}
          <span>{status}</span>
        </span>

        {isDemoData && (
          <span className="inline-flex items-center text-[10px] font-medium px-1.5 py-0.5 rounded bg-stone-100 text-stone-600 border border-stone-200">
            Demo Data — Not Real-Time
          </span>
        )}

        <button
          type="button"
          aria-label="View methodology disclaimer"
          onMouseEnter={() => setShowTooltip(true)}
          onMouseLeave={() => setShowTooltip(false)}
          onClick={() => setShowTooltip(!showTooltip)}
          className="text-stone-400 hover:text-stone-600 transition-colors p-0.5 rounded"
        >
          <HelpCircle className="w-3.5 h-3.5" />
        </button>

        {showTooltip && (
          <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-64 p-2.5 bg-stone-900 text-stone-100 text-xs rounded-xl shadow-xl z-50 pointer-events-none text-left leading-relaxed">
            <p className="font-semibold text-emerald-400 mb-1">Methodology Note</p>
            <p className="text-[11px] text-stone-300">
              Scores are calculated from available tourism, environmental and community data. They should be treated as indicators rather than absolute measurements.
            </p>
            <div className="absolute top-full left-1/2 -translate-x-1/2 -mt-1 border-4 border-transparent border-t-stone-900"></div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className={`bg-stone-50/90 rounded-2xl p-4 border border-stone-200/80 text-left space-y-2.5 ${className}`}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span
            className={`inline-flex items-center gap-1.5 text-xs font-bold px-2.5 py-1 rounded-lg border shadow-xs ${
              isVerified
                ? 'bg-emerald-500/10 text-emerald-800 border-emerald-300/80'
                : 'bg-amber-500/10 text-amber-800 border-amber-300/80'
            }`}
          >
            {isVerified ? (
              <ShieldCheck className="w-4 h-4 text-emerald-700" />
            ) : (
              <AlertCircle className="w-4 h-4 text-amber-700" />
            )}
            <span>{isVerified ? '✓ Data Verified' : '⚠ Pending Verification'}</span>
          </span>

          {isDemoData && (
            <span className="inline-flex items-center text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-md bg-stone-200/80 text-stone-700 border border-stone-300">
              Demo Data — Not Real-Time
            </span>
          )}
        </div>

        <div className="relative">
          <button
            type="button"
            aria-label="View methodology note"
            onMouseEnter={() => setShowTooltip(true)}
            onMouseLeave={() => setShowTooltip(false)}
            onClick={() => setShowTooltip(!showTooltip)}
            className="flex items-center gap-1 text-xs text-stone-500 hover:text-stone-800 transition-colors"
          >
            <Info className="w-3.5 h-3.5 text-stone-400" />
            <span className="text-[11px] underline decoration-stone-300 underline-offset-2">Disclaimer</span>
          </button>

          {showTooltip && (
            <div className="absolute right-0 bottom-full mb-2 w-72 p-3 bg-stone-900 text-stone-100 text-xs rounded-xl shadow-2xl z-50 text-left leading-relaxed">
              <p className="font-bold text-emerald-400 mb-1">Indicator Disclaimer</p>
              <p className="text-[11px] text-stone-300">
                “Scores are calculated from available tourism, environmental and community data. They should be treated as indicators rather than absolute measurements.”
              </p>
              <div className="absolute top-full right-4 -mt-1 border-4 border-transparent border-t-stone-900"></div>
            </div>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] text-stone-600 pt-1 border-t border-stone-200/60">
        <div className="flex items-center gap-1.5 truncate">
          <Database className="w-3.5 h-3.5 text-stone-400 shrink-0" />
          <span className="text-stone-500 font-medium">Source:</span>
          <span className="font-semibold text-stone-700 truncate" title={source}>
            {source}
          </span>
        </div>

        <div className="flex items-center gap-1.5 sm:justify-end">
          <Clock className="w-3.5 h-3.5 text-stone-400 shrink-0" />
          <span className="text-stone-500 font-medium">Last Updated:</span>
          <span className="font-semibold text-stone-700">{lastUpdated}</span>
        </div>
      </div>

      {validatorAgency && (
        <p className="text-[10px] text-stone-500 italic">
          Audited by: <span className="text-stone-700 font-medium">{validatorAgency}</span>
        </p>
      )}
    </div>
  );
};
