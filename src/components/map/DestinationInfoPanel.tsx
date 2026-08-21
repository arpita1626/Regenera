import React from 'react';
import {
  X,
  MapPin,
  Sparkles,
  ArrowRight,
  ExternalLink,
  HelpCircle,
  Compass,
  CheckCircle2,
  Share2,
  Lightbulb,
} from 'lucide-react';
import { MapDestination } from '../../data/mapData';
import { CarryingCapacityGauge } from './CarryingCapacityGauge';
import { SustainabilityScore } from './SustainabilityScore';
import { CommunityBenefitScore } from './CommunityBenefitScore';
import { ImpactBreakdown } from './ImpactBreakdown';
import { DataVerificationBadge } from './DataVerificationBadge';

interface DestinationInfoPanelProps {
  destination: MapDestination;
  onClose: () => void;
  onViewFullDetails: (destinationId: string) => void;
  className?: string;
}

export const DestinationInfoPanel: React.FC<DestinationInfoPanelProps> = ({
  destination,
  onClose,
  onViewFullDetails,
  className = '',
}) => {
  return (
    <div
      id="odisha-map-destination-panel"
      className={`bg-stone-50/95 backdrop-blur-md rounded-3xl border border-stone-200/90 shadow-2xl overflow-hidden flex flex-col h-full ${className}`}
    >
      {/* Header Banner Image */}
      <div className="relative h-44 sm:h-52 w-full overflow-hidden shrink-0">
        <img
          src={destination.image}
          alt={destination.name}
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-stone-950/90 via-stone-950/40 to-transparent" />

        {/* Top Controls: Close Button */}
        <button
          type="button"
          id="close-destination-info-panel-btn"
          aria-label="Close destination details panel"
          onClick={onClose}
          className="absolute top-3 right-3 w-9 h-9 rounded-full bg-stone-900/80 hover:bg-stone-900 text-white flex items-center justify-center transition-all cursor-pointer shadow-lg backdrop-blur-sm z-10"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Category & Region Pill */}
        <div className="absolute top-3 left-3 flex items-center gap-1.5 z-10">
          <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider bg-emerald-500/90 text-white px-2.5 py-1 rounded-lg backdrop-blur-sm shadow-sm">
            <Compass className="w-3 h-3" />
            <span>{destination.category}</span>
          </span>
          <span className="text-[11px] font-semibold bg-stone-900/80 text-stone-200 px-2.5 py-1 rounded-lg backdrop-blur-sm">
            {destination.district}
          </span>
        </div>

        {/* Destination Title & Native Name */}
        <div className="absolute bottom-3 left-4 right-4 text-left text-white z-10">
          <div className="flex items-baseline gap-2">
            <h3 className="text-xl sm:text-2xl font-black tracking-tight text-white drop-shadow-sm">
              {destination.name}
            </h3>
            {destination.odishaNameNative && (
              <span className="text-emerald-300 text-xs font-semibold">
                {destination.odishaNameNative}
              </span>
            )}
          </div>
          <p className="text-xs text-stone-200 line-clamp-1 mt-0.5">{destination.tagline}</p>
        </div>
      </div>

      {/* Scrollable Metric Content */}
      <div className="p-4 sm:p-6 space-y-5 overflow-y-auto max-h-[calc(100vh-280px)] text-left custom-scrollbar">
        {/* 1. Carrying Capacity Gauge */}
        <CarryingCapacityGauge
          currentVisitors={destination.carryingCapacity.currentVisitors}
          maxSustainableCapacity={destination.carryingCapacity.maxSustainableCapacity}
          capacityUsedPercent={destination.carryingCapacity.capacityUsedPercent}
          pressureStatus={destination.carryingCapacity.pressureStatus}
          peakWindow={destination.carryingCapacity.peakWindow}
          recommendedArrival={destination.carryingCapacity.recommendedArrival}
        />

        {/* 2. Destination Impact Overview Matrix (Bar Chart Visuals) */}
        <ImpactBreakdown destination={destination} />

        {/* 3. Sustainability Score Ring & Breakdown */}
        <SustainabilityScore
          score={destination.sustainability.score}
          breakdown={destination.sustainability.breakdown}
          keyEcologicalFeature={destination.sustainability.keyEcologicalFeature}
          defaultExpanded={false}
        />

        {/* 4. Community Benefit Rating & Local Retention */}
        <CommunityBenefitScore
          score={destination.communityBenefit.score}
          breakdown={destination.communityBenefit.breakdown}
          directHouseholdsSupported={destination.communityBenefit.directHouseholdsSupported}
          cooperativesCount={destination.communityBenefit.cooperativesCount}
          defaultExpanded={false}
        />

        {/* 5. "Why This Matters" Section */}
        <div className="bg-emerald-950 text-emerald-50 rounded-2xl p-5 border border-emerald-800/80 shadow-sm space-y-3">
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-emerald-500/20 text-emerald-300">
              <Lightbulb className="w-4 h-4 text-emerald-400" />
            </div>
            <h4 className="text-sm font-bold tracking-tight text-white">Why This Matters</h4>
          </div>
          <p className="text-xs text-stone-200 leading-relaxed">
            {destination.whyThisMatters}
          </p>

          {destination.practicalTips && destination.practicalTips.length > 0 && (
            <div className="pt-2 border-t border-emerald-800/60 space-y-1.5">
              <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-300">
                Regenerative Traveler Guidelines:
              </p>
              <ul className="space-y-1">
                {destination.practicalTips.map((tip, idx) => (
                  <li key={idx} className="flex items-start gap-1.5 text-xs text-stone-300">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 mt-0.5 shrink-0" />
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* 6. Data Transparency & Verification Info */}
        <DataVerificationBadge
          status={destination.transparency.verificationStatus}
          source={destination.transparency.dataSource}
          lastUpdated={destination.transparency.lastUpdated}
          validatorAgency={destination.transparency.validatorAgency}
          isDemoData={destination.transparency.isDemoData}
        />

        {/* 7. Action Button: View Full Destination Details */}
        <div className="pt-1">
          <button
            type="button"
            id={`view-full-details-${destination.id}`}
            onClick={() => onViewFullDetails(destination.id)}
            className="w-full inline-flex items-center justify-center gap-2 bg-nature-900 hover:bg-nature-800 text-white font-bold py-3.5 px-6 rounded-2xl transition-all shadow-md active:scale-98 cursor-pointer"
          >
            <span>View Full Destination Details & Initiatives</span>
            <ArrowRight className="w-4 h-4 text-emerald-400" />
          </button>
        </div>
      </div>
    </div>
  );
};
