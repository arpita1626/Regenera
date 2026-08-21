import React, { useState } from 'react';
import { ArrowRight, BarChart3, ShieldCheck, Sparkles, Compass, MapPin, CheckCircle2, Award } from 'lucide-react';
import { Link } from 'react-router-dom';
import oldTownImg from '../assets/images/old_town_heritage_1787303539002.jpg';
import chilikaImg from '../assets/images/chilika_eco_lagoon_1787303554806.jpg';
import chandakaImg from '../assets/images/chandaka_sanctuary_1787303568390.jpg';

interface HeroProps {
  onExploreClick?: () => void;
}

const heroPlaces = [
  {
    name: 'Chilika Eco-Lagoon',
    subtitle: 'Ramsar Wetland & Irrawaddy Dolphins',
    score: '96/100',
    image: chilikaImg,
    benefit: '₹68.2L to Fisherfolk',
    visitors: '21,399',
    badge: 'CDA Verified',
  },
  {
    name: 'Old Town Heritage',
    subtitle: 'Ekamra Kshetra & Lingaraj Temple',
    score: '92/100',
    image: oldTownImg,
    benefit: '₹61.5L to Artisan Guilds',
    visitors: '55,683',
    badge: 'BMC Smart City',
  },
  {
    name: 'Chandaka Sanctuary',
    subtitle: 'Elephant Reserve & Deras Watershed',
    score: '94/100',
    image: chandakaImg,
    benefit: '₹19.7L to Forest Guides',
    visitors: '8,589',
    badge: 'Forest Dept Verified',
  },
];

