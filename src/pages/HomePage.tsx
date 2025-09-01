/**
 * CRAVIES - Home Page Component
 * 
 * @developer Juns Sashu
 * @copyright © 2025 Juns Sashu. All rights reserved.
 * 
 * Main landing page for CRAVIES cereal subscription service
 */

import React from 'react';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import { SectionDivider } from '../components/ui';
import HeroSection from '../components/sections/HeroSection';
import FlavorSelection from '../components/sections/FlavorSelection';
import BenefitsSection from '../components/sections/BenefitsSection';
import SocialProofSection from '../components/sections/SocialProofSection';
import VideoContentSection from '../components/sections/VideoContentSection';
import FoundersMessageSection from '../components/sections/FoundersMessageSection';
import SubscriptionSection from '../components/sections/SubscriptionSection';
const HomePage: React.FC = () => {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Homepage Sections - Top to Bottom, Mobile First */}
      <main>
        <HeroSection />
        <FlavorSelection />
        <SectionDivider />
        <BenefitsSection />
        <SectionDivider />
        <VideoContentSection />
        <SectionDivider />
        <SubscriptionSection />
        <SectionDivider />
        <FoundersMessageSection />
        <SectionDivider />
        <SocialProofSection />
      </main>
      
      <Footer />
    </div>
  );
};

export default HomePage;