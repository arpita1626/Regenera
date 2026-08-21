import React from 'react';
import { Users, Gauge, TrendingUp, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { PressureStatus } from '../../data/mapData';

interface CarryingCapacityGaugeProps {
  currentVisitors: number;
  maxSustainableCapacity: number;
  capacityUsedPercent: number;
  pressureStatus: PressureStatus;
  peakWindow?: string;
  recommendedArrival?: string;
  compact?: boolean;
}

export const CarryingCapacityGauge: React.FC<CarryingCapacityGaugeProps> = ({
  currentVisitors,
  maxSustainableCapacity,
  capacityUsedPercent,
  pressureStatus,
  peakWindow,
  recommendedArrival,
  compact = false,
}) => {
  // Determine color theme based on pressure status
  const getStatusColor = () => {
    switch (pressureStatus) {
      case 'Low':
        return {
          text: 'text-emerald-700',
          bg: 'bg-emerald-50',
          border: 'border-emerald-200',
          stroke: '#10b981', // emerald-500
          track: '#d1fae5', // emerald-100
          badge: 'bg-emerald-100 text-emerald-800 border-emerald-300',
          dot: 'bg-emerald-500',
          label: 'Low Pressure',
        };
      case 'Moderate':
        return {
          text: 'text-amber-700',
          bg: 'bg-amber-50',
          border: 'border-amber-200',
          stroke: '#f59e0b', // amber-500
          track: '#fef3c7', // amber-100
          badge: 'bg-amber-100 text-amber-800 border-amber-300',
          dot: 'bg-amber-500',
          label: 'Moderate Pressure',
        };
      case 'High':
        return {
          text: 'text-rose-700',
          bg: 'bg-rose-50',
          border: 'border-rose-200',
          stroke: '#ef4444', // rose-500
          track: '#ffe4e6', // rose-100
          badge: 'bg-rose-100 text-rose-800 border-rose-300',
          dot: 'bg-rose-500',
          label: 'High Pressure',
        };
      default:
        return {
          text: 'text-emerald-700',
          bg: 'bg-emerald-50',
          border: 'border-emerald-200',
          stroke: '#10b981',
          track: '#d1fae5',
          badge: 'bg-emerald-100 text-emerald-800 border-emerald-300',
          dot: 'bg-emerald-500',
          label: 'Low Pressure',
        };
    }
  };

  const colors = getStatusColor();

  // SVG Circular Gauge calculation
  const radius = compact ? 36 : 48;
  const strokeWidth = compact ? 7 : 9;
  const normalizedRadius = radius - strokeWidth * 0.5;
  const circumference = normalizedRadius * 2 * Math.PI;
  // Semi-circle or full circle (we use 270 degree open gauge or full circle)
  const strokeDashoffset = circumference - (Math.min(100, Math.max(0, capacityUsedPercent)) / 100) * circumference;

  const remainingSlots = Math.max(0, maxSustainableCapacity - currentVisitors);

  if (compact) {
    return (
      <div className="flex items-center gap-3">
        <div className="relative flex items-center justify-center shrink-0">
          <svg height={radius * 2} width={radius * 2} className="transform -rotate-90">
            <circle
              stroke={colors.track}
              fill="transparent"
              strokeWidth={strokeWidth}
              r={normalizedRadius}
              cx={radius}
              cy={radius}
            />
            <circle
              stroke={colors.stroke}
              fill="transparent"
              strokeWidth={strokeWidth}
              strokeDasharray={`${circumference} ${circumference}`}
              style={{ strokeDashoffset }}
              strokeLinecap="round"
              r={normalizedRadius}
              cx={radius}
              cy={radius}
              className="transition-all duration-700 ease-out"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
            <span className="text-xs font-black text-stone-900 leading-none">
              {capacityUsedPercent}%
            </span>
          </div>
        </div>

        <div className="text-left space-y-0.5">
          <div className="flex items-center gap-1.5">
            <span className={`w-2 h-2 rounded-full ${colors.dot} animate-pulse`} />
            <span className={`text-xs font-bold ${colors.text}`}>{colors.label}</span>
          </div>
          <p className="text-[11px] text-stone-600">
            <strong>{currentVisitors.toLocaleString()}</strong> / {maxSustainableCapacity.toLocaleString()} visitors
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl p-5 border border-stone-200/90 shadow-sm space-y-4 text-left">
      <div className="flex items-center justify-between gap-2 border-b border-stone-100 pb-3">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-xl bg-nature-100/70 text-nature-800">
            <Gauge className="w-4 h-4 text-nature-800" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-stone-900 tracking-tight">Carrying Capacity</h4>
            <p className="text-[11px] text-stone-500">Real-time visitor threshold utilization</p>
          </div>
        </div>

        <span
          className={`inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1 rounded-full border shadow-2xs ${colors.badge}`}
        >
          <span className={`w-2 h-2 rounded-full ${colors.dot} animate-pulse`} />
          <span>{colors.label}</span>
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
        {/* Circular Progress Gauge */}
        <div className="sm:col-span-5 flex flex-col items-center justify-center p-3 bg-stone-50/70 rounded-xl border border-stone-100">
          <div className="relative flex items-center justify-center">
            <svg height={radius * 2} width={radius * 2} className="transform -rotate-90">
              <circle
                stroke={colors.track}
                fill="transparent"
                strokeWidth={strokeWidth}
                r={normalizedRadius}
                cx={radius}
                cy={radius}
              />
              <circle
                stroke={colors.stroke}
                fill="transparent"
                strokeWidth={strokeWidth}
                strokeDasharray={`${circumference} ${circumference}`}
                style={{ strokeDashoffset }}
                strokeLinecap="round"
                r={normalizedRadius}
                cx={radius}
                cy={radius}
                className="transition-all duration-1000 ease-out"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
              <span className="text-xl font-black text-stone-900 tracking-tight leading-none">
                {capacityUsedPercent}%
              </span>
              <span className="text-[10px] font-semibold text-stone-400 uppercase tracking-wider mt-1">
                Capacity Used
              </span>
            </div>
          </div>
          <span className="text-[11px] font-medium text-stone-500 mt-2 text-center">
            {remainingSlots.toLocaleString()} buffer slots left
          </span>
        </div>

        {/* Numeric Telemetry Breakdown */}
        <div className="sm:col-span-7 space-y-2.5">
          <div className="bg-stone-50/80 rounded-xl p-2.5 border border-stone-100 flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs text-stone-600">
              <Users className="w-3.5 h-3.5 text-stone-400" />
              <span>Current Visitors:</span>
            </div>
            <span className="text-sm font-bold text-stone-900">
              {currentVisitors.toLocaleString()}
            </span>
          </div>

          <div className="bg-stone-50/80 rounded-xl p-2.5 border border-stone-100 flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs text-stone-600">
              <TrendingUp className="w-3.5 h-3.5 text-stone-400" />
              <span>Sustainable Capacity:</span>
            </div>
            <span className="text-sm font-bold text-stone-900">
              {maxSustainableCapacity.toLocaleString()}
            </span>
          </div>

          <div className="bg-stone-50/80 rounded-xl p-2.5 border border-stone-100 flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs text-stone-600">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
              <span>Safe Buffer Status:</span>
            </div>
            <span className={`text-xs font-bold ${colors.text}`}>
              {100 - capacityUsedPercent}% Safe Margin
            </span>
          </div>
        </div>
      </div>

      {(peakWindow || recommendedArrival) && (
        <div className="pt-2 border-t border-stone-100 grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px]">
          {peakWindow && (
            <div className="bg-amber-50/60 text-amber-900 rounded-lg p-2 border border-amber-200/50">
              <span className="font-bold block text-amber-950">Peak Period:</span>
              <span className="text-amber-800/90">{peakWindow}</span>
            </div>
          )}
          {recommendedArrival && (
            <div className="bg-emerald-50/60 text-emerald-900 rounded-lg p-2 border border-emerald-200/50">
              <span className="font-bold block text-emerald-950">Best Time to Arrive:</span>
              <span className="text-emerald-800/90">{recommendedArrival}</span>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
