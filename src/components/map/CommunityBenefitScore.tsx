import React, { useState } from 'react';
import { HeartHandshake, Users, Briefcase, Coins, ShieldCheck, ChevronDown, ChevronUp } from 'lucide-react';
import { CommunityBenefitBreakdown } from '../../data/mapData';

interface CommunityBenefitScoreProps {
  score: number;
  breakdown: CommunityBenefitBreakdown;
  directHouseholdsSupported?: number;
  cooperativesCount?: number;
  defaultExpanded?: boolean;
}

export const CommunityBenefitScore: React.FC<CommunityBenefitScoreProps> = ({
  score,
  breakdown,
  directHouseholdsSupported,
  cooperativesCount,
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
    if (val >= 85) return { stroke: '#0284c7', text: 'text-sky-700', bg: 'bg-sky-500' };
    if (val >= 70) return { stroke: '#0ea5e9', text: 'text-sky-600', bg: 'bg-sky-500' };
    if (val >= 50) return { stroke: '#d97706', text: 'text-amber-700', bg: 'bg-amber-500' };
    return { stroke: '#e11d48', text: 'text-rose-700', bg: 'bg-rose-500' };
  };

  const ringColor = getScoreColor(score);

  const pillars = [
    {
      id: 'local-emp',
      name: 'Local Employment Creation',
      value: breakdown.localEmployment,
      icon: Briefcase,
      desc: 'Indigenous guides, naturalists, and hospitality staff',
    },
    {
      id: 'biz-rev',
      name: 'Local Business Revenue',
      value: breakdown.localBusinessRevenue,
      icon: Coins,
      desc: 'Homestays, handicraft artisans, and organic catering',
    },
    {
      id: 'comm-part',
      name: 'Community Participation',
      value: breakdown.communityParticipation,
      icon: Users,
      desc: 'SHG cooperative governance and democratic decisions',
    },
    {
      id: 'cons-fund',
      name: 'Conservation Funding Reinvestment',
      value: breakdown.conservationFunding,
      icon: ShieldCheck,
      desc: 'Direct tourist levy allocation to local habitat protection',
    },
  ];

  return (
    <div className="bg-white rounded-2xl p-5 border border-stone-200/90 shadow-sm text-left space-y-4">
      {/* Header with score ring */}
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
              <HeartHandshake className="w-4 h-4 text-sky-600" />
              <h4 className="text-sm font-bold text-stone-900 tracking-tight">
                Community Benefit Rating
              </h4>
            </div>
            <p className="text-[11px] text-stone-500">
              Livelihood equity & local economic retention
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setIsExpanded(!isExpanded)}
          id="toggle-community-breakdown-btn"
          aria-expanded={isExpanded}
          className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1.5 rounded-lg bg-stone-100 hover:bg-stone-200 text-stone-700 transition-colors"
        >
          <span>{isExpanded ? 'Hide Details' : 'Breakdown'}</span>
          {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
        </button>
      </div>

      {/* Retention Highlight Box */}
      <div className="bg-sky-50/80 rounded-xl p-3 border border-sky-100 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Coins className="w-4 h-4 text-sky-600 shrink-0" />
          <span className="text-xs font-semibold text-sky-950">
            Tourism Revenue Retained Locally:
          </span>
        </div>
        <span className="text-sm font-extrabold text-sky-700 bg-white px-2.5 py-0.5 rounded-lg border border-sky-200 shadow-2xs">
          {breakdown.tourismRevenueRetainedLocally}%
        </span>
      </div>

      {(directHouseholdsSupported || cooperativesCount) && (
        <div className="grid grid-cols-2 gap-2 text-xs">
          {directHouseholdsSupported && (
            <div className="p-2 bg-stone-50 rounded-lg border border-stone-100">
              <span className="text-[10px] text-stone-500 block uppercase font-bold">
                Households Supported
              </span>
              <span className="text-sm font-bold text-stone-900">
                {directHouseholdsSupported}+ families
              </span>
            </div>
          )}
          {cooperativesCount && (
            <div className="p-2 bg-stone-50 rounded-lg border border-stone-100">
              <span className="text-[10px] text-stone-500 block uppercase font-bold">
                Active SHG Co-ops
              </span>
              <span className="text-sm font-bold text-stone-900">
                {cooperativesCount} grassroots guilds
              </span>
            </div>
          )}
        </div>
      )}

      {/* Expandable Breakdown */}
      {isExpanded && (
        <div className="space-y-2.5 pt-1 animate-fadeIn">
          <p className="text-[11px] font-bold uppercase tracking-wider text-stone-400">
            Community Impact Pillars
          </p>

          <div className="space-y-2">
            {pillars.map((item) => {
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

                  {/* Visual Bar */}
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
