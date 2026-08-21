import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { MainLayout } from './layouts/MainLayout';
import { Home } from './pages/Home';
import { ExplorePage } from './pages/ExplorePage';
import { WhereToVisitPage } from './pages/WhereToVisitPage';
import { ExploreOdishaMapPage } from './pages/ExploreOdishaMapPage';
import { DashboardPage } from './pages/DashboardPage';
import { CommunityPage } from './pages/CommunityPage';

export default function App() {
  return (
    <Router>
      <MainLayout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/where-to-visit" element={<WhereToVisitPage />} />
          <Route path="/recommendations" element={<WhereToVisitPage />} />
          <Route path="/map" element={<ExploreOdishaMapPage />} />
          <Route path="/odisha-map" element={<ExploreOdishaMapPage />} />
          <Route path="/explore" element={<ExplorePage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/community" element={<CommunityPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </MainLayout>
    </Router>
  );
}
