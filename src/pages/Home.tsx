import React from 'react';
import { Hero } from '../components/Hero';
import { Stats } from '../components/Stats';
import { HowItWorks } from '../components/HowItWorks';
import { FeaturedDestinations } from '../components/FeaturedDestinations';
import { CommunityImpact } from '../components/CommunityImpact';
import { VerificationSection } from '../components/VerificationSection';

export const Home: React.FC = () => {
  const scrollToDestinations = () => {
    const el = document.getElementById('destinations-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="w-full">
      {/* 1. Hero Section */}
      <Hero onExploreClick={scrollToDestinations} />

      {/* 2. Impact Statistics */}
      <Stats />

      {/* 3. How It Works */}
      <HowItWorks />

      {/* 4. Featured Destinations */}
      <FeaturedDestinations />

      {/* 5. Community Impact */}
      <CommunityImpact />

      {/* 6. Verification Section */}
      <VerificationSection />
    </div>
  );
};
