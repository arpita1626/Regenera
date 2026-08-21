import React from 'react';
import { BarChart3, Activity, ShieldCheck, HeartHandshake, Gauge, Leaf } from 'lucide-react';
import { MapDestination } from '../../data/mapData';

interface ImpactBreakdownProps {
  destination: MapDestination;
}

export const ImpactBreakdown: React.FC<ImpactBreakdownProps> = ({ destination }) => {
  const { carryingCapacity, sustainability, communityBenefit } = destination;

  // Key visual bar summary metrics
  const impactBars = [
    {
      id: 'tourist-pressure',
      label: 'Tourist Pressure',
      value: carryingCapacity.capacityUsedPercent,
      displayVal: `${carryingCapacity.capacityUsedPercent}%`,
      sublabel: `${carryingCapacity.pressureStatus} crowd density`,
      color:
        carryingCapacity.pressureStatus === 'Low'
          ? 'bg-emerald-500'
          : carryingCapacity.pressureStatus === 'Moderate'
          ? 'bg-amber-500'
          : 'bg-rose-500',
      trackColor: 'bg-stone-100',
      icon: Gauge,
    },
    {
      id: 'sustainability',
      label: 'Sustainability',
      value: sustainability.score,
      displayVal: `${sustainability.score}%`,
      sublabel: 'Eco footprint & conservation',
      color: 'bg-emerald-600',
      trackColor: 'bg-stone-100',
      icon: Leaf,
    },
    {
      id: 'community-benefit',
      label: 'Community Benefit',
      value: communityBenefit.score,
      displayVal: `${communityBenefit.score}%`,
      sublabel: `${communityBenefit.breakdown.tourismRevenueRetainedLocally}% local revenue kept`,
      color: 'bg-sky-600',
      trackColor: 'bg-stone-100',
      icon: HeartHandshake,
    },
    {
      id: 'conservation-funding',
      label: 'Conservation Action',
      value: communityBenefit.breakdown.conservationFunding,
      displayVal: `${communityBenefit.breakdown.conservationFunding}%`,
      sublabel: 'Habitats & bio-shield reinvestment',
      color: 'bg-teal-600',
      trackColor: 'bg-stone-100',
      icon: ShieldCheck,
    },
  ];

  return (
    <div className="bg-stone-900 text-stone-100 rounded-2xl p-5 border border-stone-800 shadow-md text-left space-y-4">
      <div className="flex items-center justify-between border-b border-stone-800 pb-3">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-emerald-500/20 text-emerald-400">
            <Activity className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-400">
              Destination Impact Overview
            </h4>
            <p className="text-[11px] text-stone-400">Comparative telemetry balance</p>
          </div>
        </div>

        <span className="text-[10px] font-mono bg-stone-800 text-stone-300 px-2 py-0.5 rounded border border-stone-700">
          DATA SYNC ACTIVE
        </span>
      </div>

      <div className="space-y-3.5">
        {impactBars.map((bar) => {
          const Icon = bar.icon;
          return (
            <div key={bar.id} className="space-y-1.5">
              <div className="flex items-center justify-between text-xs font-mono">
                <div className="flex items-center gap-2">
                  <Icon className="w-3.5 h-3.5 text-stone-400 shrink-0" />
                  <span className="text-stone-200 font-sans font-medium text-xs">
                    {bar.label}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] text-stone-400 font-sans hidden sm:inline">
                    {bar.sublabel}
                  </span>
                  <span className="font-bold text-white tracking-wider">{bar.displayVal}</span>
                </div>
              </div>

              {/* Progress bar */}
              <div className="h-2 w-full bg-stone-800 rounded-full overflow-hidden p-0.5 border border-stone-700/50">
                <div
                  className={`h-full rounded-full transition-all duration-700 ${bar.color}`}
                  style={{ width: `${Math.min(100, Math.max(5, bar.value))}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
