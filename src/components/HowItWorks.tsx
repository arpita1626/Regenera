import React, { useState } from 'react';
import { Compass, TrendingDown, ShieldCheck, Users, ArrowRight, CheckCircle2 } from 'lucide-react';
import { howItWorksSteps } from '../data/mockData';

export const HowItWorks: React.FC = () => {
  const [activeStepIndex, setActiveStepIndex] = useState<number>(0);

  const getStepIcon = (iconName: string) => {
    switch (iconName) {
      case 'Compass':
        return Compass;
      case 'TrendingDown':
        return TrendingDown;
      case 'ShieldCheck':
        return ShieldCheck;
      case 'Users':
      default:
        return Users;
    }
  };

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-nature-800 uppercase tracking-widest bg-nature-100 px-3.5 py-1.5 rounded-full mb-3">
            Circular Value Model
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-stone-900 tracking-tight">
            How the Regenerative Ledger Works
          </h2>
          <p className="text-base sm:text-lg text-stone-600 mt-3">
            Replacing extractive mass tourism with a transparent, circular framework where visitors, ecosystems, and communities mutually thrive.
          </p>
        </div>

        {/* 4 Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {howItWorksSteps.map((step, idx) => {
            const Icon = getStepIcon(step.icon);
            const isSelected = activeStepIndex === idx;

            return (
              <div
                key={step.step}
                id={`how-it-works-step-${step.step}`}
                onClick={() => setActiveStepIndex(idx)}
                className={`relative rounded-3xl p-7 border transition-all duration-300 cursor-pointer text-left flex flex-col justify-between ${
                  isSelected
                    ? 'bg-nature-50/90 border-nature-400 shadow-md shadow-nature-200/50 scale-[1.02]'
                    : 'bg-white border-stone-200 hover:border-nature-300 hover:bg-stone-50/50 shadow-xs'
                }`}
              >
                <div>
                  {/* Step number badge & category tag */}
                  <div className="flex items-center justify-between mb-6">
                    <span
                      className={`text-xs font-extrabold px-3 py-1 rounded-full ${
                        isSelected
                          ? 'bg-nature-700 text-white'
                          : 'bg-stone-100 text-stone-700'
                      }`}
                    >
                      Step {step.step}
                    </span>
                    <span className="text-[11px] font-semibold text-nature-700 bg-nature-100/80 px-2 py-0.5 rounded-md border border-nature-200/60">
                      {step.badge}
                    </span>
                  </div>

                  {/* Icon */}
                  <div
                    className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-5 transition-colors ${
                      isSelected
                        ? 'bg-nature-600 text-white shadow-sm shadow-nature-300'
                        : 'bg-stone-100 text-stone-700'
                    }`}
                  >
                    <Icon className="w-7 h-7" />
                  </div>

                  {/* Title & Short Desc */}
                  <h3 className="text-xl font-bold text-stone-900 mb-1">
                    {step.title}
                  </h3>
                  <p className="text-xs font-semibold text-nature-800 mb-3">
                    {step.shortDesc}
                  </p>

                  {/* Detailed Description */}
                  <p className="text-sm text-stone-600 leading-relaxed mb-6">
                    {step.description}
                  </p>
                </div>

                {/* Bottom Action Hint */}
                <div className="pt-4 border-t border-stone-200/60 flex items-center justify-between text-xs font-medium text-stone-500">
                  <span>{step.actionHint}</span>
                  <CheckCircle2
                    className={`w-4 h-4 ${
                      isSelected ? 'text-nature-600' : 'text-stone-300'
                    }`}
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* Highlight Banner / Principle */}
        <div className="mt-12 bg-stone-900 text-white rounded-3xl p-8 sm:p-10 shadow-lg border border-stone-800 flex flex-col md:flex-row items-center justify-between gap-6 text-left">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-nature-400">
              <ShieldCheck className="w-4 h-4" />
              <span>Immutable Ledger Principle</span>
            </div>
            <h4 className="text-xl sm:text-2xl font-bold text-white">
              Every micro-fee is cryptographically routed within 72 hours.
            </h4>
            <p className="text-sm text-stone-300">
              Municipalities can independently verify fund disbursements to conservation wardens and indigenous cooperatives without intermediary holdbacks.
            </p>
          </div>

          <div className="shrink-0">
            <div className="bg-stone-800/90 border border-stone-700 rounded-2xl p-4 text-center">
              <p className="text-2xl font-bold text-nature-400">0%</p>
              <p className="text-xs text-stone-400 uppercase tracking-wider mt-0.5">Middleman Leakage</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
