import React from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { EditorialSection } from './components/EditorialSection';
import { DarkShowcaseSection } from './components/DarkShowcaseSection';
import { FeatureSplitSection } from './components/FeatureSplitSection';
import { BentoCardsSection } from './components/BentoCardsSection';
import { FooterSection } from './components/FooterSection';

export function App() {
  return (
    <div className="min-h-screen w-full bg-[#08080a] text-white selection:bg-blue-500 selection:text-white">
      <Navbar />
      <main>
        <HeroSection />
        <EditorialSection />
        <DarkShowcaseSection />
        <FeatureSplitSection />
        <BentoCardsSection />
      </main>
      <FooterSection />
    </div>
  );
}

export default App;