export const Hero: React.FC<HeroProps> = ({ onExploreClick }) => {
  const [activePlaceIndex, setActivePlaceIndex] = useState<number>(0);
  const activePlace = heroPlaces[activePlaceIndex];

  return (
    <section className="relative overflow-hidden pt-8 pb-20 lg:pt-14 lg:pb-28 bg-gradient-to-b from-nature-50/60 via-stone-50/40 to-white">
      {/* Decorative background grid and soft glows */}
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute -top-40 right-1/4 w-96 h-96 bg-nature-200/40 rounded-full blur-3xl" />
        <div className="absolute top-1/2 -left-20 w-80 h-80 bg-teal-100/40 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Core Narrative & Actions */}
          <div className="lg:col-span-7 space-y-7 text-left">
            {/* Top Pill Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-nature-100/90 border border-nature-300/80 text-nature-900 text-xs font-semibold shadow-xs">
              <span className="w-2 h-2 rounded-full bg-nature-600 animate-ping" />
              <ShieldCheck className="w-4 h-4 text-nature-700" />
              <span>Odisha Ecotourism & Heritage Telemetry Ledger</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-stone-900 tracking-tight leading-[1.12]">
              Tourism that enriches Odisha.{' '}
              <span className="text-nature-700 underline decoration-nature-300 decoration-wavy decoration-2">
                Proven on the ledger.
              </span>
            </h1>

            {/* Sub-headline narrative */}
            <p className="text-lg sm:text-xl text-stone-600 max-w-2xl leading-relaxed">
              Empowering conscious travelers to book vetted low-impact journeys across Old Town Bhubaneswar, Chilika Lake, and Chandaka Sanctuary while auditing real-time municipal and forestry revenue streams.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
              <Link
                to="/explore"
                id="hero-primary-cta"
                onClick={onExploreClick}
                className="inline-flex items-center justify-center gap-2.5 bg-nature-700 hover:bg-nature-800 text-white text-base font-semibold px-7 py-4 rounded-2xl shadow-md shadow-nature-700/20 hover:shadow-lg transition-all active:scale-[0.98]"
              >
                <Compass className="w-5 h-5" />
                <span>Explore Odisha Destinations</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <Link
                to="/dashboard"
                id="hero-secondary-cta"
                className="inline-flex items-center justify-center gap-2 bg-white hover:bg-stone-100 text-stone-800 border border-stone-300 text-base font-semibold px-7 py-4 rounded-2xl shadow-xs transition-all active:scale-[0.98]"
              >
                <BarChart3 className="w-5 h-5 text-nature-700" />
                <span>View 90-Day Audit Logs</span>
              </Link>
            </div>

            {/* Trust Checklist */}
            <div className="pt-4 border-t border-stone-200/80 flex flex-wrap items-center gap-y-2 gap-x-6 text-xs sm:text-sm text-stone-600 font-medium">
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-nature-600" />
                <span>80.7% Local Wealth Retention</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-nature-600" />
                <span>BMC & CDA Audited Feeds</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-nature-600" />
                <span>Odisha Forest Department Logs</span>
              </div>
            </div>
          </div>

          {/* Right Column: Hero Visual Graphic / Card Composite with 3 Places Switcher */}
          <div className="lg:col-span-5 relative">
            {/* Primary Visual Container */}
            <div className="relative rounded-3xl overflow-hidden shadow-xl border border-stone-200/90 bg-stone-900 aspect-[4/3] sm:aspect-[16/11] lg:aspect-[4/5] group">
              <img
                src={activePlace.image}
                alt={activePlace.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 filter brightness-95"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-950/90 via-stone-950/35 to-transparent" />

              {/* Top Floating Badge */}
              <div className="absolute top-4 left-4 right-4 flex justify-between items-center z-10">
                <span className="bg-white/95 backdrop-blur-md text-stone-900 font-semibold px-3 py-1.5 rounded-full text-xs flex items-center gap-1.5 shadow-sm">
                  <MapPin className="w-3.5 h-3.5 text-nature-600" />
                  {activePlace.name}
                </span>
                <span className="bg-nature-700/95 backdrop-blur-md text-white font-bold px-3 py-1.5 rounded-full text-xs flex items-center gap-1 shadow-sm">
                  <Sparkles className="w-3.5 h-3.5" />
                  {activePlace.score}
                </span>
              </div>

              {/* Verified Badge */}
              <div className="absolute top-14 left-4 text-[10px] text-white/90 bg-black/60 px-2.5 py-1 rounded-lg backdrop-blur-md flex items-center gap-1.5 z-10 border border-white/15">
                <Award className="w-3 h-3 text-amber-400" />
                <span>{activePlace.badge}</span>
              </div>

              {/* Mini thumbnail switcher for all 3 places */}
              <div className="absolute top-14 right-4 flex items-center gap-1.5 z-10 bg-black/60 backdrop-blur-md p-1 rounded-xl border border-white/15">
                {heroPlaces.map((p, idx) => (
                  <button
                    key={p.name}
                    type="button"
                    onClick={() => setActivePlaceIndex(idx)}
                    title={p.name}
                    className={`w-7 h-7 rounded-lg overflow-hidden border transition-all ${
                      activePlaceIndex === idx
                        ? 'border-white ring-2 ring-nature-400 scale-105'
                        : 'border-transparent opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={p.image}
                      alt={p.name}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </button>
                ))}
              </div>

              {/* Bottom Card Overlay: Live Metric Snapshot */}
              <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-lg rounded-2xl p-4 border border-white/60 shadow-lg text-stone-900 z-10">
                <div className="flex justify-between items-center mb-1.5">
                  <span className="text-xs font-bold text-stone-700 uppercase tracking-wider">
                    {activePlace.subtitle}
                  </span>
                  <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                    Live Oracle Sync
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-2 text-left pt-1">
                  <div className="border-r border-stone-200 pr-2">
                    <p className="text-lg font-bold text-stone-900">{activePlace.benefit}</p>
                    <p className="text-[11px] text-stone-500 font-medium">To Local Communities</p>
                  </div>
                  <div className="pl-2">
                    <p className="text-lg font-bold text-nature-700">{activePlace.visitors}</p>
                    <p className="text-[11px] text-stone-500 font-medium">Monthly Visitors Audited</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Secondary Floating Card */}
            <div className="hidden sm:flex absolute -bottom-6 -left-6 bg-stone-900 text-white rounded-2xl p-4 shadow-xl border border-stone-700 items-center gap-3.5 z-20 max-w-xs animate-in fade-in-50">
              <div className="w-10 h-10 rounded-xl bg-nature-600 flex items-center justify-center shrink-0">
                <ShieldCheck className="w-5 h-5 text-white" />
              </div>
              <div className="text-left">
                <p className="text-xs font-semibold text-stone-300">Audited by CDA, BMC & OFD</p>
                <p className="text-xs font-bold text-white">100% Cryptographic Trail</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
