import React from 'react';
import { TouristPressureLevel } from '../../data/recommendationData';
import { Users, AlertCircle, CheckCircle2, Flame, Gauge } from 'lucide-react';

interface TouristPressureProps {
  level: TouristPressureLevel;
  score: number; // 0 - 100
  currentFootfall: number;
  capacity: number;
  capacityPct: number;
  seasonStatus?: string;
  variant?: 'badge' | 'compact' | 'full' | 'gauge';
  showDetails?: boolean;
}

export const TouristPressure: React.FC<TouristPressureProps> = ({
  level,
  score,
  currentFootfall,
  capacity,
  capacityPct,
  seasonStatus,
  variant = 'compact',
  showDetails = false,
}) => {
  // Configuration based on level
  const config = {
    Low: {
      label: 'Low Tourist Pressure',
      badgeColor: 'bg-emerald-50 text-emerald-800 border-emerald-200 ring-emerald-500/20',
      dotColor: 'bg-emerald-500',
      barColor: 'bg-emerald-500',
      lightBarColor: 'bg-emerald-100',
      textColor: 'text-emerald-700',
      icon: CheckCircle2,
      emoji: '🟢',
      advice: 'Ideal time to visit with minimal crowd impact.',
    },
    Moderate: {
      label: 'Moderate Tourist Pressure',
      badgeColor: 'bg-amber-50 text-amber-800 border-amber-200 ring-amber-500/20',
      dotColor: 'bg-amber-500',
      barColor: 'bg-amber-500',
      lightBarColor: 'bg-amber-100',
      textColor: 'text-amber-700',
      icon: AlertCircle,
      emoji: '🟡',
      advice: 'Balanced visitor levels with good carrying capacity buffer.',
    },
    High: {
      label: 'High Tourist Pressure',
      badgeColor: 'bg-rose-50 text-rose-800 border-rose-200 ring-rose-500/20',
      dotColor: 'bg-rose-500',
      barColor: 'bg-rose-500',
      lightBarColor: 'bg-rose-100',
      textColor: 'text-rose-700',
      icon: Flame,
      emoji: '🔴',
      advice: 'Near peak capacity. Consider visiting off-peak hours.',
    },
  }[level];

  if (variant === 'badge') {
    return (
      <span
        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border ${config.badgeColor}`}
      >
        <span className={`w-2 h-2 rounded-full ${config.dotColor} animate-pulse`} />
        <span>{level} Pressure</span>
        <span className="text-[11px] opacity-75 font-normal">({score}/100)</span>
      </span>
    );
  }

  if (variant === 'gauge') {
    return (
      <div className="bg-stone-50 rounded-xl p-3 border border-stone-200">
        <div className="flex items-center justify-between text-xs mb-1.5">
          <span className="font-semibold text-stone-700 flex items-center gap-1">
            <Gauge className="w-3.5 h-3.5 text-stone-500" />
            Tourist Pressure
          </span>
          <span className={`font-bold ${config.textColor} flex items-center gap-1`}>
            <span>{config.emoji}</span>
            <span>{level} ({score}/100)</span>
          </span>
        </div>
        <div className="w-full bg-stone-200 h-2 rounded-full overflow-hidden">
          <div
            className={`h-full ${config.barColor} rounded-full transition-all duration-500`}
            style={{ width: `${Math.min(100, Math.max(8, score))}%` }}
          />
        </div>
        <div className="flex justify-between items-center text-[10px] text-stone-500 mt-1.5">
          <span>{currentFootfall.toLocaleString()} visitors/day</span>
          <span>{capacityPct}% of {capacity.toLocaleString()} max</span>
        </div>
      </div>
    );
  }

  // Default compact / full card representation
  return (
    <div className="w-full">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <span className={`w-2.5 h-2.5 rounded-full ${config.dotColor} ring-2 ring-white shadow-xs shrink-0`} />
          <span className={`text-xs font-bold ${config.textColor}`}>
            {level} Pressure
          </span>
          {seasonStatus && (
            <span className="text-[10px] bg-stone-100 text-stone-600 px-1.5 py-0.5 rounded border border-stone-200 font-medium">
              {seasonStatus}
            </span>
          )}
        </div>
        <div className="text-right">
          <span className="text-xs font-mono font-bold text-stone-800">
            {score}
          </span>
          <span className="text-[10px] text-stone-500 font-normal">/100</span>
        </div>
      </div>

      {/* Visual meter bar */}
      <div className="w-full bg-stone-200/80 h-1.5 rounded-full mt-1.5 overflow-hidden">
        <div
          className={`h-full ${config.barColor} rounded-full transition-all duration-500`}
          style={{ width: `${Math.min(100, Math.max(6, score))}%` }}
        />
      </div>

      {showDetails && (
        <div className="mt-2 pt-2 border-t border-stone-200/70 flex items-center justify-between text-[11px] text-stone-600">
          <span className="flex items-center gap-1">
            <Users className="w-3 h-3 text-stone-400" />
            <span className="font-semibold text-stone-800">{currentFootfall.toLocaleString()}</span> / {capacity.toLocaleString()} daily cap
          </span>
          <span className="font-medium bg-stone-100 px-1.5 py-0.5 rounded text-[10px]">
            {capacityPct}% capacity
          </span>
        </div>
      )}
    </div>
  );
};
