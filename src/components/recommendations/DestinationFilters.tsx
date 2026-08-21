import React from 'react';
import { TravelStyle } from '../../data/recommendationData';
import {
  Filter,
  Search,
  RotateCcw,
  Sparkles,
  Compass,
  ArrowUpDown,
  Check,
  Flame,
  Leaf,
  Users,
  ShieldCheck,
} from 'lucide-react';

export type SortOption =
  | 'smart'
  | 'lowest-pressure'
  | 'highest-community'
  | 'highest-conservation'
  | 'lowest-capacity';

interface DestinationFiltersProps {
  selectedStyle: TravelStyle | 'all';
  onSelectStyle: (style: TravelStyle | 'all') => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  sortBy: SortOption;
  onSortChange: (sort: SortOption) => void;
  onlyLowPressure: boolean;
  onToggleLowPressure: (val: boolean) => void;
  onReset: () => void;
  totalResults: number;
  totalDestinations: number;
}

export const filterOptions: { id: TravelStyle | 'all'; label: string; icon?: React.ElementType }[] = [
  { id: 'all', label: 'All Destinations' },
  { id: 'Low tourist crowd', label: '🟢 Low Tourist Crowd' },
  { id: 'Nature & biodiversity', label: '🌿 Nature & Biodiversity' },
  { id: 'Community-based tourism', label: '🤝 Community-Based' },
  { id: 'Cultural tourism', label: '🏛️ Cultural Tourism' },
  { id: 'Adventure', label: '🥾 Adventure & Trails' },
  { id: 'Budget-friendly', label: '🏷️ Budget-Friendly' },
  { id: 'Sustainable destinations', label: '🌱 Sustainable Eco-Zones' },
];

export const DestinationFilters: React.FC<DestinationFiltersProps> = ({
  selectedStyle,
  onSelectStyle,
  searchQuery,
  onSearchChange,
  sortBy,
  onSortChange,
  onlyLowPressure,
  onToggleLowPressure,
  onReset,
  totalResults,
  totalDestinations,
}) => {
  const isFiltered =
    selectedStyle !== 'all' ||
    searchQuery.trim() !== '' ||
    onlyLowPressure ||
    sortBy !== 'smart';

  return (
    <div className="bg-white rounded-3xl p-5 sm:p-6 border border-stone-200 shadow-sm space-y-4 text-left">
      {/* Top row: Search input + Low pressure toggle + Sort dropdown */}
      <div className="flex flex-col lg:flex-row gap-3 items-stretch lg:items-center justify-between">
        {/* Search Bar */}
        <div className="relative flex-1 min-w-[240px]">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
          <input
            type="text"
            id="recommendation-search-input"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search by destination name, district, or ecosystem..."
            className="w-full pl-10 pr-4 py-2.5 bg-stone-50 hover:bg-stone-100/80 focus:bg-white text-stone-900 placeholder:text-stone-400 text-sm rounded-2xl border border-stone-200 focus:outline-none focus:ring-2 focus:ring-nature-500 focus:border-transparent transition-all"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-stone-400 hover:text-stone-600 bg-stone-200/80 hover:bg-stone-300 w-5 h-5 rounded-full flex items-center justify-center font-bold"
              aria-label="Clear search query"
            >
              ×
            </button>
          )}
        </div>

        {/* Action Controls Group */}
        <div className="flex flex-wrap sm:flex-nowrap items-center gap-2">
          {/* Quick Low Pressure Filter Toggle */}
          <button
            type="button"
            id="toggle-low-pressure-btn"
            onClick={() => onToggleLowPressure(!onlyLowPressure)}
            className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-2xl text-xs font-semibold border transition-all ${
              onlyLowPressure
                ? 'bg-emerald-600 text-white border-emerald-600 shadow-xs'
                : 'bg-stone-50 text-stone-700 border-stone-200 hover:bg-stone-100'
            }`}
          >
            <span className={`w-2 h-2 rounded-full ${onlyLowPressure ? 'bg-white' : 'bg-emerald-500'}`} />
            <span>Only Low Crowd (&lt;50/100)</span>
            {onlyLowPressure && <Check className="w-3 h-3 ml-0.5 stroke-[3]" />}
          </button>

          {/* Sort Dropdown */}
          <div className="relative flex items-center gap-1.5 bg-stone-50 border border-stone-200 rounded-2xl px-3 py-2 text-xs">
            <ArrowUpDown className="w-3.5 h-3.5 text-stone-500 shrink-0" />
            <span className="text-stone-500 hidden sm:inline">Sort:</span>
            <select
              id="recommendation-sort-select"
              value={sortBy}
              onChange={(e) => onSortChange(e.target.value as SortOption)}
              className="bg-transparent text-stone-800 font-semibold focus:outline-none cursor-pointer pr-2"
            >
              <option value="smart">Smart Regenerative Rank</option>
              <option value="lowest-pressure">Lowest Tourist Pressure</option>
              <option value="highest-community">Highest Community Benefit</option>
              <option value="highest-conservation">Highest Conservation Score</option>
              <option value="lowest-capacity">Lowest Capacity Footfall</option>
            </select>
          </div>

          {/* Reset Filters button if any active */}
          {isFiltered && (
            <button
              type="button"
              id="reset-recommendation-filters-btn"
              onClick={onReset}
              className="inline-flex items-center gap-1 text-xs text-stone-500 hover:text-stone-800 bg-stone-100 hover:bg-stone-200 px-3 py-2 rounded-2xl transition-colors font-medium"
              title="Reset all filters"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Reset</span>
            </button>
          )}
        </div>
      </div>

      {/* Filter Category Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 pt-1 scrollbar-thin">
        <span className="text-xs font-semibold text-stone-500 flex items-center gap-1 shrink-0 mr-1">
          <Filter className="w-3.5 h-3.5" />
          Filter:
        </span>

        {filterOptions.map((opt) => {
          const isSelected = selectedStyle === opt.id;
          return (
            <button
              key={opt.id}
              type="button"
              id={`filter-pill-${opt.id.toLowerCase().replace(/\s+/g, '-')}`}
              onClick={() => onSelectStyle(opt.id)}
              className={`whitespace-nowrap px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all shrink-0 ${
                isSelected
                  ? 'bg-nature-700 text-white shadow-xs scale-[1.02]'
                  : 'bg-stone-100/80 hover:bg-stone-200 text-stone-700 border border-stone-200/60'
              }`}
            >
              {opt.label}
            </button>
          );
        })}
      </div>

      {/* Results status banner */}
      <div className="flex justify-between items-center text-xs text-stone-500 pt-1 border-t border-stone-100">
        <div>
          Showing <strong className="text-stone-900">{totalResults}</strong> of{' '}
          <strong className="text-stone-900">{totalDestinations}</strong> verified regenerative zones
        </div>

        <div className="flex items-center gap-1.5 text-[11px] text-stone-500">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          <span>Telemetry feeds updated for August 2026</span>
        </div>
      </div>
    </div>
  );
};
