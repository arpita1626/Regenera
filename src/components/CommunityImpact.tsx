import React, { useState } from 'react';
import { Store, TreePine, Recycle, GraduationCap, ArrowUpRight, Heart, Sparkles, CheckCircle2, Quote } from 'lucide-react';
import { communityPillars, revenueDistribution } from '../data/mockData';

export const CommunityImpact: React.FC = () => {
  const [activePillarId, setActivePillarId] = useState<string>(communityPillars[0].id);

  const getPillarIcon = (name: string) => {
    switch (name) {
      case 'Store':
        return Store;
      case 'TreePine':
        return TreePine;
      case 'Recycle':
        return Recycle;
      case 'GraduationCap':
      default:
        return GraduationCap;
    }
  };

  const activePillar = communityPillars.find((p) => p.id === activePillarId) || communityPillars[0];
  const ActiveIcon = getPillarIcon(activePillar.icon);

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-nature-800 uppercase tracking-widest bg-nature-100 px-3.5 py-1.5 rounded-full mb-3">
            <Heart className="w-3.5 h-3.5 text-nature-700" />
            Empowering Stewardship
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-stone-900 tracking-tight">
            How Tourism Revenue Reaches Communities
          </h2>
          <p className="text-base sm:text-lg text-stone-600 mt-3">
            Every booking on the Regenera ledger is programmatically partitioned to guarantee direct, tangible community dividends and biodiversity protection.
          </p>
        </div>

        {/* 4 Pillars Navigation Tabs */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-10">
          {communityPillars.map((pillar) => {
            const Icon = getPillarIcon(pillar.icon);
            const isSelected = activePillarId === pillar.id;

            return (
              <button
                key={pillar.id}
                type="button"
                id={`pillar-tab-${pillar.id}`}
                onClick={() => setActivePillarId(pillar.id)}
                className={`p-4 rounded-2xl text-left border transition-all duration-200 flex flex-col justify-between ${
                  isSelected
                    ? 'bg-stone-900 text-white border-stone-900 shadow-md scale-[1.01]'
                    : 'bg-stone-50 hover:bg-stone-100 text-stone-700 border-stone-200'
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                      isSelected ? 'bg-nature-600 text-white' : 'bg-white text-stone-700 border border-stone-200'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <span
                    className={`text-xs font-extrabold px-2 py-0.5 rounded-full ${
                      isSelected ? 'bg-stone-800 text-nature-400' : 'bg-stone-200/80 text-stone-700'
                    }`}
                  >
                    {pillar.allocationPercent}% Share
                  </span>
                </div>
                <div>
                  <h4 className="text-sm font-bold truncate">{pillar.title}</h4>
                  <p className={`text-[11px] truncate mt-0.5 ${isSelected ? 'text-stone-400' : 'text-stone-500'}`}>
                    {pillar.tagline}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Pillar Showcase Panel */}
        <div className="bg-nature-50/70 rounded-3xl p-6 sm:p-10 border border-nature-200/80 shadow-sm text-left">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left: Deep details & metrics */}
            <div className="lg:col-span-7 space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-nature-700 text-white flex items-center justify-center shadow-xs">
                  <ActiveIcon className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-stone-900">{activePillar.title}</h3>
                  <p className="text-xs font-semibold text-nature-800 uppercase tracking-wider">{activePillar.tagline}</p>
                </div>
              </div>

              <p className="text-stone-700 text-base leading-relaxed">
                {activePillar.description}
              </p>

              {/* 3 Metrics */}
              <div className="grid grid-cols-3 gap-4 pt-2">
                {activePillar.metrics.map((m, i) => (
                  <div key={i} className="bg-white p-4 rounded-2xl border border-stone-200/80 shadow-xs">
                    <p className="text-xl sm:text-2xl font-extrabold text-stone-900">{m.value}</p>
                    <p className="text-xs text-stone-500 font-medium mt-0.5">{m.label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Real-World Case Study Card */}
            <div className="lg:col-span-5">
              <div className="bg-white rounded-2xl p-6 sm:p-7 border border-stone-200 shadow-sm relative space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold text-nature-800 uppercase tracking-widest bg-nature-100 px-2.5 py-1 rounded-md">
                    Verified Field Story
                  </span>
                  <span className="text-xs text-stone-500 font-medium">{activePillar.caseStudy.location}</span>
                </div>

                <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                  {activePillar.caseStudy.story}
                </p>

                <div className="bg-stone-50 p-4 rounded-xl border border-stone-150 relative">
                  <Quote className="w-6 h-6 text-nature-600/30 absolute -top-2 -left-1" />
                  <p className="text-xs sm:text-sm italic text-stone-800 relative z-10 pl-2">
                    "{activePillar.caseStudy.quote}"
                  </p>
                  <p className="text-[11px] font-semibold text-stone-500 mt-2 pl-2">
                    — {activePillar.caseStudy.author}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Global Allocation Breakdown Bar */}
        <div className="mt-12 bg-stone-900 text-white rounded-2xl p-6 sm:p-8 border border-stone-800 text-left">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
            <h4 className="text-base font-bold text-white flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-nature-400" />
              Standard Regenerative Revenue Partition Model
            </h4>
            <span className="text-xs text-stone-400 font-mono">Enforced across 100% of ledger transactions</span>
          </div>

          <div className="w-full h-4 bg-stone-800 rounded-full overflow-hidden flex mb-4">
            {revenueDistribution.map((item, idx) => (
              <div
                key={idx}
                style={{ width: `${item.value}%`, backgroundColor: item.color }}
                title={`${item.name}: ${item.value}%`}
                className="h-full transition-all hover:opacity-90"
              />
            ))}
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs text-stone-300">
            {revenueDistribution.map((item, idx) => (
              <div key={idx} className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full shrink-0" style={{ backgroundColor: item.color }} />
                <span className="truncate">{item.name} ({item.value}%)</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
