import React from 'react';
import { RecommendationDestination } from '../../data/recommendationData';
import { TouristPressure } from './TouristPressure';
import { ImpactScore } from './ImpactScore';
import {
  X,
  Sparkles,
  ShieldCheck,
  Clock,
  HeartHandshake,
  TreePine,
  Droplets,
  Trash2,
  Calendar,
  CheckCircle2,
  ExternalLink,
  MapPin,
  HelpCircle,
  TrendingDown,
  Info,
} from 'lucide-react';

interface RecommendationReasonProps {
  destination: RecommendationDestination | null;
  isOpen: boolean;
  onClose: () => void;
}

export const RecommendationReason: React.FC<RecommendationReasonProps> = ({
  destination,
  isOpen,
  onClose,
}) => {
  if (!isOpen || !destination) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-stone-950/70 backdrop-blur-sm animate-in fade-in duration-200"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="recommendation-modal-title"
    >
      <div
        className="bg-white rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-stone-200 relative animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header with image banner */}
        <div className="relative h-48 sm:h-56 w-full overflow-hidden rounded-t-3xl bg-stone-900">
          <img
            src={destination.image}
            alt={destination.name}
            className="w-full h-full object-cover filter brightness-90"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-stone-950/90 via-stone-950/40 to-transparent" />

          {/* Close button */}
          <button
            type="button"
            onClick={onClose}
            id="close-recommendation-modal-btn"
            className="absolute top-4 right-4 z-20 p-2.5 rounded-full bg-black/60 hover:bg-black/80 text-white backdrop-blur-md transition-all focus:outline-none focus:ring-2 focus:ring-nature-400"
            aria-label="Close why this destination explanation"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Verification Badge */}
          <div className="absolute top-4 left-4 z-10 bg-black/60 backdrop-blur-md text-white/95 text-xs px-3 py-1.5 rounded-full border border-white/20 flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            <span className="font-semibold">{destination.dataStatus}</span>
            <span className="text-white/60">|</span>
            <span className="text-[11px] text-white/80">Updated: {destination.lastUpdated}</span>
          </div>

          {/* Bottom Title on Image */}
          <div className="absolute bottom-4 left-4 right-4 text-white">
            <div className="flex items-center gap-2 mb-1">
              <span className="bg-nature-700/90 text-white text-[11px] font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider flex items-center gap-1">
                <Sparkles className="w-3 h-3" />
                {destination.recommendedBadge}
              </span>
              <span className="text-white/80 text-xs flex items-center gap-1">
                <MapPin className="w-3 h-3" />
                {destination.region}, {destination.state}
              </span>
            </div>
            <h3 id="recommendation-modal-title" className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              {destination.name}
            </h3>
          </div>
        </div>

        {/* Modal Content */}
        <div className="p-6 sm:p-8 space-y-6 text-left">
          {/* Main "Why Visit Now" Highlight Box */}
          <div className="bg-nature-50/80 rounded-2xl p-5 border border-nature-200/80 shadow-xs">
            <div className="flex items-center gap-2 text-nature-800 font-bold text-sm mb-2">
              <Sparkles className="w-4 h-4 text-nature-700" />
              <span>Why Visit Now?</span>
            </div>
            <p className="text-stone-800 text-sm sm:text-base leading-relaxed">
              "{destination.whyVisitNow}"
            </p>
          </div>

          {/* Tourist Flow & Carrying Capacity Breakdown */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-stone-500 mb-3 flex items-center gap-1.5">
              <TrendingDown className="w-4 h-4 text-emerald-600" />
              Real-Time Tourist Flow & Capacity Telemetry
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 bg-stone-50 p-4 rounded-2xl border border-stone-200">
              <div>
                <p className="text-xs text-stone-500 font-medium">Current Daily Footfall</p>
                <p className="text-xl font-mono font-extrabold text-stone-900 mt-0.5">
                  {destination.currentDailyFootfall.toLocaleString()}
                  <span className="text-xs text-stone-400 font-normal font-sans ml-1">visitors/day</span>
                </p>
                <p className="text-[11px] text-emerald-700 font-semibold mt-0.5 flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3" />
                  {destination.currentSeasonStatus}
                </p>
              </div>

              <div>
                <p className="text-xs text-stone-500 font-medium">Daily Safe Capacity</p>
                <p className="text-xl font-mono font-extrabold text-stone-900 mt-0.5">
                  {destination.dailyCapacity.toLocaleString()}
                  <span className="text-xs text-stone-400 font-normal font-sans ml-1">carrying cap</span>
                </p>
                <p className="text-[11px] text-stone-600 mt-0.5">
                  {destination.capacityPercentage}% capacity utilized
                </p>
              </div>

              <div>
                <p className="text-xs text-stone-500 font-medium">Ecological Buffer</p>
                <p className="text-xl font-mono font-extrabold text-nature-700 mt-0.5">
                  +{(destination.dailyCapacity - destination.currentDailyFootfall).toLocaleString()}
                </p>
                <p className="text-[11px] text-stone-500 mt-0.5">
                  Slots available safely
                </p>
              </div>
            </div>

            <div className="mt-3 bg-white p-3 rounded-xl border border-stone-200 text-xs text-stone-600 space-y-1.5">
              <p>
                <strong className="text-stone-800">Crowd Analysis:</strong> {destination.detailedDataExplanation.crowdAnalysis}
              </p>
              <p>
                <strong className="text-stone-800">Peak Season Warning:</strong> {destination.peakPeriodName} (higher congestion and ticket queues).
              </p>
              <p className="flex items-center gap-1 text-nature-800 font-medium">
                <Clock className="w-3.5 h-3.5 text-nature-600" />
                <span>Best time to arrive: {destination.detailedDataExplanation.bestTimeToArrive}</span>
              </p>
            </div>
          </div>

          {/* Impact Matrix (4 Key Pillar Scores) */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-stone-500 mb-3 flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-nature-600" />
              Verified Regenerative Impact Scores
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <ImpactScore
                label="Tourist Pressure"
                score={destination.touristPressureScore}
                type="pressure"
                sublabel={`Current load: ${destination.touristPressureLevel} (${destination.capacityPercentage}% capacity)`}
                size="md"
              />

              <ImpactScore
                label="Environmental Footprint Pressure"
                score={destination.environmentalPressureScore}
                type="pressure"
                sublabel="Low ecosystem stress & minimal trail erosion"
                size="md"
              />

              <ImpactScore
                label="Community Benefit Score"
                score={destination.communityBenefitScore}
                type="community"
                sublabel={`${destination.localRetentionPercent}% spend retained by locals (${destination.localEconomicBenefitINR})`}
                size="md"
              />

              <ImpactScore
                label="Conservation Contribution"
                score={destination.conservationScore}
                type="conservation"
                sublabel="Direct tariff funding biodiversity restoration"
                size="md"
              />
            </div>
          </div>

          {/* Resource & Footprint Telemetry */}
          <div className="bg-stone-50 rounded-2xl p-4 border border-stone-200">
            <h4 className="text-xs font-bold uppercase tracking-wider text-stone-700 mb-3">
              Average Resource & Biodiversity Intensity per Visitor
            </h4>
            <div className="grid grid-cols-3 gap-2 text-center">
              <div className="bg-white p-3 rounded-xl border border-stone-200/80">
                <div className="flex justify-center mb-1 text-amber-600">
                  <Trash2 className="w-4 h-4" />
                </div>
                <p className="text-lg font-mono font-bold text-stone-900">{destination.wastePerVisitorKg} kg</p>
                <p className="text-[10px] text-stone-500 font-medium">Waste / Visitor</p>
              </div>

              <div className="bg-white p-3 rounded-xl border border-stone-200/80">
                <div className="flex justify-center mb-1 text-cyan-600">
                  <Droplets className="w-4 h-4" />
                </div>
                <p className="text-lg font-mono font-bold text-stone-900">{destination.waterPerVisitorL} L</p>
                <p className="text-[10px] text-stone-500 font-medium">Freshwater Draw</p>
              </div>

              <div className="bg-white p-3 rounded-xl border border-stone-200/80">
                <div className="flex justify-center mb-1 text-emerald-600">
                  <TreePine className="w-4 h-4" />
                </div>
                <p className="text-lg font-mono font-bold text-stone-900">{destination.biodiversityPressureIndex}/10</p>
                <p className="text-[10px] text-stone-500 font-medium">Biodiversity Stress</p>
              </div>
            </div>
          </div>

          {/* Community & Conservation Action Stories */}
          <div className="space-y-2 text-xs text-stone-700 bg-emerald-50/50 p-4 rounded-2xl border border-emerald-200/60">
            <p className="flex items-start gap-2">
              <HeartHandshake className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
              <span>
                <strong className="text-stone-900">Community Revenue Distribution:</strong> {destination.detailedDataExplanation.communityImpact}
              </span>
            </p>
            <p className="flex items-start gap-2">
              <TreePine className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
              <span>
                <strong className="text-stone-900">Conservation Action:</strong> {destination.detailedDataExplanation.conservationActions}
              </span>
            </p>
          </div>

          {/* Data Transparency & Disclaimer Footer */}
          <div className="border-t border-stone-200 pt-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 text-xs text-stone-500">
            <div className="space-y-0.5">
              <p className="font-semibold text-stone-800 flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-nature-600" />
                Audited by {destination.validatorAgency}
              </p>
              <p className="text-[11px] text-stone-400">
                Data Source: {destination.dataSource} • Hash: <span className="font-mono text-stone-500">{destination.auditHash}</span>
              </p>
            </div>
            <div className="bg-stone-100 text-stone-600 px-3 py-1.5 rounded-xl text-[11px] border border-stone-200 flex items-center gap-1">
              <Info className="w-3 h-3 text-stone-500" />
              <span>Data-driven recommendation, not absolute fact</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
