import React, { useEffect, useRef } from 'react';
import { Check } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export const MembershipSection: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const reveals = entry.target.querySelectorAll('.reveal');
            reveals.forEach((el, index) => {
              setTimeout(() => {
                el.classList.add('reveal-visible');
              }, index * 150);
            });
          }
        });
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);

    return () => observer.disconnect();
  }, []);

  return (
    <section id="membership" className="bg-secondary py-20 md:py-32" ref={sectionRef}>
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <div className="text-accent text-sm uppercase tracking-widest mb-4 reveal">
            {siteContent.membership.overline}
          </div>
          <h2 className="font-heading font-bold text-4xl md:text-6xl text-text mb-6 reveal">
            {siteContent.membership.headline}
          </h2>
          <p className="text-text-muted text-lg leading-relaxed reveal">
            {siteContent.membership.subtext}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {siteContent.membership.tiers.map((tier, index) => (
            <div
              key={index}
              className={`reveal relative bg-primary border-2 rounded-2xl p-8 transition-all duration-300 hover:transform hover:translateY-[-8px] ${
                tier.highlighted
                  ? 'border-accent shadow-2xl shadow-accent/20 md:scale-105'
                  : 'border-border hover:border-accent'
              }`}
            >
              {/* Badge */}
              {tier.badge && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <div className="bg-accent text-primary px-4 py-1 rounded-full text-xs uppercase font-bold tracking-wider whitespace-nowrap">
                    {tier.badge}
                  </div>
                </div>
              )}

              {/* Tier Name */}
              <h3 className="font-heading font-bold text-2xl text-text mb-2">
                {tier.name}
              </h3>

              {/* Price */}
              <div className="mb-4">
                <span className="font-heading font-bold text-5xl text-accent">{tier.price}</span>
                <span className="text-text-muted ml-2">{tier.period}</span>
              </div>

              {/* Description */}
              <p className="text-text-muted mb-8 leading-relaxed text-sm">
                {tier.description}
              </p>

              {/* Features */}
              <ul className="space-y-3 mb-8">
                {tier.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-start gap-3">
                    <div className="flex-shrink-0 mt-0.5">
                      <Check size={18} className="text-accent" strokeWidth={3} />
                    </div>
                    <span className="text-text text-sm">{feature}</span>
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <button
                className={`w-full py-4 rounded-full font-bold uppercase tracking-wider text-sm transition-all duration-300 ${
                  tier.highlighted
                    ? 'bg-accent text-primary hover:bg-accent-hover hover:scale-105'
                    : 'border-2 border-accent text-accent hover:bg-accent hover:text-primary'
                }`}
              >
                {tier.cta}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
