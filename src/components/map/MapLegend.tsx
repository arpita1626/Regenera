import React from 'react';
import { Gauge, Leaf, HeartHandshake, Users, Layers, Info } from 'lucide-react';
import { MapMetricLayer } from '../../data/mapData';

interface MapLegendProps {
  activeLayer: MapMetricLayer;
  onLayerChange: (layer: MapMetricLayer) => void;
  className?: string;
}

export const MapLegend: React.FC<MapLegendProps> = ({
  activeLayer,
  onLayerChange,
  className = '',
}) => {
  const layerOptions: {
    id: MapMetricLayer;
    label: string;
    icon: React.ElementType;
    shortDesc: string;
  }[] = [
    {
      id: 'tourist-pressure',
      label: 'Tourist Pressure',
      icon: Gauge,
      shortDesc: 'Live crowd levels & capacity thresholds',
    },
    {
      id: 'sustainability-score',
      label: 'Sustainability Score',
      icon: Leaf,
      shortDesc: 'Composite ecological health (0-100)',
    },
    {
      id: 'community-benefit',
      label: 'Community Benefit',
      icon: HeartHandshake,
      shortDesc: 'Livelihood equity & local revenue capture',
    },
    {
      id: 'carrying-capacity',
      label: 'Carrying Capacity',
      icon: Users,
      shortDesc: 'Visitor count vs. max ecological limit',
    },
  ];

  // Dynamic legend details based on active layer
  const renderLegendDetails = () => {
    switch (activeLayer) {
      case 'tourist-pressure':
        return (
          <div className="flex flex-wrap items-center gap-3 text-xs">
            <div className="flex items-center gap-1.5 bg-emerald-50 text-emerald-800 border border-emerald-200 px-2.5 py-1 rounded-lg">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 shadow-xs" />
              <span className="font-bold">Low Pressure</span>
              <span className="text-[10px] text-emerald-700 font-normal">(&lt;35% used)</span>
            </div>
            <div className="flex items-center gap-1.5 bg-amber-50 text-amber-800 border border-amber-200 px-2.5 py-1 rounded-lg">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500 shadow-xs" />
              <span className="font-bold">Moderate Pressure</span>
              <span className="text-[10px] text-amber-700 font-normal">(35–70%)</span>
            </div>
            <div className="flex items-center gap-1.5 bg-rose-50 text-rose-800 border border-rose-200 px-2.5 py-1 rounded-lg">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-500 shadow-xs" />
              <span className="font-bold">High Pressure</span>
              <span className="text-[10px] text-rose-700 font-normal">(&gt;70%)</span>
            </div>
          </div>
        );

      case 'sustainability-score':
        return (
          <div className="flex flex-wrap items-center gap-3 text-xs">
            <div className="flex items-center gap-1.5 bg-emerald-50 text-emerald-800 border border-emerald-200 px-2.5 py-1 rounded-lg">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-600 shadow-xs" />
              <span className="font-bold">85 – 100</span>
              <span className="text-[10px] text-emerald-700 font-normal">(Exceptional)</span>
            </div>
            <div className="flex items-center gap-1.5 bg-teal-50 text-teal-800 border border-teal-200 px-2.5 py-1 rounded-lg">
              <span className="w-2.5 h-2.5 rounded-full bg-teal-500 shadow-xs" />
              <span className="font-bold">70 – 84</span>
              <span className="text-[10px] text-teal-700 font-normal">(High / Stable)</span>
            </div>
            <div className="flex items-center gap-1.5 bg-amber-50 text-amber-800 border border-amber-200 px-2.5 py-1 rounded-lg">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500 shadow-xs" />
              <span className="font-bold">&lt; 70</span>
              <span className="text-[10px] text-amber-700 font-normal">(Requires Care)</span>
            </div>
          </div>
        );

      case 'community-benefit':
        return (
          <div className="flex flex-wrap items-center gap-3 text-xs">
            <div className="flex items-center gap-1.5 bg-sky-50 text-sky-800 border border-sky-200 px-2.5 py-1 rounded-lg">
              <span className="w-2.5 h-2.5 rounded-full bg-sky-600 shadow-xs" />
              <span className="font-bold">&gt; 80% Local Retention</span>
              <span className="text-[10px] text-sky-700 font-normal">(Direct SHG/Tribal fund)</span>
            </div>
            <div className="flex items-center gap-1.5 bg-blue-50 text-blue-800 border border-blue-200 px-2.5 py-1 rounded-lg">
              <span className="w-2.5 h-2.5 rounded-full bg-blue-500 shadow-xs" />
              <span className="font-bold">60 – 80% Retention</span>
              <span className="text-[10px] text-blue-700 font-normal">(Community split)</span>
            </div>
          </div>
        );

      case 'carrying-capacity':
        return (
          <div className="flex flex-wrap items-center gap-3 text-xs">
            <div className="flex items-center gap-1.5 bg-emerald-50 text-emerald-800 border border-emerald-200 px-2.5 py-1 rounded-lg">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 shadow-xs" />
              <span className="font-bold">&gt; 60% Capacity Buffer Left</span>
            </div>
            <div className="flex items-center gap-1.5 bg-amber-50 text-amber-800 border border-amber-200 px-2.5 py-1 rounded-lg">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-500 shadow-xs" />
              <span className="font-bold">30 – 60% Buffer Left</span>
            </div>
            <div className="flex items-center gap-1.5 bg-rose-50 text-rose-800 border border-rose-200 px-2.5 py-1 rounded-lg">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-500 shadow-xs" />
              <span className="font-bold">&lt; 30% Buffer (Nearing Limit)</span>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className={`bg-white/95 backdrop-blur-md rounded-2xl p-4 sm:p-5 border border-stone-200 shadow-md text-left space-y-3.5 ${className}`}>
      {/* Metric Layer Selector Tabs */}
      <div>
        <div className="flex items-center justify-between gap-2 mb-2.5">
          <div className="flex items-center gap-2 text-xs font-bold text-stone-900 uppercase tracking-wider">
            <Layers className="w-4 h-4 text-nature-700" />
            <span>Map Visualization Layer</span>
          </div>
          <span className="text-[11px] text-stone-500">Switch color theme</span>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2">
          {layerOptions.map((opt) => {
            const Icon = opt.icon;
            const isActive = activeLayer === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                id={`map-layer-${opt.id}`}
                onClick={() => onLayerChange(opt.id)}
                className={`flex items-center gap-2 p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                  isActive
                    ? 'bg-nature-900 text-white border-nature-950 shadow-sm font-semibold'
                    : 'bg-stone-50 hover:bg-stone-100 text-stone-700 border-stone-200 font-medium'
                }`}
              >
                <Icon
                  className={`w-4 h-4 shrink-0 ${
                    isActive ? 'text-emerald-400' : 'text-stone-500'
                  }`}
                />
                <span className="text-xs truncate">{opt.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Dynamic Color Scale Legend */}
      <div className="pt-2 border-t border-stone-100 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 text-xs text-stone-500 font-medium">
          <span>Current Scale:</span>
        </div>
        {renderLegendDetails()}
      </div>
    </div>
  );
};
