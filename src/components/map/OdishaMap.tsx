import React, { useState, useRef } from 'react';
import {
  ZoomIn,
  ZoomOut,
  RotateCcw,
  Compass,
  MapPin,
  Sparkles,
  Maximize2,
  Navigation2,
  Layers,
  Info,
} from 'lucide-react';
import { MapDestination, MapMetricLayer } from '../../data/mapData';
import { DestinationNode } from './DestinationNode';

interface OdishaMapProps {
  destinations: MapDestination[];
  selectedDestinationId: string | null;
  activeLayer: MapMetricLayer;
  onSelectDestination: (destination: MapDestination) => void;
  className?: string;
}

export const OdishaMap: React.FC<OdishaMapProps> = ({
  destinations,
  selectedDestinationId,
  activeLayer,
  onSelectDestination,
  className = '',
}) => {
  const [zoomLevel, setZoomLevel] = useState<number>(1);
  const [panOffset, setPanOffset] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const mapContainerRef = useRef<HTMLDivElement>(null);

  // Zoom controls
  const handleZoomIn = () => {
    setZoomLevel((prev) => Math.min(prev + 0.35, 2.5));
  };

  const handleZoomOut = () => {
    setZoomLevel((prev) => {
      const next = Math.max(prev - 0.35, 1);
      if (next === 1) setPanOffset({ x: 0, y: 0 });
      return next;
    });
  };

  const handleResetZoom = () => {
    setZoomLevel(1);
    setPanOffset({ x: 0, y: 0 });
  };

  // When a destination is selected, gently center/zoom in towards its coordinates
  const handleNodeClick = (destination: MapDestination) => {
    onSelectDestination(destination);
    // Smoothly focus towards the destination
    const targetX = (50 - destination.mapCoordinates.x) * 0.5;
    const targetY = (50 - destination.mapCoordinates.y) * 0.5;
    setPanOffset({ x: targetX, y: targetY });
    if (zoomLevel === 1) {
      setZoomLevel(1.35);
    }
  };

  return (
    <div
      ref={mapContainerRef}
      id="interactive-odisha-map-container"
      className={`relative w-full h-[520px] sm:h-[620px] lg:h-[680px] bg-gradient-to-br from-emerald-950/95 via-stone-900 to-nature-950 rounded-3xl overflow-hidden border border-emerald-900/40 shadow-2xl select-none ${className}`}
    >
      {/* Background Topographic / Grid Pattern */}
      <div className="absolute inset-0 opacity-15 pointer-events-none">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="odisha-grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path
                d="M 40 0 L 0 0 0 40"
                fill="none"
                stroke="rgba(52, 211, 153, 0.4)"
                strokeWidth="0.75"
              />
              <circle cx="0" cy="0" r="1.5" fill="rgba(52, 211, 153, 0.6)" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#odisha-grid)" />
        </svg>
      </div>

      {/* Map Header Overlay Bar */}
      <div className="absolute top-4 left-4 right-4 z-30 flex flex-wrap items-center justify-between gap-3 pointer-events-none">
        <div className="pointer-events-auto bg-stone-900/90 backdrop-blur-md px-3.5 py-2 rounded-2xl border border-stone-700/80 shadow-lg text-left">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-xs font-bold text-white tracking-wide">
              ODISHA GEOGRAPHIC TELEMETRY
            </span>
          </div>
          <span className="text-[10px] text-emerald-300/90 block">
            Statewide Carrying Capacity & Sustainability Grid
          </span>
        </div>

        {/* Zoom and Reset Controls */}
        <div className="pointer-events-auto flex items-center gap-1.5 bg-stone-900/90 backdrop-blur-md p-1.5 rounded-2xl border border-stone-700/80 shadow-lg">
          <button
            type="button"
            id="map-zoom-in-btn"
            aria-label="Zoom in map"
            onClick={handleZoomIn}
            className="w-8 h-8 rounded-xl bg-stone-800 hover:bg-stone-700 text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <ZoomIn className="w-4 h-4" />
          </button>
          <button
            type="button"
            id="map-zoom-out-btn"
            aria-label="Zoom out map"
            onClick={handleZoomOut}
            className="w-8 h-8 rounded-xl bg-stone-800 hover:bg-stone-700 text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <ZoomOut className="w-4 h-4" />
          </button>
          <button
            type="button"
            id="map-reset-zoom-btn"
            aria-label="Reset map zoom"
            onClick={handleResetZoom}
            className="w-8 h-8 rounded-xl bg-stone-800 hover:bg-stone-700 text-white flex items-center justify-center transition-colors cursor-pointer"
            title="Reset Map"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Interactive Map Transform Canvas */}
      <div
        className="w-full h-full relative transition-transform duration-700 ease-out"
        style={{
          transform: `scale(${zoomLevel}) translate(${panOffset.x}%, ${panOffset.y}%)`,
          transformOrigin: '50% 50%',
        }}
      >
        {/* Stylized SVG Map of Odisha */}
        <svg
          viewBox="0 0 1000 850"
          className="w-full h-full object-contain filter drop-shadow-[0_15px_35px_rgba(0,0,0,0.7)]"
          preserveAspectRatio="xMidYMid meet"
        >
          <defs>
            {/* Gradients for Landmass and Sea */}
            <linearGradient id="odishaLandGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#1e3a2b" />
              <stop offset="40%" stopColor="#172e22" />
              <stop offset="80%" stopColor="#0f231a" />
              <stop offset="100%" stopColor="#0a1a12" />
            </linearGradient>

            <linearGradient id="bayOfBengalGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#022c3b" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#083344" stopOpacity="0.8" />
            </linearGradient>

            <linearGradient id="chilikaWaterGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#06b6d4" />
              <stop offset="100%" stopColor="#0284c7" />
            </linearGradient>

            <filter id="landGlow" x="-10%" y="-10%" width="120%" height="120%">
              <feDropShadow dx="0" dy="8" stdDeviation="12" floodColor="#047857" floodOpacity="0.25" />
            </filter>
          </defs>

          {/* Ocean Water Backdrop (Bay of Bengal) */}
          <path
            d="M 680 280 C 780 340, 850 480, 890 620 C 930 750, 960 850, 1000 850 L 1000 200 L 750 150 Z"
            fill="url(#bayOfBengalGradient)"
          />

          {/* Stylized High-Fidelity Odisha State Boundary */}
          <path
            d="M 450 60
               C 520 70, 600 90, 650 140
               C 700 180, 740 240, 780 270
               C 760 310, 740 340, 720 370
               C 700 400, 690 440, 670 470
               C 650 490, 630 520, 620 560
               C 600 590, 580 640, 540 680
               C 500 720, 440 760, 390 790
               C 330 810, 270 820, 220 800
               C 180 770, 150 710, 140 660
               C 130 600, 150 550, 170 500
               C 190 450, 210 410, 220 360
               C 230 310, 260 270, 290 230
               C 320 180, 360 130, 400 90
               Z"
            fill="url(#odishaLandGradient)"
            stroke="#10b981"
            strokeWidth="3.5"
            strokeLinejoin="round"
            strokeLinecap="round"
            filter="url(#landGlow)"
          />

          {/* Internal Region Contour Lines & Districts */}
          {/* Northern Similipal / Mayurbhanj Highland Arc */}
          <path
            d="M 520 120 C 580 140, 620 190, 640 250"
            fill="none"
            stroke="#059669"
            strokeWidth="1.5"
            strokeDasharray="4,4"
            opacity="0.6"
          />

          {/* Mahanadi River System (Flowing west to east into Delta) */}
          <path
            d="M 230 420
               Q 340 400, 440 440
               T 580 470
               Q 630 480, 670 470"
            fill="none"
            stroke="#38bdf8"
            strokeWidth="3"
            strokeLinecap="round"
            opacity="0.85"
          />
          <path
            d="M 580 470 Q 640 460, 710 440"
            fill="none"
            stroke="#38bdf8"
            strokeWidth="2"
            strokeLinecap="round"
            opacity="0.7"
          />

          {/* Chilika Lagoon Water Body Geometry */}
          <path
            d="M 550 560
               C 560 540, 590 545, 605 570
               C 615 595, 610 630, 585 645
               C 560 655, 545 625, 540 600
               C 538 580, 542 570, 550 560 Z"
            fill="url(#chilikaWaterGradient)"
            stroke="#38bdf8"
            strokeWidth="2"
            opacity="0.95"
          />

          {/* Chandaka Green Sanctuary Forest Belt Contour */}
          <path
            d="M 590 410
               C 610 395, 640 410, 645 435
               C 645 455, 620 465, 595 455
               C 580 445, 580 420, 590 410 Z"
            fill="#15803d"
            fillOpacity="0.45"
            stroke="#4ade80"
            strokeWidth="1.5"
            strokeDasharray="3,3"
          />

          {/* Geographic Text Annotations */}
          <text
            x="760"
            y="540"
            fill="#7dd3fc"
            fontSize="15"
            fontWeight="bold"
            letterSpacing="3"
            opacity="0.75"
            transform="rotate(52, 760, 540)"
          >
            BAY OF BENGAL
          </text>

          <text
            x="400"
            y="425"
            fill="#38bdf8"
            fontSize="11"
            fontWeight="600"
            letterSpacing="1.5"
            opacity="0.8"
          >
            Mahanadi River Basin
          </text>

          <text
            x="590"
            y="615"
            fill="#e0f2fe"
            fontSize="10"
            fontWeight="bold"
            opacity="0.9"
          >
            Chilika Lagoon
          </text>

          <text
            x="640"
            y="420"
            fill="#86efac"
            fontSize="9"
            fontWeight="semibold"
            opacity="0.85"
          >
            Chandaka Reserve
          </text>

          {/* State Boundary Center Watermark */}
          <text
            x="360"
            y="620"
            fill="#ffffff"
            fontSize="28"
            fontWeight="900"
            letterSpacing="8"
            opacity="0.08"
          >
            ODISHA
          </text>
        </svg>

        {/* Overlay Interactive Destination Nodes (The 3 Locations) */}
        {destinations.map((destination) => (
          <DestinationNode
            key={destination.id}
            destination={destination}
            isSelected={selectedDestinationId === destination.id}
            activeLayer={activeLayer}
            onClick={() => handleNodeClick(destination)}
          />
        ))}
      </div>

      {/* Bottom Map Floating Quick Jump Bar */}
      <div className="absolute bottom-4 left-4 right-4 z-30 flex flex-wrap items-center justify-between gap-2 pointer-events-none">
        <div className="pointer-events-auto flex items-center gap-1.5 bg-stone-900/90 backdrop-blur-md px-3 py-1.5 rounded-2xl border border-stone-700/80 shadow-lg text-xs text-stone-300">
          <Compass className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
          <span className="font-semibold text-white">Quick Jump:</span>
          {destinations.map((d) => (
            <button
              key={d.id}
              type="button"
              id={`quick-jump-${d.id}`}
              onClick={() => handleNodeClick(d)}
              className={`px-2.5 py-1 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                selectedDestinationId === d.id
                  ? 'bg-emerald-500 text-stone-950 shadow-sm'
                  : 'bg-stone-800 hover:bg-stone-700 text-stone-200'
              }`}
            >
              {d.name.split(' ')[0]}
            </button>
          ))}
        </div>

        <div className="pointer-events-auto hidden sm:flex items-center gap-2 bg-stone-900/90 backdrop-blur-md px-3 py-1.5 rounded-2xl border border-stone-700/80 shadow-lg text-[11px] text-stone-400">
          <Navigation2 className="w-3 h-3 text-emerald-400" />
          <span>Click any marker to inspect carrying capacity & community benefit</span>
        </div>
      </div>
    </div>
  );
};
