import React, { useState } from 'react';
import {
  MapPin,
  Sparkles,
  Compass,
  Gauge,
  Leaf,
  HeartHandshake,
  ShieldCheck,
  ArrowRight,
  Info,
  Layers,
  HelpCircle,
} from 'lucide-react';
import { mapDestinations, MapDestination, MapMetricLayer } from '../../data/mapData';
import { OdishaMap } from './OdishaMap';
import { MapLegend } from './MapLegend';
import { DestinationInfoPanel } from './DestinationInfoPanel';
import { DataVerificationBadge } from './DataVerificationBadge';
import { DestinationModal } from '../DestinationModal';
import { destinations as fullDestinationsList } from '../../data/mockData';

interface ExploreOdishaSectionProps {
  className?: string;
  defaultDestinationId?: string;
}

export const ExploreOdishaSection: React.FC<ExploreOdishaSectionProps> = ({
  className = '',
  defaultDestinationId = 'chilika-eco-lagoon',
}) => {
  const [activeLayer, setActiveLayer] = useState<MapMetricLayer>('tourist-pressure');
  const [selectedDestination, setSelectedDestination] = useState<MapDestination | null>(
    mapDestinations.find((d) => d.id === defaultDestinationId) || mapDestinations[0]
  );
  const [modalDestinationId, setModalDestinationId] = useState<string | null>(null);

  // Find full destination object for the modal if requested
  const activeFullDestination = fullDestinationsList.find(
    (d) => d.id === (modalDestinationId || selectedDestination?.id)
  );

  const handleSelectDestination = (dest: MapDestination) => {
    setSelectedDestination(dest);
  };

  const handleViewFullDetails = (destId: string) => {
    setModalDestinationId(destId);
  };

  return (
    <section
      id="explore-odisha-responsibly"
      className={`py-12 sm:py-16 lg:py-20 bg-stone-100/60 relative overflow-hidden ${className}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-10">
        {/* Section Header */}
        <div className="text-left space-y-3">
          <div className="inline-flex items-center gap-2 text-xs font-bold text-nature-800 uppercase tracking-widest bg-nature-100/90 border border-nature-200/80 px-3.5 py-1.5 rounded-full">
            <Compass className="w-3.5 h-3.5 text-nature-700" />
            <span>Statewide Tourism Intelligence Grid</span>
          </div>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2 max-w-3xl">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-stone-900 tracking-tight">
                Explore Odisha Responsibly
              </h2>
              <p className="text-stone-600 text-base sm:text-lg leading-relaxed">
                Explore destinations across Odisha and discover their current carrying capacity, sustainability performance, and community impact.
              </p>
            </div>

            {/* Global Demo Data & Indicator Notice Badge */}
            <div className="shrink-0 flex items-center gap-2">
              <DataVerificationBadge
                compact
                status="Verified"
                source="Odisha Ecotourism & CDA Registry"
                lastUpdated="22 Aug 2026"
                isDemoData={true}
              />
            </div>
          </div>
        </div>

        {/* Map Legend & Layer Controls */}
        <MapLegend
          activeLayer={activeLayer}
          onLayerChange={(layer) => setActiveLayer(layer)}
        />

        {/* Main Interactive Grid: Map Canvas + Live Information Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Left / Center: Interactive Vector Map */}
          <div className="lg:col-span-7 xl:col-span-7 space-y-4">
            <OdishaMap
              destinations={mapDestinations}
              selectedDestinationId={selectedDestination?.id || null}
              activeLayer={activeLayer}
              onSelectDestination={handleSelectDestination}
            />

            {/* Destination Selection Cards Bar */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {mapDestinations.map((dest) => {
                const isSelected = selectedDestination?.id === dest.id;
                return (
                  <button
                    key={dest.id}
                    type="button"
                    id={`dest-card-select-${dest.id}`}
                    onClick={() => handleSelectDestination(dest)}
                    className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer flex flex-col justify-between ${
                      isSelected
                        ? 'bg-nature-900 text-white border-nature-950 shadow-md ring-2 ring-emerald-400/40'
                        : 'bg-white hover:bg-stone-50 text-stone-800 border-stone-200 shadow-xs'
                    }`}
                  >
                    <div className="space-y-1">
                      <div className="flex items-center justify-between gap-1">
                        <span
                          className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded ${
                            isSelected
                              ? 'bg-emerald-400/20 text-emerald-300'
                              : 'bg-stone-100 text-stone-600'
                          }`}
                        >
                          {dest.category.split(' ')[0]}
                        </span>
                        <span
                          className={`text-[10px] font-bold ${
                            dest.carryingCapacity.pressureStatus === 'Low'
                              ? isSelected ? 'text-emerald-300' : 'text-emerald-700'
                              : isSelected ? 'text-amber-300' : 'text-amber-700'
                          }`}
                        >
                          {dest.carryingCapacity.pressureStatus} ({dest.carryingCapacity.capacityUsedPercent}%)
                        </span>
                      </div>
                      <h4 className="text-sm font-bold truncate leading-snug">{dest.name}</h4>
                    </div>

                    <div className="pt-2 mt-2 border-t border-stone-200/40 flex items-center justify-between text-[11px]">
                      <span className={isSelected ? 'text-stone-300' : 'text-stone-500'}>
                        Eco Score: <strong>{dest.sustainability.score}/100</strong>
                      </span>
                      <span className={isSelected ? 'text-emerald-300 font-bold' : 'text-nature-700 font-semibold'}>
                        Inspect →
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Detailed Destination Information Panel */}
          <div className="lg:col-span-5 xl:col-span-5">
            {selectedDestination ? (
              <DestinationInfoPanel
                destination={selectedDestination}
                onClose={() => setSelectedDestination(null)}
                onViewFullDetails={handleViewFullDetails}
              />
            ) : (
              <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 border border-stone-200 text-center space-y-4 shadow-sm flex flex-col items-center justify-center min-h-[400px]">
                <div className="w-14 h-14 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center">
                  <MapPin className="w-7 h-7" />
                </div>
                <div className="space-y-1 max-w-sm">
                  <h3 className="text-lg font-bold text-stone-900">Select a Destination Node</h3>
                  <p className="text-xs text-stone-600 leading-relaxed">
                    Click on any marker on the Odisha map (Chilika, Old Town, or Chandaka) to inspect real-time visitor capacity, sustainability indicators, and community benefit ratings.
                  </p>
                </div>
                <div className="flex gap-2">
                  {mapDestinations.map((d) => (
                    <button
                      key={d.id}
                      type="button"
                      onClick={() => handleSelectDestination(d)}
                      className="text-xs font-bold bg-nature-100 text-nature-900 px-3 py-1.5 rounded-xl hover:bg-nature-200 transition-colors"
                    >
                      {d.name.split(' ')[0]}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Full Destination Modal when clicking "View Full Destination Details" */}
      {modalDestinationId && activeFullDestination && (
        <DestinationModal
          destination={activeFullDestination}
          isOpen={true}
          onClose={() => setModalDestinationId(null)}
        />
      )}
    </section>
  );
};
