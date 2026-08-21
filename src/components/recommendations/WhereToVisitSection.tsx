import React, { useState, useMemo } from 'react';
import {
  recommendationDestinations,
  RecommendationDestination,
  TravelStyle,
} from '../../data/recommendationData';
import { DestinationCard } from './DestinationCard';
import { DestinationFilters, SortOption } from './DestinationFilters';
import { RecommendationReason } from './RecommendationReason';
import { DestinationComparison } from './DestinationComparison';
import {
  Compass,
  Sparkles,
  ShieldCheck,
  Scale,
  X,
  ArrowRight,
  Info,
  Layers,
  Leaf,
  Users,
  CheckCircle2,
  TrendingDown,
} from 'lucide-react';

export const WhereToVisitSection: React.FC = () => {
  // State for filters, search, sorting
  const [selectedStyle, setSelectedStyle] = useState<TravelStyle | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortBy, setSortBy] = useState<SortOption>('smart');
  const [onlyLowPressure, setOnlyLowPressure] = useState<boolean>(false);

  // State for "Why this destination?" modal
  const [activeReasonDest, setActiveReasonDest] = useState<RecommendationDestination | null>(null);

  // State for comparison
  const [comparedDestinations, setComparedDestinations] = useState<RecommendationDestination[]>([]);
  const [isComparisonOpen, setIsComparisonOpen] = useState<boolean>(false);

  // Filter & Sort destinations
  const filteredDestinations = useMemo(() => {
    let result = [...recommendationDestinations];

    // 1. Travel style filter
    if (selectedStyle !== 'all') {
      result = result.filter((d) => d.travelStyles.includes(selectedStyle));
    }

    // 2. Search query
    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (d) =>
          d.name.toLowerCase().includes(q) ||
          d.region.toLowerCase().includes(q) ||
          d.state.toLowerCase().includes(q) ||
          d.category.toLowerCase().includes(q) ||
          d.shortExplanation.toLowerCase().includes(q)
      );
    }

    // 3. Only Low Pressure toggle (< 50)
    if (onlyLowPressure) {
      result = result.filter((d) => d.touristPressureScore < 50);
    }

    // 4. Sorting logic
    result.sort((a, b) => {
      switch (sortBy) {
        case 'lowest-pressure':
          return a.touristPressureScore - b.touristPressureScore;
        case 'highest-community':
          return b.communityBenefitScore - a.communityBenefitScore;
        case 'highest-conservation':
          return b.conservationScore - a.conservationScore;
        case 'lowest-capacity':
          return a.capacityPercentage - b.capacityPercentage;
        case 'smart':
        default:
          // Composite Regenerative Rank
          return b.regenerativeRankScore - a.regenerativeRankScore;
      }
    });

    return result;
  }, [selectedStyle, searchQuery, onlyLowPressure, sortBy]);

  // Comparison handler
  const handleToggleCompare = (destination: RecommendationDestination) => {
    const isAlreadySelected = comparedDestinations.some((d) => d.id === destination.id);
    if (isAlreadySelected) {
      setComparedDestinations((prev) => prev.filter((d) => d.id !== destination.id));
    } else {
      if (comparedDestinations.length < 3) {
        setComparedDestinations((prev) => [...prev, destination]);
      }
    }
  };

  const handleRemoveFromCompare = (id: string) => {
    setComparedDestinations((prev) => prev.filter((d) => d.id !== id));
  };

  const handleResetFilters = () => {
    setSelectedStyle('all');
    setSearchQuery('');
    setSortBy('smart');
    setOnlyLowPressure(false);
  };

  return (
    <section
      id="where-to-visit-section"
      className="py-16 sm:py-24 bg-gradient-to-b from-stone-50/50 via-white to-nature-50/30 relative overflow-hidden"
    >
      {/* Background soft ambient shapes */}
      <div className="absolute top-0 right-0 -mr-40 -mt-40 w-96 h-96 rounded-full bg-nature-200/30 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 -ml-40 -mb-40 w-96 h-96 rounded-full bg-emerald-200/25 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-8 sm:space-y-12">
        {/* Main Section Header */}
        <div className="max-w-3xl mx-auto text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-nature-100/80 border border-nature-200 text-nature-800 text-xs font-bold uppercase tracking-wider shadow-xs">
            <Compass className="w-3.5 h-3.5 text-nature-700" />
            <span>Smart Regenerative Recommendation Engine</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-stone-900 tracking-tight leading-tight">
            Where Should You Visit?
          </h2>

          <p className="text-base sm:text-lg text-stone-600 leading-relaxed font-normal">
            Discover destinations that match your interests while helping reduce tourism pressure and support local communities.
          </p>

          {/* Data Transparency & Disclaimer Banner */}
          <div className="inline-flex flex-wrap items-center justify-center gap-2 sm:gap-4 bg-white/80 backdrop-blur-md px-4 py-2 rounded-2xl border border-stone-200/80 shadow-xs text-xs text-stone-600">
            <span className="flex items-center gap-1.5 font-semibold text-emerald-800">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              Data Verified
            </span>
            <span className="text-stone-300 hidden sm:inline">•</span>
            <span className="flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-nature-600" />
              Source: Odisha Ecotourism, CDA & BMC IoT
            </span>
            <span className="text-stone-300 hidden sm:inline">•</span>
            <span className="text-stone-500 font-mono">
              Last updated: 22 Aug 2026
            </span>
          </div>
        </div>

        {/* Filters and Control Bar */}
        <DestinationFilters
          selectedStyle={selectedStyle}
          onSelectStyle={setSelectedStyle}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          sortBy={sortBy}
          onSortChange={setSortBy}
          onlyLowPressure={onlyLowPressure}
          onToggleLowPressure={setOnlyLowPressure}
          onReset={handleResetFilters}
          totalResults={filteredDestinations.length}
          totalDestinations={recommendationDestinations.length}
        />

        {/* Destination Cards Grid */}
        {filteredDestinations.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {filteredDestinations.map((dest) => (
              <DestinationCard
                key={dest.id}
                destination={dest}
                onWhyClick={setActiveReasonDest}
                onToggleCompare={handleToggleCompare}
                isCompared={comparedDestinations.some((d) => d.id === dest.id)}
                canCompareMore={comparedDestinations.length < 3}
              />
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-3xl p-12 text-center border border-stone-200 max-w-md mx-auto space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-stone-100 flex items-center justify-center mx-auto text-stone-400">
              <Compass className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-stone-900">No matching destinations found</h3>
            <p className="text-xs text-stone-500">
              Try removing some filter tags or searching with a broader keyword like "Chilika", "Heritage", or "Wetland".
            </p>
            <button
              type="button"
              onClick={handleResetFilters}
              className="bg-nature-700 hover:bg-nature-800 text-white text-xs font-semibold px-4 py-2 rounded-xl transition-all"
            >
              Reset All Filters
            </button>
          </div>
        )}

        {/* Floating Bottom Comparison Bar (shows when 1+ destination is selected) */}
        {comparedDestinations.length > 0 && (
          <div className="fixed bottom-4 left-4 right-4 max-w-2xl mx-auto z-40 bg-stone-900 text-white rounded-2xl p-4 shadow-2xl border border-stone-700/80 flex items-center justify-between gap-4 animate-in slide-in-from-bottom-5">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-nature-700 text-white">
                <Scale className="w-5 h-5" />
              </div>
              <div>
                <p className="text-sm font-bold">
                  {comparedDestinations.length} destination{comparedDestinations.length > 1 ? 's' : ''} selected
                </p>
                <div className="flex items-center gap-1.5 text-xs text-stone-300 mt-0.5 truncate">
                  {comparedDestinations.map((d) => d.name).join(' vs ')}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setComparedDestinations([])}
                className="text-xs text-stone-400 hover:text-white px-2 py-1 rounded transition-colors"
              >
                Clear
              </button>
              <button
                type="button"
                id="open-compare-modal-btn"
                onClick={() => setIsComparisonOpen(true)}
                className="bg-emerald-500 hover:bg-emerald-400 text-stone-950 font-bold text-xs px-4 py-2 rounded-xl flex items-center gap-1.5 transition-all shadow-sm"
              >
                <span>Compare Now</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}

        {/* "Why this destination?" Detail Modal */}
        <RecommendationReason
          destination={activeReasonDest}
          isOpen={!!activeReasonDest}
          onClose={() => setActiveReasonDest(null)}
        />

        {/* Side-by-side Comparison Modal */}
        <DestinationComparison
          selectedDestinations={comparedDestinations}
          onRemoveDestination={handleRemoveFromCompare}
          onClearAll={() => setComparedDestinations([])}
          isOpen={isComparisonOpen}
          onClose={() => setIsComparisonOpen(false)}
        />
      </div>
    </section>
  );
};
