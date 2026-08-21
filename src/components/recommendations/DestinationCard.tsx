import React from 'react';
import { RecommendationDestination } from '../../data/recommendationData';
import { TouristPressure } from './TouristPressure';
import { ImpactScore } from './ImpactScore';
import {
  Sparkles,
  MapPin,
  HelpCircle,
  Scale,
  CheckCircle2,
  ShieldCheck,
  ArrowRight,
  TrendingDown,
  Info,
  ExternalLink,
} from 'lucide-react';

interface DestinationCardProps {
  destination: RecommendationDestination;
  onWhyClick: (destination: RecommendationDestination) => void;
  onToggleCompare: (destination: RecommendationDestination) => void;
  isCompared: boolean;
  canCompareMore: boolean;
}

export const DestinationCard: React.FC<DestinationCardProps> = ({
  destination,
  onWhyClick,
  onToggleCompare,
  isCompared,
  canCompareMore,
}) => {
  return (
    <article
      id={`recommendation-card-${destination.id}`}
      className="bg-white rounded-3xl border border-stone-200/90 hover:border-nature-300 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col justify-between group relative"
    >
      {/* 1. Top Image Section with Badges */}
      <div className="relative h-52 sm:h-56 w-full overflow-hidden bg-stone-900">
        <img
          src={destination.image}
          alt={destination.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 filter brightness-95"
          referrerPolicy="no-referrer"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-stone-950/85 via-stone-950/20 to-transparent" />

        {/* Top floating chips */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2 z-10">
          {/* Recommended Badge */}
          <span className="bg-nature-800/95 backdrop-blur-md text-white text-[11px] font-bold px-3 py-1 rounded-full shadow-sm flex items-center gap-1.5 border border-white/20">
            <Sparkles className="w-3 h-3 text-amber-300" />
            <span>{destination.recommendedBadge}</span>
          </span>

          {/* Category Tag */}
          <span className="bg-white/90 backdrop-blur-md text-stone-800 text-[11px] font-semibold px-2.5 py-1 rounded-full shadow-xs border border-stone-200">
            {destination.category}
          </span>
        </div>

        {/* Compare quick button on image */}
        <div className="absolute bottom-3 right-3 z-10">
          <button
            type="button"
            id={`compare-btn-${destination.id}`}
            onClick={(e) => {
              e.stopPropagation();
              onToggleCompare(destination);
            }}
            disabled={!isCompared && !canCompareMore}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold backdrop-blur-md transition-all shadow-sm ${
              isCompared
                ? 'bg-emerald-600 text-white ring-2 ring-white'
                : 'bg-black/60 hover:bg-black/80 text-white/90 hover:text-white border border-white/20 disabled:opacity-40 disabled:cursor-not-allowed'
            }`}
          >
            <Scale className="w-3.5 h-3.5" />
            <span>{isCompared ? 'Comparing' : 'Compare'}</span>
          </button>
        </div>

        {/* Destination Name & State/Region on Image */}
        <div className="absolute bottom-3 left-3 right-28 text-white z-10">
          <p className="text-[11px] text-white/80 font-medium flex items-center gap-1 mb-0.5 truncate">
            <MapPin className="w-3 h-3 text-nature-300 shrink-0" />
            <span>{destination.region}, {destination.state}</span>
          </p>
          <h3 className="text-lg sm:text-xl font-bold tracking-tight text-white leading-tight truncate">
            {destination.name}
          </h3>
        </div>
      </div>

      {/* 2. Card Body Content */}
      <div className="p-5 sm:p-6 space-y-4 text-left flex-1 flex flex-col justify-between">
        <div className="space-y-4">
          {/* Tourist Pressure Indicator */}
          <div className="bg-stone-50/80 p-3 rounded-2xl border border-stone-200/80">
            <TouristPressure
              level={destination.touristPressureLevel}
              score={destination.touristPressureScore}
              currentFootfall={destination.currentDailyFootfall}
              capacity={destination.dailyCapacity}
              capacityPct={destination.capacityPercentage}
              seasonStatus={destination.currentSeasonStatus}
              showDetails={true}
            />
          </div>

          {/* Impact Scores Grid (Environmental, Community, Conservation) */}
          <div className="grid grid-cols-3 gap-2">
            <ImpactScore
              label="Env. Impact"
              score={destination.environmentalImpactScore}
              type="environmental"
              size="sm"
              showBar={true}
            />

            <ImpactScore
              label="Community"
              score={destination.communityBenefitScore}
              type="community"
              size="sm"
              showBar={true}
            />

            <ImpactScore
              label="Conservation"
              score={destination.conservationScore}
              type="conservation"
              size="sm"
              showBar={true}
            />
          </div>

          {/* Short Explanation Quote Box */}
          <div className="bg-emerald-50/60 rounded-2xl p-3.5 border border-emerald-200/70">
            <p className="text-xs text-stone-700 leading-relaxed italic">
              "{destination.shortExplanation}"
            </p>
          </div>
        </div>

        {/* 3. Card Footer Actions & Data Trust Bar */}
        <div className="pt-4 border-t border-stone-100 space-y-3">
          {/* Action Buttons */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              id={`why-btn-${destination.id}`}
              onClick={() => onWhyClick(destination)}
              className="flex-1 inline-flex items-center justify-center gap-1.5 bg-stone-900 hover:bg-stone-800 text-white text-xs font-semibold py-2.5 px-3 rounded-xl transition-all shadow-xs active:scale-[0.98]"
            >
              <HelpCircle className="w-3.5 h-3.5 text-nature-300" />
              <span>Why this destination?</span>
            </button>
          </div>

          {/* Data Verification & Source Indicator */}
          <div className="flex items-center justify-between text-[11px] text-stone-500 pt-1">
            <span className="inline-flex items-center gap-1 text-emerald-700 font-medium truncate">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
              <span className="truncate">Data: {destination.dataStatus}</span>
            </span>

            <span className="text-stone-400 font-mono text-[10px] shrink-0">
              Updated: {destination.lastUpdated}
            </span>
          </div>
        </div>
      </div>
    </article>
  );
};
