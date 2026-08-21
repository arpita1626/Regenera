import React, { useState } from 'react';
import { Leaf, ChevronDown, ChevronUp, Droplets, Trash2, Footprints, Trees, Sparkles } from 'lucide-react';
import { SustainabilityMetricBreakdown } from '../../data/mapData';

interface SustainabilityScoreProps {
  score: number;
  breakdown: SustainabilityMetricBreakdown;
  keyEcologicalFeature?: string;
  defaultExpanded?: boolean;
}

export const SustainabilityScore: React.FC<SustainabilityScoreProps> = ({
  score,
  breakdown,
  keyEcologicalFeature,
  defaultExpanded = false,
}) => {
  const [isExpanded, setIsExpanded] = useState(defaultExpanded);

  // SVG Ring calculations
  const radius = 34;
  const strokeWidth = 6.5;
  const normalizedRadius = radius - strokeWidth * 0.5;
  const circumference = normalizedRadius * 2 * Math.PI;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  const getScoreColor = (val: number) => {
    if (val >= 85) return { stroke: '#059669', text: 'text-emerald-700', bg: 'bg-emerald-500' };
    if (val >= 70) return { stroke: '#10b981', text: 'text-teal-700', bg: 'bg-teal-500' };
    if (val >= 50) return { stroke: '#d97706', text: 'text-amber-700', bg: 'bg-amber-500' };
    return { stroke: '#e11d48', text: 'text-rose-700', bg: 'bg-rose-500' };
  };

  const ringColor = getScoreColor(score);

  const subMetrics = [
    {
      id: 'env-health',
      name: 'Environmental Health',
      value: breakdown.environmentalHealth,
      icon: Trees,
      desc: 'Air & soil purity, forest canopy density',
    },
    {
      id: 'bio-pressure',
      name: 'Biodiversity Protection',
      value: breakdown.biodiversityPressure,
      icon: Footprints,
      desc: 'Habitat integrity & low wildlife disruption',
    },
    {
      id: 'water-usage',
      name: 'Water Conservation',
      value: breakdown.waterUsage,
      icon: Droplets,
      desc: 'Filtered refill points & zero lake discharge',
    },
    {
      id: 'waste-mgmt',
      name: 'Waste Management',
      value: breakdown.wasteManagement,
      icon: Trash2,
      desc: 'Plastic-free enforcement & circular composting',
    },
    {
      id: 'carbon-impact',
      name: 'Carbon / Transport Impact',
      value: breakdown.carbonTransportImpact,
      icon: Sparkles,
      desc: 'EV shuttles, e-boats & walking corridors',
    },
  ];

  return (
    <div className="bg-white rounded-2xl p-5 border border-stone-200/90 shadow-sm text-left space-y-4">
      {/* Header with circular score ring */}
      <div className="flex items-center justify-between gap-3 border-b border-stone-100 pb-3">
        <div className="flex items-center gap-3">
          <div className="relative flex items-center justify-center shrink-0">
            <svg height={radius * 2} width={radius * 2} className="transform -rotate-90">
              <circle
                stroke="#e7e5e4"
                fill="transparent"
                strokeWidth={strokeWidth}
                r={normalizedRadius}
                cx={radius}
                cy={radius}
              />
              <circle
                stroke={ringColor.stroke}
                fill="transparent"
                strokeWidth={strokeWidth}
                strokeDasharray={`${circumference} ${circumference}`}
                style={{ strokeDashoffset }}
                strokeLinecap="round"
                r={normalizedRadius}
                cx={radius}
                cy={radius}
                className="transition-all duration-1000 ease-out"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-base font-black text-stone-900 leading-none">{score}</span>
              <span className="text-[8px] font-bold text-stone-400">/100</span>
            </div>
          </div>

          <div>
            <div className="flex items-center gap-1.5">
              <Leaf className="w-4 h-4 text-emerald-600" />
              <h4 className="text-sm font-bold text-stone-900 tracking-tight">
                Sustainability Score
              </h4>
            </div>
            <p className="text-[11px] text-stone-500">
              Composite ecological health & footprint index
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setIsExpanded(!isExpanded)}
          id="toggle-sustainability-breakdown-btn"
          aria-expanded={isExpanded}
          className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1.5 rounded-lg bg-stone-100 hover:bg-stone-200 text-stone-700 transition-colors"
        >
          <span>{isExpanded ? 'Hide Details' : 'Breakdown'}</span>
          {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
        </button>
      </div>

      {keyEcologicalFeature && (
        <div className="text-xs bg-emerald-50/70 border border-emerald-200/60 rounded-xl p-2.5 text-emerald-950 flex items-start gap-2">
          <Sparkles className="w-3.5 h-3.5 text-emerald-600 mt-0.5 shrink-0" />
          <span className="leading-relaxed">
            <strong>Eco Feature:</strong> {keyEcologicalFeature}
          </span>
        </div>
      )}

      {/* Expandable Breakdown of 5 Sub-Indicators */}
      {isExpanded && (
        <div className="space-y-2.5 pt-1 animate-fadeIn">
          <p className="text-[11px] font-bold uppercase tracking-wider text-stone-400">
            5 Core Environmental Indicators
          </p>

          <div className="space-y-2">
            {subMetrics.map((item) => {
              const Icon = item.icon;
              const itemColor = getScoreColor(item.value);
              return (
                <div
                  key={item.id}
                  className="p-2.5 bg-stone-50/80 rounded-xl border border-stone-100 space-y-1.5"
                >
                  <div className="flex items-center justify-between text-xs">
                    <div className="flex items-center gap-1.5 font-medium text-stone-800">
                      <Icon className="w-3.5 h-3.5 text-stone-500 shrink-0" />
                      <span>{item.name}</span>
                    </div>
                    <span className={`font-bold text-xs ${itemColor.text}`}>{item.value}/100</span>
                  </div>

                  {/* Visual Progress Bar */}
                  <div className="w-full bg-stone-200/80 rounded-full h-1.5 overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-700 ${itemColor.bg}`}
                      style={{ width: `${item.value}%` }}
                    />
                  </div>

                  <p className="text-[10px] text-stone-500 leading-tight">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
