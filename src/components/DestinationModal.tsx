import React, { useState } from 'react';
import { X, Globe, ShieldCheck, TreePine, Droplets, ArrowRight, Sparkles, MapPin, Users, HeartHandshake, CheckCircle2, Award, ExternalLink, Image as ImageIcon } from 'lucide-react';
import { Destination } from '../data/mockData';

interface DestinationModalProps {
  destination: Destination | null;
  onClose: () => void;
}

export const DestinationModal: React.FC<DestinationModalProps> = ({ destination, onClose }) => {
  if (!destination) return null;

  const [selectedImageIndex, setSelectedImageIndex] = useState<number>(0);

  // Reset selected image when destination id changes
  React.useEffect(() => {
    setSelectedImageIndex(0);
  }, [destination.id]);

  const activeImage = destination.galleryImages && destination.galleryImages.length > selectedImageIndex
    ? destination.galleryImages[selectedImageIndex]
    : {
        title: destination.name,
        url: destination.heroImage || destination.image,
        caption: destination.shortDescription,
        credit: destination.imageAttribution,
        wikipediaUrl: destination.wikipediaUrl,
      };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-stone-950/70 backdrop-blur-sm animate-in fade-in duration-200">
      <div
        className="bg-white rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-stone-200 text-stone-900 relative"
        role="dialog"
        aria-modal="true"
      >
        {/* Header Hero Image */}
        <div className="relative h-64 sm:h-80 w-full overflow-hidden rounded-t-3xl bg-stone-900">
          <img
            src={activeImage.url}
            alt={activeImage.title || destination.name}
            className="w-full h-full object-cover filter brightness-95 transition-all duration-300"
            referrerPolicy="no-referrer"
            onError={(e) => {
              // fallback if network issue
              (e.target as HTMLImageElement).src = destination.heroImage || destination.image;
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-stone-950/85 via-stone-950/35 to-transparent" />

          {/* Close button */}
          <button
            type="button"
            id="close-destination-modal-btn"
            onClick={onClose}
            className="absolute top-4 right-4 bg-stone-900/80 hover:bg-stone-900 text-white p-2.5 rounded-full backdrop-blur-md transition-colors focus:outline-none focus:ring-2 focus:ring-nature-500 z-10"
            aria-label="Close details"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Wikipedia Image Attribution Badge */}
          <div className="absolute top-4 left-4 z-10 bg-black/60 backdrop-blur-md text-white/90 text-[10px] px-2.5 py-1 rounded-lg border border-white/20 flex items-center gap-1.5">
            <Award className="w-3 h-3 text-amber-400" />
            <span>{activeImage.credit || destination.imageAttribution}</span>
          </div>

          {/* Header text on image */}
          <div className="absolute bottom-5 left-6 right-6 text-white text-left">
            <div className="flex items-center gap-2 mb-2 flex-wrap">
              <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-white">
                {destination.category} Zone
              </span>
              <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-nature-600/90 text-white">
                Impact Score: {destination.impactScore}/100
              </span>
              <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-950/80 text-emerald-300 border border-emerald-500/40">
                {destination.metricsSummary.verificationStatus}
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold">{destination.name}</h2>
            <p className="text-sm text-stone-200 flex items-center gap-1.5 mt-1">
              <MapPin className="w-4 h-4 text-nature-400 shrink-0" />
              {destination.location}, {destination.country} • {destination.region}
            </p>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 space-y-6 text-left">
          {/* Wikipedia Sourced Photo Gallery Selector */}
          {destination.galleryImages && destination.galleryImages.length > 0 && (
            <div className="bg-stone-50 p-3.5 rounded-2xl border border-stone-200">
              <div className="flex items-center justify-between mb-2.5">
                <span className="text-xs font-bold text-stone-700 uppercase tracking-wider flex items-center gap-1.5">
                  <ImageIcon className="w-3.5 h-3.5 text-nature-700" />
                  Wikipedia Verified Photo Gallery
                </span>
                {destination.wikipediaUrl && (
                  <a
                    href={destination.wikipediaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-semibold text-nature-700 hover:text-nature-900 flex items-center gap-1 transition-colors underline"
                  >
                    <span>Read on Wikipedia</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>
              <div className="grid grid-cols-3 gap-2">
                {destination.galleryImages.map((img, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setSelectedImageIndex(idx)}
                    className={`relative rounded-xl overflow-hidden aspect-video border-2 transition-all ${
                      selectedImageIndex === idx
                        ? 'border-nature-700 ring-2 ring-nature-500/30'
                        : 'border-stone-200 hover:border-stone-400 opacity-75 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={img.url}
                      alt={img.title}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-stone-950/20" />
                    <span className="absolute bottom-1 left-1.5 right-1.5 text-[10px] font-medium text-white line-clamp-1 bg-black/60 px-1 py-0.5 rounded text-left">
                      {img.title}
                    </span>
                  </button>
                ))}
              </div>
              <p className="text-[11px] text-stone-500 mt-2 italic">
                {activeImage.caption} ({activeImage.credit})
              </p>
            </div>
          )}

          {/* Key Metrics Row from PDF */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-stone-50 p-4 rounded-2xl border border-stone-200">
            <div>
              <p className="text-[11px] font-bold text-stone-500 uppercase tracking-wider">Local Benefit</p>
              <p className="text-xl font-extrabold text-nature-700">{destination.localBenefit}</p>
              <p className="text-[10px] text-stone-500">Captured in local economy</p>
            </div>
            <div>
              <p className="text-[11px] font-bold text-stone-500 uppercase tracking-wider">July Visitors</p>
              <p className="text-xl font-extrabold text-stone-800">{destination.metricsSummary.totalVisitorsMonth.toLocaleString()}</p>
              <p className="text-[10px] text-stone-500">Audited ticket feeds</p>
            </div>
            <div>
              <p className="text-[11px] font-bold text-stone-500 uppercase tracking-wider">Waste / Visitor</p>
              <p className="text-xl font-extrabold text-teal-700">{destination.metricsSummary.avgWasteKg} kg</p>
              <p className="text-[10px] text-stone-500">Low-footprint norm</p>
            </div>
            <div>
              <p className="text-[11px] font-bold text-stone-500 uppercase tracking-wider">Livelihood Benefit</p>
              <p className="text-base font-extrabold text-sky-700">₹{(destination.metricsSummary.totalLivelihoodBenefitINR / 100000).toFixed(2)} Lakhs</p>
              <p className="text-[10px] text-stone-500">Direct INR community gain</p>
            </div>
          </div>

          {/* Description */}
          <div>
            <h3 className="text-sm font-bold text-stone-900 uppercase tracking-wider mb-2">Overview & Model</h3>
            <p className="text-sm sm:text-base text-stone-600 leading-relaxed">
              {destination.fullDescription}
            </p>
          </div>

          {/* Key Initiatives */}
          <div>
            <h3 className="text-sm font-bold text-stone-900 uppercase tracking-wider mb-3">Key Regenerative Initiatives</h3>
            <div className="space-y-2">
              {destination.keyInitiatives.map((item, i) => (
                <div key={i} className="flex items-start gap-2.5 text-sm text-stone-700 bg-nature-50/60 p-3 rounded-xl border border-nature-100">
                  <CheckCircle2 className="w-4 h-4 text-nature-600 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Community Beneficiaries */}
          <div>
            <h3 className="text-sm font-bold text-stone-900 uppercase tracking-wider mb-3">Community Beneficiaries Supported</h3>
            <div className="grid grid-cols-3 gap-3 text-center">
              <div className="bg-stone-50 p-3 rounded-xl border border-stone-200">
                <Users className="w-5 h-5 mx-auto text-nature-700 mb-1" />
                <p className="text-lg font-bold text-stone-900">{destination.communityBeneficiaries.cooperatives}</p>
                <p className="text-[11px] text-stone-500">Co-ops & Guilds</p>
              </div>
              <div className="bg-stone-50 p-3 rounded-xl border border-stone-200">
                <TreePine className="w-5 h-5 mx-auto text-nature-700 mb-1" />
                <p className="text-lg font-bold text-stone-900">{destination.communityBeneficiaries.indigenousRangers}</p>
                <p className="text-[11px] text-stone-500">Wardens & Guides</p>
              </div>
              <div className="bg-stone-50 p-3 rounded-xl border border-stone-200">
                <HeartHandshake className="w-5 h-5 mx-auto text-nature-700 mb-1" />
                <p className="text-lg font-bold text-stone-900">{destination.communityBeneficiaries.microEnterprises}</p>
                <p className="text-[11px] text-stone-500">Local Micro-Stalls</p>
              </div>
            </div>
          </div>

          {/* Ledger Verification Tag */}
          <div className="bg-stone-900 text-stone-300 p-4 rounded-2xl text-xs space-y-2">
            <div className="flex items-center justify-between text-white font-semibold">
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-nature-400" />
                Primary Verification Authority
              </span>
              <span className="text-nature-400 font-mono">{destination.ledgerHash}</span>
            </div>
            <p className="text-stone-300">
              Agency: <strong className="text-white">{destination.verifiedBy}</strong>
            </p>
            <p className="text-stone-400">
              Audit Method: <strong className="text-emerald-400">{destination.metricsSummary.verificationStatus}</strong>
            </p>
            <p className="text-stone-400">
              Last comprehensive field audit: <strong className="text-stone-200">{destination.lastAuditDate}</strong>
            </p>
          </div>

          {/* Action button */}
          <div className="pt-2 flex gap-3">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-3.5 bg-stone-100 hover:bg-stone-200 text-stone-800 rounded-xl font-semibold text-sm transition-colors"
            >
              Close
            </button>
            <button
              type="button"
              onClick={() => {
                alert(`Itinerary Request for ${destination.name}: Direct booking pass connected to ${destination.verifiedBy} verified registry.`);
                onClose();
              }}
              className="flex-2 py-3.5 bg-nature-700 hover:bg-nature-800 text-white rounded-xl font-semibold text-sm transition-colors flex items-center justify-center gap-2 shadow-sm"
            >
              <span>Book Regenerative Excursion</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
