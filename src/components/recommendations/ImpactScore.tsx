import React from 'react';
import { ShieldCheck, HeartHandshake, TreePine, Leaf, Info } from 'lucide-react';

interface ImpactScoreProps {
  label: string;
  score: number; // 0 - 100
  type: 'community' | 'conservation' | 'environmental' | 'regenerative' | 'pressure';
  sublabel?: string;
  size?: 'sm' | 'md' | 'lg';
  showBar?: boolean;
  tooltip?: string;
}

export const ImpactScore: React.FC<ImpactScoreProps> = ({
  label,
  score,
  type,
  sublabel,
  size = 'md',
  showBar = true,
  tooltip,
}) => {
  const getTheme = () => {
    switch (type) {
      case 'community':
        return {
          icon: HeartHandshake,
          iconColor: 'text-amber-700',
          bgColor: 'bg-amber-50',
          borderColor: 'border-amber-200',
          barColor: 'bg-amber-500',
          textColor: 'text-amber-900',
        };
      case 'conservation':
        return {
          icon: TreePine,
          iconColor: 'text-emerald-700',
          bgColor: 'bg-emerald-50',
          borderColor: 'border-emerald-200',
          barColor: 'bg-emerald-600',
          textColor: 'text-emerald-900',
        };
      case 'environmental':
        return {
          icon: Leaf,
          iconColor: 'text-teal-700',
          bgColor: 'bg-teal-50',
          borderColor: 'border-teal-200',
          barColor: 'bg-teal-600',
          textColor: 'text-teal-900',
        };
      case 'pressure':
        return {
          icon: ShieldCheck,
          iconColor: score < 40 ? 'text-emerald-700' : score < 70 ? 'text-amber-700' : 'text-rose-700',
          bgColor: score < 40 ? 'bg-emerald-50' : score < 70 ? 'bg-amber-50' : 'bg-rose-50',
          borderColor: score < 40 ? 'border-emerald-200' : score < 70 ? 'border-amber-200' : 'border-rose-200',
          barColor: score < 40 ? 'bg-emerald-500' : score < 70 ? 'bg-amber-500' : 'bg-rose-500',
          textColor: score < 40 ? 'text-emerald-900' : score < 70 ? 'text-amber-900' : 'text-rose-900',
        };
      case 'regenerative':
      default:
        return {
          icon: ShieldCheck,
          iconColor: 'text-nature-700',
          bgColor: 'bg-nature-50',
          borderColor: 'border-nature-200',
          barColor: 'bg-nature-700',
          textColor: 'text-nature-950',
        };
    }
  };

  const theme = getTheme();
  const Icon = theme.icon;

  if (size === 'sm') {
    return (
      <div className={`p-2 rounded-xl border ${theme.borderColor} ${theme.bgColor} flex flex-col justify-between`}>
        <div className="flex items-center justify-between gap-1 mb-1">
          <span className="text-[11px] font-semibold text-stone-600 truncate flex items-center gap-1">
            <Icon className={`w-3 h-3 ${theme.iconColor} shrink-0`} />
            <span>{label}</span>
          </span>
          <span className={`text-xs font-mono font-bold ${theme.textColor}`}>
            {score}
            <span className="text-[10px] text-stone-400 font-normal">/100</span>
          </span>
        </div>
        {showBar && (
          <div className="w-full bg-stone-200/80 h-1.5 rounded-full overflow-hidden">
            <div
              className={`h-full ${theme.barColor} rounded-full transition-all duration-500`}
              style={{ width: `${Math.min(100, Math.max(8, score))}%` }}
            />
          </div>
        )}
      </div>
    );
  }

  if (size === 'lg') {
    return (
      <div className={`p-4 rounded-2xl border ${theme.borderColor} ${theme.bgColor} space-y-2`}>
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-2">
            <div className={`p-2 rounded-xl bg-white shadow-xs border ${theme.borderColor}`}>
              <Icon className={`w-5 h-5 ${theme.iconColor}`} />
            </div>
            <div>
              <h4 className="text-sm font-bold text-stone-900">{label}</h4>
              {sublabel && <p className="text-xs text-stone-500">{sublabel}</p>}
            </div>
          </div>
          <div className="text-right">
            <div className={`text-xl font-mono font-extrabold ${theme.textColor}`}>
              {score}
              <span className="text-xs text-stone-400 font-normal">/100</span>
            </div>
            {tooltip && (
              <span className="text-[10px] text-stone-500 flex items-center justify-end gap-0.5">
                <Info className="w-2.5 h-2.5" /> Verified
              </span>
            )}
          </div>
        </div>

        {showBar && (
          <div className="w-full bg-white/80 h-2 rounded-full overflow-hidden border border-stone-200/50">
            <div
              className={`h-full ${theme.barColor} rounded-full transition-all duration-500`}
              style={{ width: `${Math.min(100, Math.max(8, score))}%` }}
            />
          </div>
        )}
      </div>
    );
  }

  // Medium (standard card metric)
  return (
    <div className={`p-2.5 rounded-xl border ${theme.borderColor} ${theme.bgColor}`}>
      <div className="flex items-center justify-between gap-1 mb-1">
        <span className="text-xs font-semibold text-stone-700 flex items-center gap-1.5">
          <Icon className={`w-3.5 h-3.5 ${theme.iconColor} shrink-0`} />
          <span className="truncate">{label}</span>
        </span>
        <span className={`text-xs font-mono font-bold ${theme.textColor}`}>
          {score}
          <span className="text-[10px] text-stone-400 font-normal">/100</span>
        </span>
      </div>

      {showBar && (
        <div className="w-full bg-stone-200/90 h-1.5 rounded-full overflow-hidden">
          <div
            className={`h-full ${theme.barColor} rounded-full transition-all duration-500`}
            style={{ width: `${Math.min(100, Math.max(8, score))}%` }}
          />
        </div>
      )}

      {sublabel && (
        <p className="text-[10px] text-stone-500 mt-1 truncate">{sublabel}</p>
      )}
    </div>
  );
};
