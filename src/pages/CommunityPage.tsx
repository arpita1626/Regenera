import React from 'react';
import { Users, Heart, Store, ShieldCheck, ArrowRight, TreePine, Sparkles } from 'lucide-react';
import { CommunityImpact } from '../components/CommunityImpact';
import { communityPillars } from '../data/mockData';
import { Link } from 'react-router-dom';

export const CommunityPage: React.FC = () => {
  return (
    <div className="py-12 sm:py-16 bg-stone-50/60 min-h-[85vh] text-left">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-left mb-12 max-w-3xl">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-nature-800 uppercase tracking-widest bg-nature-100 px-3.5 py-1.5 rounded-full mb-3">
            <Users className="w-3.5 h-3.5 text-nature-700" />
            Community-Led Governance
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-stone-900 tracking-tight">
            Empowering Indigenous & Local Stewards
          </h1>
          <p className="text-base text-stone-600 mt-2 leading-relaxed">
            In traditional tourism models, over 80% of travel spending leaves the host country. Regenera flips this paradigm by ensuring 80%+ of revenue stays directly in the hands of village cooperatives, naturalist guides, and conservation wardens.
          </p>
        </div>

        {/* Community Impact Main Section */}
        <div className="bg-white rounded-3xl p-2 sm:p-6 border border-stone-200 shadow-sm mb-12">
          <CommunityImpact />
        </div>

        {/* Municipal Authority Partnership Banner */}
        <div className="bg-stone-900 text-white rounded-3xl p-8 sm:p-10 border border-stone-800 shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-nature-400">
              <ShieldCheck className="w-4 h-4" />
              <span>For Municipalities & Conservation Boards</span>
            </div>
            <h3 className="text-2xl font-bold text-white">
              Connect your region to the Regenerative Ledger
            </h3>
            <p className="text-sm text-stone-300">
              Deploy automated visitor carrying-capacity caps, transparent municipal fee routing, and auditable biodiversity metrics for your destination.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 shrink-0">
            <Link
              to="/explore"
              className="px-6 py-3.5 bg-nature-700 hover:bg-nature-600 text-white rounded-xl text-xs font-semibold text-center transition-colors"
            >
              Explore Certified Sites
            </Link>
            <button
              type="button"
              onClick={() => alert('Municipal onboarding portal demo: Registering environmental authority node...')}
              className="px-6 py-3.5 bg-stone-800 hover:bg-stone-700 text-stone-200 border border-stone-700 rounded-xl text-xs font-semibold text-center transition-colors"
            >
              Request Authority Access
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
