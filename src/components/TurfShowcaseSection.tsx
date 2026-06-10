import React, { useEffect, useRef } from 'react';
import { siteContent } from '../lib/siteContent';

export const TurfShowcaseSection: React.FC = () => {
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
              }, index * 100);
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
    <section id="turfs" className="bg-primary py-20 md:py-32" ref={sectionRef}>
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <div className="text-accent text-sm uppercase tracking-widest mb-4 reveal">
            {siteContent.turfShowcase.overline}
          </div>
          <h2 className="font-heading font-bold text-4xl md:text-6xl text-text mb-6 reveal">
            {siteContent.turfShowcase.headline}
          </h2>
          <p className="text-text-muted text-lg leading-relaxed reveal">
            {siteContent.turfShowcase.subtext}
          </p>
        </div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {siteContent.turfShowcase.turfs.map((turf, index) => (
            <div
              key={index}
              className={`reveal group relative overflow-hidden rounded-2xl border border-border hover:border-accent transition-all duration-300 ${
                turf.featured ? 'md:col-span-2 md:row-span-1' : ''
              }`}
            >
              {/* Image */}
              <div className={`relative overflow-hidden ${turf.featured ? 'h-96 md:h-[500px]' : 'h-80'}`}>
                <img
                  src={turf.image}
                  alt={turf.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/60 to-transparent opacity-90 group-hover:opacity-95 transition-opacity duration-300" />
              </div>

              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-8">
                <h3 className="font-heading font-bold text-3xl md:text-4xl text-text mb-4">
                  {turf.name}
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  <div>
                    <div className="text-accent text-xs uppercase tracking-wider mb-1">Size</div>
                    <div className="text-text font-medium">{turf.size}</div>
                  </div>
                  <div>
                    <div className="text-accent text-xs uppercase tracking-wider mb-1">Surface</div>
                    <div className="text-text font-medium">{turf.surface}</div>
                  </div>
                  <div>
                    <div className="text-accent text-xs uppercase tracking-wider mb-1">Lighting</div>
                    <div className="text-text font-medium">{turf.lighting}</div>
                  </div>
                </div>
              </div>

              {/* Featured Badge */}
              {turf.featured && (
                <div className="absolute top-6 right-6">
                  <div className="bg-accent text-primary px-4 py-2 rounded-full text-xs uppercase font-bold tracking-wider">
                    Featured
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
