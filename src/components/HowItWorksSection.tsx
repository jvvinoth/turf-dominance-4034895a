import React, { useEffect, useRef } from 'react';
import { Calendar, MousePointer, MessageCircle } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

const iconMap = {
  Calendar: Calendar,
  MousePointer: MousePointer,
  MessageCircle: MessageCircle,
};

export const HowItWorksSection: React.FC = () => {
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
      { threshold: 0.2 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);

    return () => observer.disconnect();
  }, []);

  return (
    <section id="how-it-works" className="bg-secondary py-20 md:py-32" ref={sectionRef}>
      <div className="max-w-6xl mx-auto px-6 md:px-12">
        <div className="text-center mb-16">
          <div className="text-accent text-sm uppercase tracking-widest mb-4 reveal">
            {siteContent.howItWorks.overline}
          </div>
          <h2 className="font-heading font-bold text-4xl md:text-6xl text-text mb-6 reveal">
            {siteContent.howItWorks.headline}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 relative">
          {/* Connecting line (desktop only) */}
          <div className="absolute top-[60px] left-[20%] right-[20%] h-[2px] bg-border hidden md:block" />

          {siteContent.howItWorks.steps.map((step, index) => {
            const Icon = iconMap[step.icon as keyof typeof iconMap];
            return (
              <div key={index} className="text-center relative reveal">
                {/* Number badge */}
                <div className="w-20 h-20 mx-auto mb-6 rounded-full border-2 border-accent flex items-center justify-center bg-secondary z-10 relative">
                  <span className="font-heading font-bold text-3xl text-accent">
                    {step.number}
                  </span>
                </div>

                {/* Icon */}
                <div className="flex justify-center mb-6">
                  <Icon size={40} className="text-text-muted" strokeWidth={1.5} />
                </div>

                {/* Title */}
                <h3 className="font-heading font-semibold text-2xl text-text mb-4">
                  {step.title}
                </h3>

                {/* Description */}
                <p className="text-text-muted leading-relaxed">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
