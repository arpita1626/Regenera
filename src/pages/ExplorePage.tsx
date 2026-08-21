import React, { useState, useMemo } from 'react';
import { Search, Filter, Sparkles, MapPin, ArrowRight, SlidersHorizontal, CheckCircle2, Award, Users, Compass, Gauge } from 'lucide-react';
import { Link } from 'react-router-dom';
import { destinations, Destination } from '../data/mockData';
import { DestinationModal } from '../components/DestinationModal';

export const ExplorePage: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [minImpactScore, setMinImpactScore] = useState<number>(80);
  const [selectedModalDest, setSelectedModalDest] = useState<Destination | null>(null);

  const categories = ['All', 'Heritage', 'Marine', 'Rainforest'];

  const filteredDestinations = useMemo(() => {
    return destinations.filter((dest) => {
      const matchesSearch =
        dest.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        dest.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
        dest.country.toLowerCase().includes(searchQuery.toLowerCase()) ||
        dest.verifiedBy.toLowerCase().includes(searchQuery.toLowerCase()) ||
        dest.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));

      const matchesCat = selectedCategory === 'All' || dest.category === selectedCategory;
      const matchesScore = dest.impactScore >= minImpactScore;

      return matchesSearch && matchesCat && matchesScore;
    });
  }, [searchQuery, selectedCategory, minImpactScore]);

  return (
    <div className="py-12 sm:py-16 bg-stone-50/50 min-h-[85vh]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Smart Recommendations Callout Banner */}
        <div className="mb-10 bg-gradient-to-r from-nature-900 via-nature-800 to-emerald-950 rounded-3xl p-6 sm:p-8 text-white shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative overflow-hidden">
          <div className="space-y-2 z-10 text-left max-w-2xl">
            <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider bg-emerald-400/20 text-emerald-300 border border-emerald-400/30 px-3 py-1 rounded-full">
              <Gauge className="w-3.5 h-3.5" />
              <span>Smart Tourist Flow & Pressure Recommendations</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Where Should You Visit?
            </h2>
            <p className="text-stone-300 text-sm leading-relaxed">
              Discover destinations based on real-time footfall, carrying capacity, community benefit retention, and environmental impact data.
            </p>
          </div>
          <div className="z-10 shrink-0 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <Link
              to="/map"
              id="explore-interactive-map-cta"
              className="inline-flex items-center justify-center gap-2 bg-stone-900/80 hover:bg-stone-900 text-white font-semibold px-5 py-3.5 rounded-2xl border border-emerald-500/40 transition-all shadow-md active:scale-95"
            >
              <MapPin className="w-4 h-4 text-emerald-400" />
              <span>Interactive Odisha Map</span>
            </Link>
            <Link
              to="/where-to-visit"
              id="explore-smart-recommendation-cta"
              className="inline-flex items-center justify-center gap-2 bg-emerald-400 hover:bg-emerald-300 text-stone-950 font-bold px-6 py-3.5 rounded-2xl transition-all shadow-md active:scale-95"
            >
              <span>Smart Recommendations</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Header */}
        <div className="text-left mb-10">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-nature-800 uppercase tracking-widest bg-nature-100 px-3.5 py-1.5 rounded-full mb-3">
            <Sparkles className="w-3.5 h-3.5 text-nature-700" />
            Vetted Odisha Biospheres & Cultural Zones
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-stone-900 tracking-tight">
            Explore Verified Odisha Destinations
          </h1>
          <p className="text-base text-stone-600 mt-2 max-w-2xl">
            Filter certified tourism zones by audited ecological impact score, direct local community capture (INR), and municipal or forestry data sources.
          </p>
        </div>

        {/* Search & Filter Bar */}
        <div className="bg-white p-5 rounded-3xl border border-stone-200 shadow-sm mb-10 space-y-4 text-left">
          <div className="flex flex-col md:flex-row gap-4 items-stretch md:items-center">
            {/* Search Input */}
            <div className="relative flex-1">
              <Search className="w-5 h-5 text-stone-400 absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                id="explore-search-input"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by destination (Old Town, Chilika, Chandaka), agency (BMC, CDA, Forest Dept), or tag..."
                className="w-full pl-12 pr-4 py-3 bg-stone-50 border border-stone-200 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-nature-500 focus:bg-white transition-all"
              />
            </div>

            {/* Category Select */}
            <div className="flex items-center gap-2 overflow-x-auto pb-1 md:pb-0">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  id={`filter-cat-btn-${cat.toLowerCase()}`}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                    selectedCategory === cat
                      ? 'bg-stone-900 text-white shadow-xs'
                      : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Range Slider for Minimum Impact Score */}
          <div className="pt-3 border-t border-stone-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-stone-600">
            <div className="flex items-center gap-3 w-full sm:w-auto">
              <span className="font-semibold text-stone-700">Min. Impact Score:</span>
              <input
                type="range"
                min="70"
                max="98"
                value={minImpactScore}
                onChange={(e) => setMinImpactScore(Number(e.target.value))}
                className="w-36 accent-nature-600 cursor-pointer"
              />
              <span className="font-bold text-nature-800 bg-nature-100 px-2 py-0.5 rounded border border-nature-200">
                {minImpactScore}+
              </span>
            </div>

            <div className="text-stone-500 text-xs">
              Showing <strong className="text-stone-900">{filteredDestinations.length}</strong> of{' '}
              <strong className="text-stone-900">{destinations.length}</strong> verified destinations
            </div>
          </div>
        </div>

        {/* Destination Cards Grid */}
        {filteredDestinations.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-3xl border border-stone-200 p-8">
            <p className="text-lg font-bold text-stone-700">No destinations found</p>
            <p className="text-sm text-stone-500 mt-1">Try relaxing your search query or minimum score filter.</p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('All');
                setMinImpactScore(70);
              }}
              className="mt-4 px-4 py-2 bg-stone-900 text-white text-xs font-semibold rounded-xl"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredDestinations.map((dest) => (
              <div
                key={dest.id}
                id={`explore-card-${dest.id}`}
                className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-stone-200 flex flex-col justify-between group text-left"
              >
                {/* Card Top: Image & Overlay */}
                <div>
                  <div className="h-60 overflow-hidden relative bg-stone-900">
                    <img
                      src={dest.image}
                      alt={dest.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 brightness-95"
                      loading="lazy"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-stone-950/70 via-stone-950/20 to-transparent" />

                    {/* Impact Score Pill */}
                    <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-nature-800 shadow-sm flex items-center gap-1 border border-nature-200">
                      <Sparkles className="w-3.5 h-3.5 text-nature-600" />
                      <span>Impact: {dest.impactScore}/100</span>
                    </div>

                    {/* Category */}
                    <div className="absolute top-4 left-4 bg-stone-900/80 backdrop-blur-md text-white px-3 py-1 rounded-full text-[11px] font-semibold border border-white/20">
                      {dest.category}
                    </div>

                    {/* Destination Attribution */}
                    <div className="absolute bottom-10 left-4 right-4 text-[10px] text-white/90 line-clamp-1 flex items-center gap-1 bg-black/40 backdrop-blur-xs px-2 py-0.5 rounded w-fit max-w-[85%]">
                      <Award className="w-3 h-3 text-amber-300 shrink-0" />
                      <span className="truncate">{dest.imageAttribution}</span>
                    </div>

                    {/* Location Overlay */}
                    <div className="absolute bottom-3 left-4 right-4 text-white text-left">
                      <p className="text-xs font-medium text-stone-200 flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-nature-400 shrink-0" />
                        {dest.location}, {dest.country}
                      </p>
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-6 space-y-4">
                    <div>
                      <div className="flex items-center gap-1 text-[11px] font-semibold text-emerald-700 mb-1">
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

                    {/* Verified Metrics Box */}
                    <div className="bg-stone-50 rounded-2xl p-3.5 border border-stone-200/80 space-y-2 text-xs">
                      <div className="flex justify-between items-center">
                        <span className="text-stone-500 font-medium">Local Benefit Share</span>
                        <span className="font-extrabold text-nature-700 bg-nature-100/80 px-2 py-0.5 rounded border border-nature-200">
                          {dest.localBenefit}
                        </span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-stone-500 font-medium">July Audited Visitors</span>
                        <span className="font-semibold text-stone-800">
                          {dest.metricsSummary.totalVisitorsMonth.toLocaleString()} visitors
                        </span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-stone-500 font-medium">Direct INR Benefit</span>
                        <span className="font-bold text-sky-700">
                          ₹{(dest.metricsSummary.totalLivelihoodBenefitINR / 100000).toFixed(2)} Lakhs
                        </span>
                      </div>
                    </div>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {dest.tags.map((tag, i) => (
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

                {/* Bottom Action */}
                <div className="p-6 pt-0">
                  <button
                    type="button"
                    onClick={() => setSelectedModalDest(dest)}
                    className="w-full py-3 bg-stone-900 hover:bg-nature-700 text-white rounded-xl font-semibold text-xs transition-all duration-200 flex items-center justify-center gap-2 shadow-xs group-hover:shadow-md cursor-pointer"
                  >
                    <span>View Destination Ledger</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Destination Modal */}
      <DestinationModal
        destination={selectedModalDest}
        onClose={() => setSelectedModalDest(null)}
      />
    </div>
  );
};
