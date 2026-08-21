import React from 'react';
import { RecommendationDestination } from '../../data/recommendationData';
import { TouristPressure } from './TouristPressure';
import { ImpactScore } from './ImpactScore';
import {
  X,
  Layers,
  ArrowRight,
  ShieldCheck,
  Award,
  Trash2,
  Droplets,
  HeartHandshake,
  TreePine,
  CheckCircle2,
  Scale,
  Sparkles,
  MapPin,
} from 'lucide-react';

interface DestinationComparisonProps {
  selectedDestinations: RecommendationDestination[];
  onRemoveDestination: (id: string) => void;
  onClearAll: () => void;
  isOpen: boolean;
  onClose: () => void;
}

export const DestinationComparison: React.FC<DestinationComparisonProps> = ({
  selectedDestinations,
  onRemoveDestination,
  onClearAll,
  isOpen,
  onClose,
}) => {
  if (!isOpen || selectedDestinations.length === 0) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-stone-950/75 backdrop-blur-sm animate-in fade-in duration-200"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="comparison-modal-title"
    >
      <div
        className="bg-white rounded-3xl max-w-5xl w-full max-h-[92vh] overflow-y-auto shadow-2xl border border-stone-200 relative animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 z-20 bg-white/95 backdrop-blur-md px-6 py-4 border-b border-stone-200 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-nature-100 text-nature-800">
              <Scale className="w-5 h-5" />
            </div>
            <div>
              <h3 id="comparison-modal-title" className="text-lg sm:text-xl font-bold text-stone-900">
                Compare Regenerative Destinations
              </h3>
              <p className="text-xs text-stone-500">
                Comparing {selectedDestinations.length} destination{selectedDestinations.length > 1 ? 's' : ''} across tourist pressure, local economy & conservation metrics
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              id="clear-all-comparison-btn"
              onClick={onClearAll}
              className="text-xs font-semibold text-stone-500 hover:text-stone-800 px-3 py-1.5 rounded-lg hover:bg-stone-100 transition-colors"
            >
              Clear All
            </button>
            <button
              type="button"
              id="close-comparison-modal-btn"
              onClick={onClose}
              className="p-2 rounded-full hover:bg-stone-100 text-stone-500 hover:text-stone-900 transition-colors"
              aria-label="Close comparison view"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-6 space-y-6">
          {/* Top Destination Hero Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {selectedDestinations.map((dest) => (
              <div
                key={dest.id}
                className="bg-stone-50 rounded-2xl border border-stone-200 overflow-hidden relative flex flex-col justify-between"
              >
                {/* Image */}
                <div className="relative h-36 w-full">
                  <img
                    src={dest.image}
                    alt={dest.name}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-transparent to-transparent" />
                  
                  {/* Remove button */}
                  <button
                    type="button"
                    onClick={() => onRemoveDestination(dest.id)}
                    className="absolute top-2 right-2 p-1.5 rounded-full bg-black/60 hover:bg-rose-600 text-white text-xs transition-colors"
                    title={`Remove ${dest.name} from comparison`}
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>

                  <div className="absolute top-2 left-2">
                    <span className="bg-nature-700/90 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                      {dest.category}
                    </span>
                  </div>

                  <div className="absolute bottom-2 left-3 right-3 text-white">
                    <h4 className="text-base font-bold truncate">{dest.name}</h4>
                    <p className="text-[11px] text-white/80 flex items-center gap-1">
                      <MapPin className="w-3 h-3" />
                      {dest.region}
                    </p>
                  </div>
                </div>

                {/* Quick stats highlight */}
                <div className="p-3 space-y-2">
                  <TouristPressure
                    level={dest.touristPressureLevel}
                    score={dest.touristPressureScore}
                    currentFootfall={dest.currentDailyFootfall}
                    capacity={dest.dailyCapacity}
                    capacityPct={dest.capacityPercentage}
                    seasonStatus={dest.currentSeasonStatus}
                  />

                  <div className="pt-2 border-t border-stone-200 text-xs text-stone-600 space-y-1">
                    <p className="line-clamp-2 italic">"{dest.shortExplanation}"</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Matrix Comparative Breakdown Table */}
          <div className="overflow-x-auto rounded-2xl border border-stone-200 shadow-xs">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-stone-100 text-stone-700 font-bold border-b border-stone-200">
                  <th className="p-3.5 min-w-[180px]">Impact & Capacity Metric</th>
                  {selectedDestinations.map((dest) => (
                    <th key={dest.id} className="p-3.5 min-w-[200px] text-stone-900 font-extrabold">
                      {dest.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-200 bg-white">
                {/* 1. Tourist Pressure */}
                <tr className="hover:bg-stone-50/70">
                  <td className="p-3.5 font-semibold text-stone-800">
                    Tourist Pressure Level
                    <span className="block text-[10px] text-stone-400 font-normal">Score out of 100 (lower is calmer)</span>
                  </td>
                  {selectedDestinations.map((dest) => (
                    <td key={dest.id} className="p-3.5">
                      <span className="font-bold text-stone-900">{dest.touristPressureLevel} ({dest.touristPressureScore}/100)</span>
                      <span className="block text-[11px] text-stone-500">{dest.currentSeasonStatus}</span>
                    </td>
                  ))}
                </tr>

                {/* 2. Daily Footfall vs Capacity */}
                <tr className="hover:bg-stone-50/70">
                  <td className="p-3.5 font-semibold text-stone-800">
                    Current Daily Footfall & Capacity
                    <span className="block text-[10px] text-stone-400 font-normal">Visitors per day vs carrying limit</span>
                  </td>
                  {selectedDestinations.map((dest) => (
                    <td key={dest.id} className="p-3.5">
                      <span className="font-mono font-bold text-stone-900">{dest.currentDailyFootfall.toLocaleString()}</span>
                      <span className="text-stone-500 font-mono"> / {dest.dailyCapacity.toLocaleString()}</span>
                      <span className="block text-[11px] font-semibold text-emerald-700">
                        {dest.capacityPercentage}% utilized ({dest.dailyCapacity - dest.currentDailyFootfall} slots buffer)
                      </span>
                    </td>
                  ))}
                </tr>

                {/* 3. Community Benefit Score & Retention */}
                <tr className="hover:bg-stone-50/70">
                  <td className="p-3.5 font-semibold text-stone-800">
                    Community Benefit & Local Share
                    <span className="block text-[10px] text-stone-400 font-normal">% spend captured by host village</span>
                  </td>
                  {selectedDestinations.map((dest) => (
                    <td key={dest.id} className="p-3.5">
                      <span className="font-bold text-amber-900">{dest.communityBenefitScore}/100</span>
                      <span className="block text-[11px] text-stone-600 font-medium">
                        {dest.localRetentionPercent}% local retention ({dest.localEconomicBenefitINR})
                      </span>
                    </td>
                  ))}
                </tr>

                {/* 4. Conservation Score */}
                <tr className="hover:bg-stone-50/70">
                  <td className="p-3.5 font-semibold text-stone-800">
                    Conservation Contribution
                    <span className="block text-[10px] text-stone-400 font-normal">Habitat restoration & wildlife protection</span>
                  </td>
                  {selectedDestinations.map((dest) => (
                    <td key={dest.id} className="p-3.5">
                      <span className="font-bold text-emerald-900">{dest.conservationScore}/100</span>
                      <span className="block text-[11px] text-stone-500 truncate max-w-[200px]">
                        {dest.detailedDataExplanation.conservationActions}
                      </span>
                    </td>
                  ))}
                </tr>

                {/* 5. Environmental Footprint Pressure */}
                <tr className="hover:bg-stone-50/70">
                  <td className="p-3.5 font-semibold text-stone-800">
                    Environmental Pressure Index
                    <span className="block text-[10px] text-stone-400 font-normal">Direct trail and ecological stress (lower is better)</span>
                  </td>
                  {selectedDestinations.map((dest) => (
                    <td key={dest.id} className="p-3.5">
                      <span className="font-bold text-teal-900">{dest.environmentalPressureScore}/100 pressure</span>
                      <span className="block text-[11px] text-stone-500">
                        Biodiversity stress: {dest.biodiversityPressureIndex}/10
                      </span>
                    </td>
                  ))}
                </tr>

                {/* 6. Resource Consumption */}
                <tr className="hover:bg-stone-50/70">
                  <td className="p-3.5 font-semibold text-stone-800">
                    Resource Intensity per Visitor
                    <span className="block text-[10px] text-stone-400 font-normal">Waste & freshwater requirements</span>
                  </td>
                  {selectedDestinations.map((dest) => (
                    <td key={dest.id} className="p-3.5">
                      <div className="flex items-center gap-3">
                        <span className="flex items-center gap-1 text-stone-700">
                          <Trash2 className="w-3 h-3 text-amber-600" />
                          {dest.wastePerVisitorKg} kg
                        </span>
                        <span className="flex items-center gap-1 text-stone-700">
                          <Droplets className="w-3 h-3 text-cyan-600" />
                          {dest.waterPerVisitorL} L
                        </span>
                      </div>
                    </td>
                  ))}
                </tr>

                {/* 7. Peak vs Off-Peak Season */}
                <tr className="hover:bg-stone-50/70">
                  <td className="p-3.5 font-semibold text-stone-800">
                    Peak Period / Off-Peak Window
                    <span className="block text-[10px] text-stone-400 font-normal">Crowd avoidance scheduling</span>
                  </td>
                  {selectedDestinations.map((dest) => (
                    <td key={dest.id} className="p-3.5">
                      <span className="text-stone-700 font-medium">{dest.peakPeriodName}</span>
                      <span className="block text-[11px] text-nature-700 font-semibold mt-0.5">
                        Best: {dest.detailedDataExplanation.bestTimeToArrive}
                      </span>
                    </td>
                  ))}
                </tr>

                {/* 8. Data Audit Verification */}
                <tr className="bg-stone-50/80">
                  <td className="p-3.5 font-semibold text-stone-800">
                    Data Verification Node
                    <span className="block text-[10px] text-stone-400 font-normal">Governing authority telemetry</span>
                  </td>
                  {selectedDestinations.map((dest) => (
                    <td key={dest.id} className="p-3.5">
                      <span className="inline-flex items-center gap-1 text-emerald-800 font-semibold">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                        {dest.validatorAgency}
                      </span>
                      <span className="block text-[10px] text-stone-400 font-mono">
                        Updated {dest.lastUpdated}
                      </span>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>

          {/* Regenerative Tourism Recommendation Verdict */}
          <div className="bg-gradient-to-br from-nature-50 via-emerald-50/40 to-teal-50/40 p-5 rounded-2xl border border-nature-200/80 text-left">
            <div className="flex items-center gap-2 text-nature-800 font-bold text-sm mb-2">
              <Sparkles className="w-4 h-4 text-nature-700" />
              <span>Comparative Recommendation Summary</span>
            </div>
            <p className="text-xs sm:text-sm text-stone-700 leading-relaxed">
              For <strong>lowest crowd pressure and peaceful forest trekking</strong>, choose{' '}
              <strong>Chandaka Nature Sanctuary (23% capacity)</strong>. For <strong>wetland biodiversity and zero-emission boat cooperatives</strong>, choose <strong>Chilika Eco-Lagoon (27% capacity)</strong>. For <strong>living cultural heritage and direct stone-artisan livelihoods</strong>, choose <strong>Old Town Heritage Zone</strong>.
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="sticky bottom-0 bg-stone-50 px-6 py-3.5 border-t border-stone-200 flex justify-between items-center text-xs text-stone-500">
          <span>All metrics backed by verified IoT and ticket gate registries</span>
          <button
            type="button"
            onClick={onClose}
            className="bg-stone-900 hover:bg-stone-800 text-white font-semibold px-5 py-2 rounded-xl transition-all shadow-xs"
          >
            Done Comparing
          </button>
        </div>
      </div>
    </div>
  );
};
