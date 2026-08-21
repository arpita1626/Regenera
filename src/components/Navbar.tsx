import React, { useState } from 'react';
import { Leaf, Menu, X, Compass, BarChart3, Users, ShieldCheck, ArrowRight, Sparkles, MapPin } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

interface NavbarProps {
  onExploreClick?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onExploreClick }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/', icon: Leaf },
    { name: 'Odisha Map', path: '/map', icon: MapPin, badge: 'Interactive' },
    { name: 'Where to Visit?', path: '/where-to-visit', icon: Sparkles, badge: 'Smart Flow' },
    { name: 'Explore', path: '/explore', icon: Compass },
    { name: 'Impact Dashboard', path: '/dashboard', icon: BarChart3 },
    { name: 'Community', path: '/community', icon: Users },
  ];

  const isActive = (path: string) => {
    if (path === '/' && location.pathname === '/') return true;
    if (path !== '/' && location.pathname.startsWith(path)) return true;
    return false;
  };

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-stone-200/80 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          {/* Brand Logo */}
          <Link to="/" className="flex items-center gap-3 group focus:outline-none focus:ring-2 focus:ring-nature-500 rounded-xl px-1 py-1">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-nature-600 to-nature-800 flex items-center justify-center text-white shadow-sm shadow-nature-200 group-hover:scale-105 transition-transform">
              <Leaf className="h-6 w-6 stroke-[2.2]" />
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-1.5">
                <span className="text-2xl font-bold tracking-tight text-stone-900 group-hover:text-nature-700 transition-colors">
                  Regenera
                </span>
                <span className="text-[10px] font-bold uppercase tracking-wider bg-nature-100 text-nature-800 px-1.5 py-0.5 rounded border border-nature-200">
                  Ledger
                </span>
              </div>
              <span className="text-xs text-stone-500 font-medium hidden sm:block">
                Regenerative Tourism Registry
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-1 lg:gap-2" aria-label="Main Navigation">
            {navLinks.map((link) => {
              const Icon = link.icon;
              const active = isActive(link.path);
              return (
                <Link
                  key={link.name}
                  to={link.path}
                  id={`nav-link-${link.name.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
                  className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-medium transition-all ${
                    active
                      ? 'bg-nature-50 text-nature-800 font-semibold border border-nature-200/60'
                      : 'text-stone-600 hover:text-stone-900 hover:bg-stone-100/70'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${active ? 'text-nature-600' : 'text-stone-400'}`} />
                  <span>{link.name}</span>
                  {link.badge && (
                    <span className="text-[9px] font-bold uppercase bg-emerald-100 text-emerald-800 px-1.5 py-0.5 rounded-full border border-emerald-200">
                      {link.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Action CTA button */}
          <div className="hidden md:flex items-center gap-3">
            <Link
              to="/where-to-visit"
              id="nav-cta-recommendations"
              className="inline-flex items-center gap-2 bg-nature-700 hover:bg-nature-800 text-white text-sm font-semibold px-5 py-2.5 rounded-full shadow-sm hover:shadow-md transition-all active:scale-[0.98]"
            >
              <span>Get Recommendations</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="flex md:hidden">
            <button
              type="button"
              id="mobile-menu-toggle-btn"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="inline-flex items-center justify-center p-2 rounded-xl text-stone-700 hover:text-stone-900 hover:bg-stone-100 focus:outline-none focus:ring-2 focus:ring-nature-500"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-stone-200 bg-white/95 backdrop-blur-xl px-4 pt-3 pb-6 space-y-2 shadow-lg animate-in slide-in-from-top-2">
          {navLinks.map((link) => {
            const Icon = link.icon;
            const active = isActive(link.path);
            return (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setMobileMenuOpen(false)}
                className={`flex items-center justify-between px-4 py-3 rounded-xl text-base font-medium transition-colors ${
                  active
                    ? 'bg-nature-50 text-nature-800 font-semibold border border-nature-200'
                    : 'text-stone-700 hover:bg-stone-100'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon className={`w-5 h-5 ${active ? 'text-nature-600' : 'text-stone-400'}`} />
                  <span>{link.name}</span>
                </div>
                {link.badge && (
                  <span className="text-[10px] font-bold uppercase bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full border border-emerald-200">
                    {link.badge}
                  </span>
                )}
              </Link>
            );
          })}

          <div className="pt-3">
            <Link
              to="/where-to-visit"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full flex items-center justify-center gap-2 bg-nature-700 hover:bg-nature-800 text-white px-5 py-3 rounded-xl font-semibold text-center transition-all shadow-sm"
            >
              <span>Get Recommendations</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};
