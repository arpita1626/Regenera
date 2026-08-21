import React, { useState } from 'react';
import { MapPin, Sparkles, Gauge, Leaf, HeartHandshake } from 'lucide-react';
import { MapDestination, MapMetricLayer } from '../../data/mapData';

interface DestinationNodeProps {
  destination: MapDestination;
  isSelected: boolean;
  activeLayer: MapMetricLayer;
  onClick: () => void;
  onHover?: (isHovered: boolean) => void;
}

export const DestinationNode: React.FC<DestinationNodeProps> = ({
  destination,
  isSelected,
  activeLayer,
  onClick,
  onHover,
}) => {
  const [isHovered, setIsHovered] = useState(false);

  // Compute node theme color based on activeLayer
  const getNodeColor = () => {
    switch (activeLayer) {
      case 'tourist-pressure':
        if (destination.carryingCapacity.pressureStatus === 'Low') {
          return {
            fill: '#10b981', // emerald-500
            ring: 'rgba(16, 185, 129, 0.4)',
            badgeBg: 'bg-emerald-500',
            text: 'text-emerald-700',
            label: `${destination.carryingCapacity.pressureStatus} Pressure (${destination.carryingCapacity.capacityUsedPercent}%)`,
          };
        } else if (destination.carryingCapacity.pressureStatus === 'Moderate') {
          return {
            fill: '#f59e0b', // amber-500
            ring: 'rgba(245, 158, 11, 0.4)',
            badgeBg: 'bg-amber-500',
            text: 'text-amber-700',
            label: `${destination.carryingCapacity.pressureStatus} Pressure (${destination.carryingCapacity.capacityUsedPercent}%)`,
          };
        } else {
          return {
            fill: '#ef4444', // rose-500
            ring: 'rgba(239, 68, 68, 0.4)',
            badgeBg: 'bg-rose-500',
            text: 'text-rose-700',
            label: `${destination.carryingCapacity.pressureStatus} Pressure (${destination.carryingCapacity.capacityUsedPercent}%)`,
          };
        }

      case 'sustainability-score':
        if (destination.sustainability.score >= 85) {
          return {
            fill: '#059669', // emerald-600
            ring: 'rgba(5, 150, 105, 0.4)',
            badgeBg: 'bg-emerald-600',
            text: 'text-emerald-800',
            label: `Score: ${destination.sustainability.score}/100`,
          };
        } else if (destination.sustainability.score >= 70) {
          return {
            fill: '#0d9488', // teal-600
            ring: 'rgba(13, 148, 136, 0.4)',
            badgeBg: 'bg-teal-600',
            text: 'text-teal-800',
            label: `Score: ${destination.sustainability.score}/100`,
          };
        } else {
          return {
            fill: '#d97706', // amber-600
            ring: 'rgba(217, 119, 6, 0.4)',
            badgeBg: 'bg-amber-600',
            text: 'text-amber-800',
            label: `Score: ${destination.sustainability.score}/100`,
          };
        }

      case 'community-benefit':
        return {
          fill: '#0284c7', // sky-600
          ring: 'rgba(2, 132, 199, 0.4)',
          badgeBg: 'bg-sky-600',
          text: 'text-sky-800',
          label: `${destination.communityBenefit.breakdown.tourismRevenueRetainedLocally}% Local Retention`,
        };

      case 'carrying-capacity':
        const buffer = 100 - destination.carryingCapacity.capacityUsedPercent;
        if (buffer >= 60) {
          return {
            fill: '#10b981',
            ring: 'rgba(16, 185, 129, 0.4)',
            badgeBg: 'bg-emerald-500',
            text: 'text-emerald-700',
            label: `${buffer}% Buffer Remaining`,
          };
        } else if (buffer >= 30) {
          return {
            fill: '#f59e0b',
            ring: 'rgba(245, 158, 11, 0.4)',
            badgeBg: 'bg-amber-500',
            text: 'text-amber-700',
            label: `${buffer}% Buffer Remaining`,
          };
        } else {
          return {
            fill: '#ef4444',
            ring: 'rgba(239, 68, 68, 0.4)',
            badgeBg: 'bg-rose-500',
            text: 'text-rose-700',
            label: `${buffer}% Buffer Remaining`,
          };
        }
    }
  };

  const nodeColor = getNodeColor();

  const handleMouseEnter = () => {
    setIsHovered(true);
    if (onHover) onHover(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    if (onHover) onHover(false);
  };

  const { x, y, labelAnchor } = destination.mapCoordinates;

  // Compute label positioning
  const getLabelPositionClass = () => {
    switch (labelAnchor) {
      case 'bottom':
        return 'top-full left-1/2 -translate-x-1/2 mt-2';
      case 'top':
        return 'bottom-full left-1/2 -translate-x-1/2 mb-2';
      case 'right':
        return 'left-full top-1/2 -translate-y-1/2 ml-3';
      case 'left':
        return 'right-full top-1/2 -translate-y-1/2 mr-3';
      default:
        return 'top-full left-1/2 -translate-x-1/2 mt-2';
    }
  };

  return (
    <div
      style={{
        left: `${x}%`,
        top: `${y}%`,
      }}
      className="absolute -translate-x-1/2 -translate-y-1/2 z-20 group cursor-pointer"
    >
      {/* Outer Pulse Glow Animation */}
      <div
        style={{ backgroundColor: nodeColor.fill }}
        className={`absolute inset-0 rounded-full animate-ping opacity-30 ${
          isSelected ? 'scale-150 duration-700' : 'scale-100 duration-1000'
        }`}
      />

      {/* Main Interactive Button Node */}
      <button
        type="button"
        id={`map-node-${destination.id}`}
        aria-label={`Select ${destination.name}`}
        onClick={onClick}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onFocus={handleMouseEnter}
        onBlur={handleMouseLeave}
        style={{
          boxShadow: isSelected
            ? `0 0 0 6px ${nodeColor.ring}, 0 10px 25px -5px rgba(0, 0, 0, 0.4)`
            : isHovered
            ? `0 0 0 4px ${nodeColor.ring}, 0 6px 15px -3px rgba(0, 0, 0, 0.3)`
            : '0 4px 12px rgba(0, 0, 0, 0.25)',
        }}
        className={`relative flex items-center justify-center rounded-full transition-all duration-300 transform active:scale-90 ${
          isSelected
            ? 'w-11 h-11 bg-stone-900 text-white border-2 border-white scale-110'
            : isHovered
            ? 'w-10 h-10 bg-white text-stone-900 border-2 border-stone-900 scale-105'
            : 'w-8 h-8 sm:w-9 sm:h-9 bg-white text-stone-800 border-2 border-stone-700'
        }`}
      >
        <span
          style={{ backgroundColor: nodeColor.fill }}
          className="w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-full flex items-center justify-center text-white"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
        </span>
      </button>

      {/* Persistent Name Tag Badge */}
      <div
        className={`absolute ${getLabelPositionClass()} pointer-events-none whitespace-nowrap transition-all duration-300 z-10`}
      >
        <div
          className={`flex flex-col items-center sm:items-start px-2.5 py-1 rounded-xl shadow-lg border backdrop-blur-md transition-all ${
            isSelected
              ? 'bg-stone-950/95 text-white border-emerald-400/60 scale-105'
              : 'bg-white/95 text-stone-900 border-stone-300/80 hover:border-stone-400'
          }`}
        >
          <div className="flex items-center gap-1.5">
            <span
              style={{ backgroundColor: nodeColor.fill }}
              className="w-2 h-2 rounded-full shrink-0"
            />
            <span className="text-xs font-black tracking-tight">{destination.name}</span>
          </div>

          <span
            className={`text-[10px] font-bold ${
              isSelected ? 'text-emerald-300' : 'text-stone-500'
            }`}
          >
            {nodeColor.label}
          </span>
        </div>
      </div>

      {/* Hover Floating Card Tooltip */}
      {isHovered && !isSelected && (
        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-3 w-60 p-3 bg-stone-900/95 text-white rounded-2xl shadow-2xl border border-stone-700 pointer-events-none z-40 text-left animate-fadeIn backdrop-blur-md">
          <div className="flex items-center justify-between gap-1 mb-1.5">
            <span className="text-[10px] uppercase font-bold tracking-wider text-emerald-400">
              {destination.category}
            </span>
            <span className="text-[10px] text-stone-400">{destination.district}</span>
          </div>

          <h5 className="text-xs font-bold text-white mb-2 leading-snug">{destination.name}</h5>

          <div className="grid grid-cols-2 gap-2 text-[11px] pt-2 border-t border-stone-800">
            <div className="space-y-0.5">
              <span className="text-stone-400 flex items-center gap-1 text-[10px]">
                <Gauge className="w-3 h-3 text-emerald-400" />
                <span>Pressure</span>
              </span>
              <span className="font-bold text-emerald-300">
                {destination.carryingCapacity.pressureStatus} ({destination.carryingCapacity.capacityUsedPercent}%)
              </span>
            </div>

            <div className="space-y-0.5">
              <span className="text-stone-400 flex items-center gap-1 text-[10px]">
                <Leaf className="w-3 h-3 text-teal-400" />
                <span>Sustainability</span>
              </span>
              <span className="font-bold text-teal-300">
                {destination.sustainability.score}/100
              </span>
            </div>
          </div>

          <p className="text-[10px] text-stone-400 mt-2 italic">
            Click marker to inspect full carrying capacity & impact data
          </p>

          <div className="absolute top-full left-1/2 -translate-x-1/2 -mt-1 border-4 border-transparent border-t-stone-900"></div>
        </div>
      )}
    </div>
  );
};
