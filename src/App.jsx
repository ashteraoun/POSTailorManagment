import React from 'react';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Intro from './components/Intro';
import StatsBar from './components/StatsBar';
import FeatureCards from './components/FeatureCards';
import { MockupMarquee } from './components/MockupCards';
import ModuleCards from './components/ModuleCards';
import ConnectedWorkflow from './components/ConnectedWorkflow';
import WhoItsFor from './components/WhoItsFor';
import WhyChoose from './components/WhyChoose';
import BenefitsStrip from './components/BenefitsStrip';
import PricingCards from './components/PricingCards';
import FAQ from './components/FAQ';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';

function App() {
  return (
    <div
      className="min-h-screen bg-ink-dark text-paper-light selection:bg-primary selection:text-ink-dark font-sans overflow-x-hidden antialiased"
    >
      {/* Premium brass cursor */}
      <CustomCursor />

      {/* Sticky header */}
      <Navbar />

      <main>
        {/* 1. Hero — single pinned scroll section, 5 story slides */}
        <Hero />

        {/* 2. Intro positioning strip */}
        <Intro />

        {/* 3. Stats count-up bar */}
        {/* <StatsBar /> */}

        {/* 4. Feature cards — flip-on-click */}
        <FeatureCards />

        {/* 5. Infinite marquee of coded UI mockups */}
        <MockupMarquee />

        {/* 6. Module system architecture — tabbed explorer */}
        <ModuleCards />

        {/* 7. Connected workflow — scroll-linked thread animation */}
        <ConnectedWorkflow />

        {/* 8. Who it's for — magnetic chips + filter highlighting */}
        {/* <WhoItsFor /> */}

        {/* 9. Why businesses choose TailorPOS */}
        <WhyChoose />

        {/* 10. Benefits checklist strip */}
        <BenefitsStrip />

        {/* 11. Pricing — animated toggle + persistent glow */}
        <PricingCards />

        {/* 12. FAQ — progress indicator accordion */}
        <FAQ />

        {/* 13. Final CTA banner */}
        <FinalCTA />
      </main>
      

      {/* <Footer /> */}
    </div>
  );
}

export default App;
