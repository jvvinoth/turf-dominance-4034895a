import React, { useEffect, useRef } from 'react';
import { siteContent } from '../lib/siteContent';

export const HeroSection: React.FC = () => {
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('reveal-visible');
          }
        });
      },
      { threshold: 0.1 }
    );

    if (headlineRef.current) observer.observe(headlineRef.current);
    if (cardRef.current) observer.observe(cardRef.current);

    return () => observer.disconnect();
  }, []);

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="min-h-screen flex items-center bg-primary relative overflow-hidden">
      {/* Subtle gradient background */}
      <div className="absolute inset-0 bg-gradient-radial from-accent/5 via-transparent to-transparent opacity-50" />
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-20 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16 items-center">
          {/* Left Column - 60% */}
          <div className="lg:col-span-3 reveal" ref={headlineRef}>
            <div className="bg-secondary border border-accent text-accent px-4 py-2 rounded-full text-sm uppercase tracking-wider inline-block mb-6">
              {siteContent.hero.badge}
            </div>

            <h1 className="font-heading font-bold text-6xl md:text-7xl lg:text-8xl text-text leading-none tracking-tight mb-6">
              {siteContent.hero.headline.line1}
              <br />
              {siteContent.hero.headline.line2}
              <span className="text-accent">{siteContent.hero.headline.highlight}</span>
            </h1>

            <p className="font-body text-lg md:text-xl text-text-muted max-w-xl leading-relaxed mb-10">
              {siteContent.hero.subtext}
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => scrollToSection('#availability')}
                className="bg-accent text-primary font-bold uppercase tracking-wider px-8 py-4 rounded-full hover:bg-accent-hover hover:scale-105 transition-all duration-300 text-sm"
              >
                {siteContent.hero.primaryCta}
              </button>
              <button
                onClick={() => scrollToSection('#membership')}
                className="border-2 border-accent text-accent font-bold uppercase tracking-wider px-8 py-4 rounded-full hover:bg-accent hover:text-primary transition-all duration-300 text-sm"
              >
                {siteContent.hero.secondaryCta}
              </button>
            </div>
          </div>

          {/* Right Column - 40% */}
          <div className="lg:col-span-2 reveal-scale" ref={cardRef}>
            <div className="bg-secondary border-2 border-accent rounded-2xl p-8">
              <h3 className="font-heading font-semibold text-2xl text-text mb-6">
                {siteContent.hero.availabilityCard.title}
              </h3>

              <div className="space-y-3 mb-6">
                {siteContent.hero.availabilityCard.slots.map((slot, index) => (
                  <div
                    key={index}
                    className="flex justify-between items-center bg-primary border border-border rounded-xl px-4 py-3 hover:border-accent transition-colors duration-300"
                  >
                    <span className="text-text font-medium text-sm">{slot.time}</span>
                    <span
                      className={`px-3 py-1 rounded-full text-xs uppercase font-semibold ${
                        slot.status === 'AVAILABLE'
                          ? 'bg-accent/20 text-accent'
                          : 'bg-yellow-500/20 text-yellow-500'
                      }`}
                    >
                      {slot.status}
                    </span>
                  </div>
                ))}
              </div>

              <button
                onClick={() => scrollToSection('#availability')}
                className="text-accent hover:underline font-medium text-sm"
              >
                {siteContent.hero.availabilityCard.link}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
