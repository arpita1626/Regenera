import React from 'react';
import { ExploreOdishaSection } from '../components/map/ExploreOdishaSection';
import { ShieldCheck, Info, Sparkles, Compass } from 'lucide-react';
import { Link } from 'react-router-dom';

export const ExploreOdishaMapPage: React.FC = () => {
  return (
    <div className="min-h-[85vh] bg-stone-50/50">
      {/* Header Breadcrumb Banner */}
      <div className="bg-nature-950 text-white py-8 border-b border-emerald-900/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left space-y-2">
          <div className="flex items-center gap-2 text-xs font-semibold text-emerald-400">
            <Link to="/" className="hover:underline text-stone-300">
              Home
            </Link>
            <span>/</span>
            <span>Tourism Intelligence Map</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
            Odisha Carrying Capacity & Impact Map
          </h1>
          <p className="text-xs sm:text-sm text-stone-300 max-w-3xl">
            Real-time geospatial intelligence tracking visitor threshold saturation, sustainability indexes, and local community revenue retention across Odisha.
          </p>
        </div>
      </div>

      {/* Main Map Component */}
      <ExploreOdishaSection />
    </div>
  );
};
