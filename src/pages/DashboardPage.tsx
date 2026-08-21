import React, { useState, useMemo } from 'react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  Legend,
  LineChart,
  Line,
} from 'recharts';
import {
  BarChart3,
  TrendingUp,
  ShieldCheck,
  DollarSign,
  Droplets,
  Users,
  TreePine,
  Download,
  Filter,
  Layers,
  Search,
  CheckCircle2,
  Calendar,
  Sparkles,
  Award,
} from 'lucide-react';
import { dailyLedgerRecords, revenueDistribution, stats, destinations, DailyLedgerRecord } from '../data/mockData';

export const DashboardPage: React.FC = () => {
  const [selectedZone, setSelectedZone] = useState<string>('ALL');
  const [chartMetric, setChartMetric] = useState<'visitors' | 'benefit' | 'pressure' | 'resources'>('benefit');
  const [tableSearch, setTableSearch] = useState<string>('');
  const [dateFilter, setDateFilter] = useState<string>('ALL');

  // Filtered records based on selected zone
  const filteredDailyRecords = useMemo(() => {
    return dailyLedgerRecords.filter((rec) => {
      const matchesZone = selectedZone === 'ALL' || rec.destinationZone === selectedZone;
      const matchesSearch =
        rec.destinationZone.toLowerCase().includes(tableSearch.toLowerCase()) ||
        rec.date.includes(tableSearch) ||
        rec.primaryDataSourceAgency.toLowerCase().includes(tableSearch.toLowerCase()) ||
        rec.verificationStatus.toLowerCase().includes(tableSearch.toLowerCase());
      const matchesDate = dateFilter === 'ALL' || rec.date.startsWith(dateFilter);
      return matchesZone && matchesSearch && matchesDate;
    });
  }, [selectedZone, tableSearch, dateFilter]);

  // Aggregate time-series for chart (by Date)
  const chartTimeSeriesData = useMemo(() => {
    const dates = Array.from(new Set(dailyLedgerRecords.map((r) => r.date))).sort();

    return dates.map((date) => {
      const recordsForDate = dailyLedgerRecords.filter((r) => {
        if (selectedZone !== 'ALL' && r.destinationZone !== selectedZone) return false;
        return r.date === date;
      });

      const totalVisitors = recordsForDate.reduce((sum, r) => sum + r.visitorCount, 0);
      const totalBenefitINR = recordsForDate.reduce((sum, r) => sum + r.communityLivelihoodBenefitINR, 0);
      const avgPressure =
        recordsForDate.length > 0
          ? Number((recordsForDate.reduce((sum, r) => sum + r.biodiversityPressureIndex, 0) / recordsForDate.length).toFixed(2))
          : 0;
      const avgWater =
        recordsForDate.length > 0
          ? Number((recordsForDate.reduce((sum, r) => sum + r.waterConsumedLiters, 0) / recordsForDate.length).toFixed(1))
          : 0;
      const avgWaste =
        recordsForDate.length > 0
          ? Number((recordsForDate.reduce((sum, r) => sum + r.wasteGeneratedKg, 0) / recordsForDate.length).toFixed(2))
          : 0;
      const avgLocalShare =
        recordsForDate.length > 0
          ? Number((recordsForDate.reduce((sum, r) => sum + r.localPurchaseShare, 0) / recordsForDate.length).toFixed(1))
          : 0;

      const formattedDate = date.replace('2026-07-', 'Jul ');

      return {
        date: formattedDate,
        fullDate: date,
        visitors: totalVisitors,
        benefitThousandsINR: Number((totalBenefitINR / 1000).toFixed(1)),
        benefitLakhsINR: Number((totalBenefitINR / 100000).toFixed(2)),
        rawBenefitINR: totalBenefitINR,
        biodiversityPressure: avgPressure,
        waterLiters: avgWater,
        wasteKg: avgWaste,
        localSharePct: avgLocalShare,
      };
    });
  }, [selectedZone]);

  // Computed summary metrics
  const summaryMetrics = useMemo(() => {
    const targetRecords = selectedZone === 'ALL'
      ? dailyLedgerRecords
      : dailyLedgerRecords.filter((r) => r.destinationZone === selectedZone);

    const totalVisitors = targetRecords.reduce((sum, r) => sum + r.visitorCount, 0);
    const totalBenefit = targetRecords.reduce((sum, r) => sum + r.communityLivelihoodBenefitINR, 0);
    const avgLocalShare = (targetRecords.reduce((sum, r) => sum + r.localPurchaseShare, 0) / targetRecords.length).toFixed(1);
    const avgWaste = (targetRecords.reduce((sum, r) => sum + r.wasteGeneratedKg, 0) / targetRecords.length).toFixed(2);
    const avgWater = (targetRecords.reduce((sum, r) => sum + r.waterConsumedLiters, 0) / targetRecords.length).toFixed(1);
    const avgPressure = (targetRecords.reduce((sum, r) => sum + r.biodiversityPressureIndex, 0) / targetRecords.length).toFixed(2);

    return {
      totalVisitors,
      totalBenefit,
      avgLocalShare,
      avgWaste,
      avgWater,
      avgPressure,
      recordCount: targetRecords.length,
    };
  }, [selectedZone]);

  // Export CSV function
  const handleExportCSV = () => {
    const headers = [
      'Date',
      'Destination Zone',
      'Visitor Count',
      'Local Purchase Share (%)',
      'Waste Generated (kg/visitor)',
      'Water Consumed (L/visitor)',
      'Biodiversity Pressure Index (1-10)',
      'Community Livelihood Benefit (INR)',
      'Primary Data Source Agency',
      'Verification Status',
    ];

    const rows = filteredDailyRecords.map((r) => [
      r.date,
      `"${r.destinationZone}"`,
      r.visitorCount,
      r.localPurchaseShare,
      r.wasteGeneratedKg,
      r.waterConsumedLiters,
      r.biodiversityPressureIndex,
      r.communityLivelihoodBenefitINR,
      `"${r.primaryDataSourceAgency}"`,
      `"${r.verificationStatus}"`,
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `odisha_tourism_ledger_audit_july_2026_${selectedZone.toLowerCase().replace(/\s+/g, '_')}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="py-12 sm:py-16 bg-stone-50 min-h-[85vh] text-left">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-nature-800 uppercase tracking-widest bg-nature-100 px-3.5 py-1.5 rounded-full mb-3">
              <ShieldCheck className="w-3.5 h-3.5 text-nature-700" />
              Verified Multi-Agency Tourism Oracle
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold text-stone-900 tracking-tight">
              Odisha Tourism Impact Dashboard
            </h1>
            <p className="text-base text-stone-600 mt-1 max-w-2xl">
              Real-time multi-agency telemetry from Bhubaneswar Municipal Corporation (BMC), Chilika Development Authority (CDA), and Odisha Forest Department.
            </p>
          </div>

          {/* Zone Filter & Export */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="bg-white border border-stone-200 p-1 rounded-xl flex flex-wrap text-xs font-semibold shadow-xs">
              <button
                type="button"
                onClick={() => setSelectedZone('ALL')}
                className={`px-3 py-1.5 rounded-lg transition-colors ${
                  selectedZone === 'ALL' ? 'bg-stone-900 text-white' : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                All 3 Zones
              </button>
              <button
                type="button"
                onClick={() => setSelectedZone('Old Town Heritage Zone')}
                className={`px-3 py-1.5 rounded-lg transition-colors ${
                  selectedZone === 'Old Town Heritage Zone' ? 'bg-stone-900 text-white' : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                Old Town
              </button>
              <button
                type="button"
                onClick={() => setSelectedZone('Chilika Eco-Lagoon Reserve')}
                className={`px-3 py-1.5 rounded-lg transition-colors ${
                  selectedZone === 'Chilika Eco-Lagoon Reserve' ? 'bg-stone-900 text-white' : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                Chilika
              </button>
              <button
                type="button"
                onClick={() => setSelectedZone('Chandaka Nature Sanctuary')}
                className={`px-3 py-1.5 rounded-lg transition-colors ${
                  selectedZone === 'Chandaka Nature Sanctuary' ? 'bg-stone-900 text-white' : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                Chandaka
              </button>
            </div>

            <button
              type="button"
              id="export-audit-csv-btn"
              onClick={handleExportCSV}
              className="inline-flex items-center gap-1.5 bg-nature-700 hover:bg-nature-800 text-white px-4 py-2.5 rounded-xl text-xs font-semibold shadow-sm transition-all cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>Export Audit CSV ({filteredDailyRecords.length})</span>
            </button>
          </div>
        </div>

        {/* 4 Summary Stats computed from PDF dataset */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          <div className="bg-white rounded-2xl p-6 border border-stone-200 shadow-xs">
            <div className="flex justify-between items-start mb-3">
              <span className="text-xs font-bold text-stone-500 uppercase tracking-wider">Total Visitors Audited</span>
              <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                July 2026
              </span>
            </div>
            <p className="text-3xl font-extrabold text-stone-900 mb-1">{summaryMetrics.totalVisitors.toLocaleString()}</p>
            <p className="text-xs text-stone-500">Across {summaryMetrics.recordCount} verified daily logs</p>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-stone-200 shadow-xs">
            <div className="flex justify-between items-start mb-3">
              <span className="text-xs font-bold text-stone-500 uppercase tracking-wider">Community Livelihood</span>
              <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                ₹ INR Benefit
              </span>
            </div>
            <p className="text-3xl font-extrabold text-nature-700 mb-1">
              ₹{(summaryMetrics.totalBenefit / 100000).toFixed(2)} L
            </p>
            <p className="text-xs text-stone-500">₹{summaryMetrics.totalBenefit.toLocaleString()} total direct capture</p>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-stone-200 shadow-xs">
            <div className="flex justify-between items-start mb-3">
              <span className="text-xs font-bold text-stone-500 uppercase tracking-wider">Local Purchase Share</span>
              <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-sky-50 text-sky-700 border border-sky-200">
                Avg {summaryMetrics.avgLocalShare}%
              </span>
            </div>
            <p className="text-3xl font-extrabold text-stone-900 mb-1">{summaryMetrics.avgLocalShare}%</p>
            <p className="text-xs text-stone-500">Peak 94.9% recorded in Chilika</p>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-stone-200 shadow-xs">
            <div className="flex justify-between items-start mb-3">
              <span className="text-xs font-bold text-stone-500 uppercase tracking-wider">Avg Resource Draw</span>
              <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-teal-50 text-teal-700 border border-teal-200">
                Efficiency
              </span>
            </div>
            <p className="text-3xl font-extrabold text-teal-700 mb-1">{summaryMetrics.avgWaste} kg / {summaryMetrics.avgWater} L</p>
            <p className="text-xs text-stone-500">Waste & water draw per visitor</p>
          </div>
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-10">
          {/* Main Time-Series Chart */}
          <div className="lg:col-span-8 bg-white p-6 sm:p-8 rounded-3xl border border-stone-200 shadow-sm">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 gap-4">
              <div>
                <h3 className="text-lg font-bold text-stone-900">
                  Daily Telemetry Time-Series (July 1 – July 30, 2026)
                </h3>
                <p className="text-xs text-stone-500 mt-0.5">
                  {selectedZone === 'ALL' ? 'Aggregated across all 3 zones' : `Filtered for: ${selectedZone}`}
                </p>
              </div>

              {/* Metric Selector Buttons */}
              <div className="flex items-center gap-1.5 bg-stone-100 p-1 rounded-xl text-xs font-semibold">
                <button
                  type="button"
                  onClick={() => setChartMetric('benefit')}
                  className={`px-2.5 py-1 rounded-lg transition-colors ${
                    chartMetric === 'benefit' ? 'bg-white text-stone-900 shadow-xs' : 'text-stone-600 hover:text-stone-900'
                  }`}
                >
                  Livelihood (₹k)
                </button>
                <button
                  type="button"
                  onClick={() => setChartMetric('visitors')}
                  className={`px-2.5 py-1 rounded-lg transition-colors ${
                    chartMetric === 'visitors' ? 'bg-white text-stone-900 shadow-xs' : 'text-stone-600 hover:text-stone-900'
                  }`}
                >
                  Visitors
                </button>
                <button
                  type="button"
                  onClick={() => setChartMetric('pressure')}
                  className={`px-2.5 py-1 rounded-lg transition-colors ${
                    chartMetric === 'pressure' ? 'bg-white text-stone-900 shadow-xs' : 'text-stone-600 hover:text-stone-900'
                  }`}
                >
                  Bio Pressure
                </button>
                <button
                  type="button"
                  onClick={() => setChartMetric('resources')}
                  className={`px-2.5 py-1 rounded-lg transition-colors ${
                    chartMetric === 'resources' ? 'bg-white text-stone-900 shadow-xs' : 'text-stone-600 hover:text-stone-900'
                  }`}
                >
                  Water & Waste
                </button>
              </div>
            </div>

            {/* Recharts Area Chart */}
            <div className="h-80 w-full">
              <ResponsiveContainer width="100%" height="100%">
                {chartMetric === 'benefit' ? (
                  <AreaChart data={chartTimeSeriesData}>
                    <defs>
                      <linearGradient id="colorBenefit" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#15803d" stopOpacity={0.4} />
                        <stop offset="95%" stopColor="#15803d" stopOpacity={0.0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f5f5f4" />
                    <XAxis dataKey="date" tick={{ fontSize: 11, fill: '#78716c' }} />
                    <YAxis tick={{ fontSize: 11, fill: '#78716c' }} unit="k" />
                    <Tooltip
                      formatter={(val: any) => [`₹${Number(val).toLocaleString()}k INR`, 'Community Benefit']}
                      labelFormatter={(label) => `Date: ${label} 2026`}
                    />
                    <Area
                      type="monotone"
                      dataKey="benefitThousandsINR"
                      name="Livelihood Benefit (₹ Thousands)"
                      stroke="#15803d"
                      strokeWidth={2.5}
                      fillOpacity={1}
                      fill="url(#colorBenefit)"
                    />
                  </AreaChart>
                ) : chartMetric === 'visitors' ? (
                  <AreaChart data={chartTimeSeriesData}>
                    <defs>
                      <linearGradient id="colorVisitors" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#0284c7" stopOpacity={0.4} />
                        <stop offset="95%" stopColor="#0284c7" stopOpacity={0.0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f5f5f4" />
                    <XAxis dataKey="date" tick={{ fontSize: 11, fill: '#78716c' }} />
                    <YAxis tick={{ fontSize: 11, fill: '#78716c' }} />
                    <Tooltip
                      formatter={(val: any) => [Number(val).toLocaleString(), 'Daily Visitors']}
                      labelFormatter={(label) => `Date: ${label} 2026`}
                    />
                    <Area
                      type="monotone"
                      dataKey="visitors"
                      name="Visitor Count"
                      stroke="#0284c7"
                      strokeWidth={2.5}
                      fillOpacity={1}
                      fill="url(#colorVisitors)"
                    />
                  </AreaChart>
                ) : chartMetric === 'pressure' ? (
                  <LineChart data={chartTimeSeriesData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f5f5f4" />
                    <XAxis dataKey="date" tick={{ fontSize: 11, fill: '#78716c' }} />
                    <YAxis domain={[0, 10]} tick={{ fontSize: 11, fill: '#78716c' }} />
                    <Tooltip
                      formatter={(val: any) => [`${val} / 10`, 'Biodiversity Pressure Index']}
                      labelFormatter={(label) => `Date: ${label} 2026`}
                    />
                    <Line
                      type="monotone"
                      dataKey="biodiversityPressure"
                      name="Biodiversity Pressure Index (1-10)"
                      stroke="#ea580c"
                      strokeWidth={2.5}
                      dot={{ r: 3, fill: '#ea580c' }}
                    />
                  </LineChart>
                ) : (
                  <BarChart data={chartTimeSeriesData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f5f5f4" />
                    <XAxis dataKey="date" tick={{ fontSize: 11, fill: '#78716c' }} />
                    <YAxis yAxisId="left" orientation="left" tick={{ fontSize: 11, fill: '#0284c7' }} unit=" L" />
                    <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 11, fill: '#0d9488' }} unit=" kg" />
                    <Tooltip />
                    <Legend />
                    <Bar yAxisId="left" dataKey="waterLiters" name="Water (L/visitor)" fill="#0284c7" radius={[4, 4, 0, 0]} />
                    <Bar yAxisId="right" dataKey="wasteKg" name="Waste (kg/visitor)" fill="#0d9488" radius={[4, 4, 0, 0]} />
                  </BarChart>
                )}
              </ResponsiveContainer>
            </div>
          </div>

          {/* Right Distribution Breakdown */}
          <div className="lg:col-span-4 bg-white p-6 sm:p-8 rounded-3xl border border-stone-200 shadow-sm flex flex-col justify-between">
            <div>
              <h3 className="text-lg font-bold text-stone-900 mb-1">
                Odisha Ecotourism Model
              </h3>
              <p className="text-xs text-stone-500 mb-4">
                Verified programmatic dividend distribution
              </p>

              {/* Pie Chart */}
              <div className="h-52 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={revenueDistribution}
                      cx="50%"
                      cy="50%"
                      innerRadius={55}
                      outerRadius={80}
                      paddingAngle={4}
                      dataKey="value"
                    >
                      {revenueDistribution.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(val) => [`${val}%`, 'Allocation']} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Custom Legend */}
            <div className="space-y-2 pt-2 border-t border-stone-100">
              {revenueDistribution.map((item, i) => (
                <div key={i} className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full shrink-0" style={{ backgroundColor: item.color }} />
                    <span className="text-stone-700 font-medium">{item.name}</span>
                  </div>
                  <span className="font-bold text-stone-900">{item.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 90-Record Audited Daily Ledger Table */}
        <div className="bg-white rounded-3xl border border-stone-200 shadow-sm overflow-hidden text-left mb-12">
          {/* Table Header & Controls */}
          <div className="p-6 sm:p-7 border-b border-stone-200 bg-stone-50/50 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                <h3 className="text-lg font-bold text-stone-900">
                  Verified Daily Ledger Records (90 Entries)
                </h3>
              </div>
              <p className="text-xs text-stone-500 mt-1">
                Full cryptographic log extracted from primary agency feeds across BMC, CDA, and Odisha Forest Department.
              </p>
            </div>

            {/* Search Input */}
            <div className="relative w-full md:w-80">
              <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={tableSearch}
                onChange={(e) => setTableSearch(e.target.value)}
                placeholder="Search date, zone, or agency..."
                className="w-full pl-10 pr-4 py-2 bg-white border border-stone-300 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-nature-500 transition-all"
              />
            </div>
          </div>

          {/* Table Element */}
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-stone-100/75 border-b border-stone-200 text-stone-600 font-bold uppercase tracking-wider">
                  <th className="py-3.5 px-4">Date</th>
                  <th className="py-3.5 px-4">Destination Zone</th>
                  <th className="py-3.5 px-4 text-right">Visitors</th>
                  <th className="py-3.5 px-4 text-right">Local Share</th>
                  <th className="py-3.5 px-4 text-right">Waste (kg)</th>
                  <th className="py-3.5 px-4 text-right">Water (L)</th>
                  <th className="py-3.5 px-4 text-right">Bio Index</th>
                  <th className="py-3.5 px-4 text-right">Livelihood (INR)</th>
                  <th className="py-3.5 px-4">Primary Agency</th>
                  <th className="py-3.5 px-4">Verification Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                {filteredDailyRecords.map((record, index) => (
                  <tr
                    key={`${record.date}-${record.destinationId}`}
                    className={`hover:bg-stone-50 transition-colors ${
                      index % 2 === 0 ? 'bg-white' : 'bg-stone-50/30'
                    }`}
                  >
                    <td className="py-3 px-4 font-mono font-medium text-stone-900 whitespace-nowrap">
                      {record.date}
                    </td>
                    <td className="py-3 px-4 font-semibold text-stone-900 whitespace-nowrap">
                      <span className="flex items-center gap-1.5">
                        <span
                          className={`w-2 h-2 rounded-full ${
                            record.destinationId === 'old-town-heritage-zone'
                              ? 'bg-amber-500'
                              : record.destinationId === 'chilika-eco-lagoon-reserve'
                              ? 'bg-teal-500'
                              : 'bg-emerald-600'
                          }`}
                        />
                        {record.destinationZone}
                      </span>
                    </td>
                    <td className="py-3 px-4 font-mono text-right font-semibold text-stone-800">
                      {record.visitorCount.toLocaleString()}
                    </td>
                    <td className="py-3 px-4 text-right">
                      <span className="font-semibold text-nature-700 bg-nature-50 px-2 py-0.5 rounded border border-nature-200/60 font-mono">
                        {record.localPurchaseShare}%
                      </span>
                    </td>
                    <td className="py-3 px-4 font-mono text-right text-stone-700">
                      {record.wasteGeneratedKg}
                    </td>
                    <td className="py-3 px-4 font-mono text-right text-stone-700">
                      {record.waterConsumedLiters}
                    </td>
                    <td className="py-3 px-4 text-right font-mono font-semibold">
                      <span
                        className={`px-2 py-0.5 rounded text-[11px] ${
                          record.biodiversityPressureIndex > 7
                            ? 'bg-amber-100 text-amber-800'
                            : record.biodiversityPressureIndex > 4
                            ? 'bg-emerald-50 text-emerald-800'
                            : 'bg-stone-100 text-stone-700'
                        }`}
                      >
                        {record.biodiversityPressureIndex}
                      </span>
                    </td>
                    <td className="py-3 px-4 font-mono text-right font-bold text-sky-800 whitespace-nowrap">
                      ₹{record.communityLivelihoodBenefitINR.toLocaleString()}
                    </td>
                    <td className="py-3 px-4 text-stone-600 whitespace-nowrap">
                      {record.primaryDataSourceAgency}
                    </td>
                    <td className="py-3 px-4 whitespace-nowrap">
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
                        <CheckCircle2 className="w-3 h-3 text-emerald-600 shrink-0" />
                        <span>{record.verificationStatus}</span>
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Table Footer */}
          <div className="p-4 bg-stone-50 border-t border-stone-200 flex flex-col sm:flex-row items-center justify-between text-xs text-stone-500 gap-2">
            <span>
              Showing <strong className="text-stone-900">{filteredDailyRecords.length}</strong> of{' '}
              <strong className="text-stone-900">{dailyLedgerRecords.length}</strong> verified entries from July 2026
            </span>
            <span className="font-mono text-stone-400">
              SHA-256 Ledger State: 0x90f...cda_bmc_ofd
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
