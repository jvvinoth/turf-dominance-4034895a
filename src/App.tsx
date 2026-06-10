import React from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { HowItWorksSection } from './components/HowItWorksSection';
import { TurfShowcaseSection } from './components/TurfShowcaseSection';
import { MembershipSection } from './components/MembershipSection';
import { AvailabilitySection } from './components/AvailabilitySection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-primary text-text">
      <Header />
      <main>
        <HeroSection />
        <HowItWorksSection />
        <TurfShowcaseSection />
        <MembershipSection />
        <AvailabilitySection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
