import React, { useState } from 'react';
import { ShieldCheck, Lock, CheckCircle2, Clock, FileCheck, ExternalLink, RefreshCw, Layers } from 'lucide-react';
import { verificationRecords, recentLedgerTransactions } from '../data/mockData';

export const VerificationSection: React.FC = () => {
  const [selectedRecordId, setSelectedRecordId] = useState<string>(verificationRecords[0].id);
  const [copiedHash, setCopiedHash] = useState<string | null>(null);

  const handleCopyHash = (hash: string) => {
    navigator.clipboard?.writeText(hash);
    setCopiedHash(hash);
    setTimeout(() => setCopiedHash(null), 2500);
  };

  return (
    <section className="py-20 bg-stone-50 border-t border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 bg-emerald-50 text-emerald-800 border border-emerald-200 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider mb-3">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>Cryptographic Proof & Accountability</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-stone-900 tracking-tight">
            Impact is Proven, Never Promised.
          </h2>
          <p className="text-base sm:text-lg text-stone-600 mt-3">
            Every metric published on Regenera is multi-source verified by certified environmental auditors, indigenous councils, and tamper-proof ledger oracles.
          </p>
        </div>

        {/* 3 Verification Protocol Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {verificationRecords.map((record) => {
            const isSelected = selectedRecordId === record.id;
            return (
              <div
                key={record.id}
                id={`verification-card-${record.id}`}
                onClick={() => setSelectedRecordId(record.id)}
                className={`bg-white rounded-3xl p-6 sm:p-7 border transition-all duration-300 cursor-pointer text-left flex flex-col justify-between ${
                  isSelected
                    ? 'border-nature-500 shadow-md ring-2 ring-nature-500/20'
                    : 'border-stone-200 hover:border-stone-300 shadow-xs'
                }`}
              >
                <div className="space-y-4">
                  {/* Top Status & Nodes Badge */}
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold px-2.5 py-1 rounded-full bg-emerald-100/80 text-emerald-800 border border-emerald-200">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                      {record.verificationStatus}
                    </span>
                    <span className="text-[11px] font-semibold text-stone-500 flex items-center gap-1">
                      <Layers className="w-3.5 h-3.5 text-stone-400" />
                      {record.validatorNodes} Nodes
                    </span>
                  </div>

                  {/* Source */}
                  <div>
                    <p className="text-[11px] font-bold text-stone-400 uppercase tracking-wider">Source</p>
                    <h3 className="text-base font-bold text-stone-900 mt-0.5 leading-snug">
                      {record.source}
                    </h3>
                    <p className="text-xs text-nature-700 font-medium mt-1">
                      {record.sourceType}
                    </p>
                  </div>

                  {/* Auditor and Standard */}
                  <div className="pt-3 border-t border-stone-100 text-xs space-y-1.5 text-stone-600">
                    <p>
                      <strong className="text-stone-700">Auditor:</strong> {record.independentAuditor}
                    </p>
                    <p>
                      <strong className="text-stone-700">Standard:</strong> {record.complianceStandard}
                    </p>
                  </div>
                </div>

                {/* Last Updated Date */}
                <div className="pt-4 mt-4 border-t border-stone-100 flex items-center justify-between text-xs text-stone-500">
                  <div className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-stone-400" />
                    <span>Updated: {record.lastUpdated}</span>
                  </div>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleCopyHash(record.cryptographicSignature);
                    }}
                    className="text-[11px] text-nature-700 hover:text-nature-900 font-semibold underline decoration-nature-300"
                  >
                    {copiedHash === record.cryptographicSignature ? 'Copied Sig!' : 'Copy Sig'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Live Ledger Activity Log */}
        <div className="bg-stone-900 text-white rounded-3xl p-6 sm:p-8 border border-stone-800 shadow-xl text-left">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6 pb-4 border-b border-stone-800">
            <div>
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                <h3 className="text-lg font-bold text-white">Live Ledger Settlement Stream</h3>
              </div>
              <p className="text-xs text-stone-400 mt-1">
                Recent visitor transactions programmatically disaggregating local wages and biodiversity reserves.
              </p>
            </div>
            <div className="inline-flex items-center gap-2 bg-stone-800 text-stone-300 text-xs font-mono px-3 py-1.5 rounded-xl border border-stone-700">
              <Lock className="w-3.5 h-3.5 text-nature-400" />
              <span>Consensus: 100% Validated</span>
            </div>
          </div>

          {/* Transactions List */}
          <div className="space-y-3">
            {recentLedgerTransactions.map((tx) => (
              <div
                key={tx.id}
                className="bg-stone-800/80 hover:bg-stone-800 p-4 rounded-2xl border border-stone-700/60 flex flex-col md:flex-row md:items-center justify-between gap-4 transition-colors"
              >
                <div className="flex items-start sm:items-center gap-3">
                  <div className="w-8 h-8 rounded-xl bg-stone-700 flex items-center justify-center text-xs font-bold text-nature-400 font-mono shrink-0">
                    TX
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold text-white">{tx.destination}</span>
                      <span className="text-[11px] text-stone-400 font-mono">({tx.timestamp})</span>
                    </div>
                    <p className="text-xs text-stone-400">{tx.activityType}</p>
                  </div>
                </div>

                <div className="flex items-center justify-between sm:justify-end gap-6 text-right">
                  <div>
                    <p className="text-sm font-bold text-white">₹{tx.amountINR.toLocaleString()} Total</p>
                    <p className="text-[11px] text-nature-400 font-semibold">
                      ₹{tx.communityShareINR.toLocaleString()} to Local Co-ops
                    </p>
                  </div>
                  <div className="text-right">
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded bg-emerald-950 text-emerald-400 border border-emerald-800">
                      <CheckCircle2 className="w-3 h-3" />
                      {tx.status}
                    </span>
                    <p className="text-[10px] text-stone-400 font-mono mt-0.5">{tx.txHash}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
