import React, { useState } from 'react';
import { Leaf, ShieldCheck, Globe, CheckCircle2, ArrowRight, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <footer className="bg-stone-900 text-stone-300 pt-16 pb-12 border-t border-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-nature-600 flex items-center justify-center text-white shadow-md shadow-nature-950">
                <Leaf className="h-5 w-5" />
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-bold tracking-tight text-white">Regenera</span>
                <span className="text-xs font-semibold text-nature-400 bg-nature-950/80 px-2 py-0.5 rounded border border-nature-800">
                  Impact Ledger
                </span>
              </div>
            </div>

            <p className="text-sm text-stone-400 max-w-md leading-relaxed">
              An open, verified platform redirecting tourism capital toward planetary restoration, customary stewardship, and thriving local economies.
            </p>

            <div className="flex items-center gap-4 text-xs text-stone-400 pt-2">
              <div className="flex items-center gap-1.5 bg-stone-800/80 px-3 py-1.5 rounded-full border border-stone-700">
                <ShieldCheck className="w-4 h-4 text-nature-400" />
                <span>GSTC & IUCN Compliant</span>
              </div>
              <div className="flex items-center gap-1.5 bg-stone-800/80 px-3 py-1.5 rounded-full border border-stone-700">
                <span className="w-2 h-2 rounded-full bg-nature-500 animate-pulse" />
                <span>Oracle Nodes Active</span>
              </div>
            </div>
          </div>

          {/* Quick Links 1: Platform */}
          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">Platform</h4>
            <ul className="space-y-3 text-sm">
              <li>
                <Link to="/" className="text-stone-400 hover:text-white transition-colors">
                  Home Overview
                </Link>
              </li>
              <li>
                <Link to="/explore" className="text-stone-400 hover:text-white transition-colors">
                  Explore Destinations
                </Link>
              </li>
              <li>
                <Link to="/dashboard" className="text-stone-400 hover:text-white transition-colors">
                  Live Impact Ledger
                </Link>
              </li>
              <li>
                <Link to="/community" className="text-stone-400 hover:text-white transition-colors">
                  Community Dividends
                </Link>
              </li>
            </ul>
          </div>

          {/* Quick Links 2: Governance & Trust */}
          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">Governance</h4>
            <ul className="space-y-3 text-sm">
              <li>
                <span className="text-stone-400 hover:text-white transition-colors cursor-pointer">
                  Verification Methodology
                </span>
              </li>
              <li>
                <span className="text-stone-400 hover:text-white transition-colors cursor-pointer">
                  Customary FPIC Charter
                </span>
              </li>
              <li>
                <span className="text-stone-400 hover:text-white transition-colors cursor-pointer">
                  Municipal Authority APIs
                </span>
              </li>
              <li>
                <span className="text-stone-400 hover:text-white transition-colors cursor-pointer">
                  Auditor Consensus Protocol
                </span>
              </li>
            </ul>
          </div>

          {/* Newsletter / Stay connected */}
          <div>
            <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">Stay Informed</h4>
            <p className="text-xs text-stone-400 mb-3 leading-relaxed">
              Get monthly updates on new vetted biospheres and verified community impact dispatches.
            </p>

            {subscribed ? (
              <div className="bg-nature-950 border border-nature-800 text-nature-300 p-3 rounded-xl text-xs flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-nature-400 shrink-0" />
                <span>Thank you for joining our regenerative network!</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="space-y-2">
                <div className="relative">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="w-full bg-stone-800 border border-stone-700 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-stone-500 focus:outline-none focus:ring-2 focus:ring-nature-500 focus:border-transparent transition-all"
                  />
                  <button
                    type="submit"
                    id="footer-subscribe-btn"
                    className="absolute right-1.5 top-1.5 bottom-1.5 px-3 bg-nature-600 hover:bg-nature-500 text-white rounded-lg text-xs font-semibold flex items-center gap-1 transition-colors"
                  >
                    <span>Join</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
                <span className="text-[11px] text-stone-500 block">No spam. Decentralized transparency updates only.</span>
              </form>
            )}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-stone-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-500">
          <p>© 2026 Regenera Impact Ledger. Engineered for sustainable global tourism.</p>
          <div className="flex items-center gap-6">
            <span className="hover:text-stone-400 cursor-pointer">Privacy & Data Governance</span>
            <span className="hover:text-stone-400 cursor-pointer">Auditor Node Registry</span>
            <span className="hover:text-stone-400 cursor-pointer">Terms of Service</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
