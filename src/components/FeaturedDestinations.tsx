import React, { useState } from 'react';
import { Globe, ShieldCheck, Sparkles, ArrowRight, MapPin, Tag, Award, CheckCircle2 } from 'lucide-react';
import { destinations, Destination } from '../data/mockData';
import { DestinationModal } from './DestinationModal';
import { Link } from 'react-router-dom';

interface FeaturedDestinationsProps {
  onSelectDestination?: (dest: Destination) => void;
  showAll?: boolean;
}

export const FeaturedDestinations: React.FC<FeaturedDestinationsProps> = ({ showAll = false }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeModalDest, setActiveModalDest] = useState<Destination | null>(null);

  const categories = ['All', 'Heritage', 'Marine', 'Rainforest'];

  const displayedDestinations = destinations.filter((dest) => {
    if (selectedCategory === 'All') return true;
    return dest.category === selectedCategory;
  });

  const listToShow = showAll ? displayedDestinations : displayedDestinations.slice(0, 3);

  return (
    <section className="py-20 bg-stone-50/80 border-t border-stone-200/60" id="destinations-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="text-left max-w-2xl">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-nature-800 uppercase tracking-widest bg-nature-100 px-3.5 py-1.5 rounded-full mb-3">
              <Sparkles className="w-3.5 h-3.5 text-nature-700" />
              Verified Odisha Ecotourism Zones
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-stone-900 tracking-tight">
              Featured Regenerative Destinations
            </h2>
            <p className="text-base text-stone-600 mt-2">
              Audited tourism destinations in Odisha with Wikipedia photo sourcing, verified municipal ticketing feeds, entry gate logs, and wildlife field registries.
            </p>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-2 self-start md:self-end">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                id={`filter-cat-${cat.toLowerCase()}`}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                  selectedCategory === cat
                    ? 'bg-stone-900 text-white shadow-xs'
                    : 'bg-white text-stone-600 hover:bg-stone-100 border border-stone-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Destination Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {listToShow.map((dest) => (
            <div
              key={dest.id}
              id={`destination-card-${dest.id}`}
              className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-stone-200 flex flex-col justify-between group text-left"
            >
              {/* Image & Top Badges */}
              <div>
                <div className="h-64 overflow-hidden relative bg-stone-900">
                  <img
                    src={dest.image}
                    alt={dest.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 brightness-95"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-950/70 via-stone-950/20 to-transparent" />

                  {/* Impact Score Badge */}
                  <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-nature-800 shadow-sm flex items-center gap-1 border border-nature-200">
                    <Sparkles className="w-3.5 h-3.5 text-nature-600" />
                    <span>Score: {dest.impactScore}/100</span>
                  </div>

                  {/* Category Pill */}
                  <div className="absolute top-4 left-4 bg-stone-900/80 backdrop-blur-md text-white px-3 py-1 rounded-full text-[11px] font-semibold border border-white/20">
                    {dest.category}
                  </div>

                  {/* Image attribution badge */}
                  <div className="absolute bottom-10 left-4 right-4 text-[10px] text-white/90 line-clamp-1 flex items-center gap-1 bg-black/40 backdrop-blur-xs px-2 py-0.5 rounded w-fit max-w-[85%]">
                    <Award className="w-3 h-3 text-amber-300 shrink-0" />
                    <span className="truncate">{dest.imageAttribution}</span>
                  </div>

                  {/* Location bottom overlay */}
                  <div className="absolute bottom-3 left-4 right-4 text-white text-left">
                    <p className="text-xs font-medium text-stone-200 flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-nature-400 shrink-0" />
                      {dest.location}, {dest.country}
                    </p>
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-6 sm:p-7 space-y-4">
                  <div>
                    <div className="flex items-center gap-1.5 text-[11px] font-semibold text-emerald-700 mb-1">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>{dest.verifiedBy}</span>
                    </div>
                    <h3 className="text-xl font-bold text-stone-900 group-hover:text-nature-700 transition-colors">
                      {dest.name}
                    </h3>
                    <p className="text-xs text-stone-500 mt-1 line-clamp-2 leading-relaxed">
                      {dest.shortDescription}
                    </p>
                  </div>

                  {/* Core Metrics: Local Benefit & July Total Visitors */}
                  <div className="bg-stone-50 rounded-2xl p-3.5 border border-stone-200/80 space-y-2.5">
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-stone-500 font-medium">Local Benefit Share</span>
                      <span className="font-extrabold text-nature-700 bg-nature-100/80 px-2 py-0.5 rounded border border-nature-200">
                        {dest.localBenefit}
                      </span>
                    </div>
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-stone-500 font-medium">July Visitors Audited</span>
                      <span className="font-semibold text-stone-800">
                        {dest.metricsSummary.totalVisitorsMonth.toLocaleString()} visitors
                      </span>
                    </div>
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-stone-500 font-medium">Community Gain (INR)</span>
                      <span className="font-bold text-sky-700">
                        ₹{(dest.metricsSummary.totalLivelihoodBenefitINR / 100000).toFixed(2)} Lakhs
                      </span>
                    </div>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {dest.tags.slice(0, 3).map((tag, i) => (
                      <span
                        key={i}
                        className="text-[11px] text-stone-600 bg-stone-100 px-2.5 py-1 rounded-lg font-medium"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Bottom Card Action */}
              <div className="p-6 sm:p-7 pt-0">
                <button
                  type="button"
                  id={`btn-explore-${dest.id}`}
                  onClick={() => setActiveModalDest(dest)}
                  className="w-full py-3.5 bg-stone-900 hover:bg-nature-700 text-white rounded-xl font-semibold text-sm transition-all duration-200 flex items-center justify-center gap-2 shadow-xs group-hover:shadow-md cursor-pointer"
                >
                  <span>Explore Verified Data</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* View All Link */}
        {!showAll && (
          <div className="mt-12 text-center">
            <Link
              to="/explore"
              className="inline-flex items-center gap-2 text-sm font-bold text-nature-800 hover:text-nature-900 bg-white hover:bg-stone-100 border border-nature-200 px-6 py-3 rounded-full shadow-xs transition-all"
            >
              <span>View All Odisha Destinations ({destinations.length})</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        )}
      </div>

      {/* Detail Modal */}
      <DestinationModal
        destination={activeModalDest}
        onClose={() => setActiveModalDest(null)}
      />
    </section>
  );
};
