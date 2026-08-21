import React from 'react';
import { Users, DollarSign, Droplets, TreePine, TrendingUp, Sparkles, Shield, IndianRupee } from 'lucide-react';
import { stats } from '../data/mockData';

export const Stats: React.FC = () => {
  // Helper to map icon string to Lucide component
  const getIcon = (name: string) => {
    switch (name) {
      case 'Users':
        return Users;
      case 'IndianRupee':
      case 'DollarSign':
        return IndianRupee;
      case 'Droplets':
        return Droplets;
      case 'TreePine':
      default:
        return TreePine;
    }
  };

  return (
    <section className="py-14 sm:py-20 bg-nature-50/70 border-y border-nature-200/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div className="text-left max-w-xl">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-nature-800 uppercase tracking-widest bg-nature-200/70 px-3 py-1 rounded-full mb-2">
              <Sparkles className="w-3.5 h-3.5 text-nature-700" />
              Verified Telemetry (July 2026)
            </div>
            <h2 className="text-3xl font-extrabold text-stone-900 tracking-tight">
              Measurable collective impact
            </h2>
            <p className="text-sm sm:text-base text-stone-600 mt-1">
              Cryptographically audited feeds across BMC heritage portals, CDA boat associations, and Odisha Forest Department sanctuary gates.
            </p>
          </div>

          <div className="inline-flex items-center gap-2 self-start md:self-end bg-white px-3.5 py-1.5 rounded-full border border-nature-200 text-xs font-semibold text-stone-600 shadow-xs">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>Updated live across 3 Odisha Ecotourism Oracles</span>
          </div>
        </div>

        {/* 4 Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat) => {
            const IconComponent = getIcon(stat.icon);
            return (
              <div
                key={stat.id}
                id={`stat-card-${stat.id}`}
                className="bg-white rounded-2xl p-6 shadow-sm border border-stone-200 hover:border-nature-300 hover:shadow-md transition-all duration-300 flex flex-col justify-between text-left group"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-xl bg-nature-100/80 text-nature-700 flex items-center justify-center group-hover:bg-nature-600 group-hover:text-white transition-colors">
                      <IconComponent className="w-6 h-6" />
                    </div>
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                      <TrendingUp className="w-3 h-3" />
                      {stat.changeRate}
                    </span>
                  </div>
                  <h3 className="text-3xl font-extrabold text-stone-900 tracking-tight group-hover:text-nature-700 transition-colors">
                    {stat.value}
                  </h3>
                  <p className="text-sm font-semibold text-stone-800 mt-1">{stat.label}</p>
                  <p className="text-xs text-stone-500 mt-1 leading-relaxed">{stat.subtext}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
