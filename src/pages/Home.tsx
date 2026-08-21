import React from 'react';
import { Hero } from '../components/Hero';
import { Stats } from '../components/Stats';
import { WhereToVisitSection } from '../components/recommendations/WhereToVisitSection';
import { ExploreOdishaSection } from '../components/map/ExploreOdishaSection';
import { HowItWorks } from '../components/HowItWorks';
import { FeaturedDestinations } from '../components/FeaturedDestinations';
import { CommunityImpact } from '../components/CommunityImpact';
import { VerificationSection } from '../components/VerificationSection';

export const Home: React.FC = () => {
  const scrollToRecommendations = () => {
    const el = document.getElementById('where-to-visit-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="w-full">
      {/* 1. Hero Section */}
      <Hero onExploreClick={scrollToRecommendations} />

      {/* 2. Impact Statistics */}
      <Stats />

      {/* 3. Interactive Odisha Tourism Map ("Explore Odisha Responsibly") */}
      <ExploreOdishaSection />

      {/* 4. "Where Should You Visit?" Smart Recommendations */}
      <WhereToVisitSection />

      {/* 5. How It Works */}
      <HowItWorks />

      {/* 6. Featured Destinations Registry */}
      <FeaturedDestinations />

      {/* 7. Community Impact */}
      <CommunityImpact />

      {/* 8. Verification Section */}
      <VerificationSection />
    </div>
  );
};
