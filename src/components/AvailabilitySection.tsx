import React, { useEffect, useRef } from 'react';
import { siteContent } from '../lib/siteContent';

export const AvailabilitySection: React.FC = () => {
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
              }, index * 50);
            });
          }
        });
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);

    return () => observer.disconnect();
  }, []);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'available':
        return 'bg-accent/20 border-accent/40 hover:bg-accent/30';
      case 'filling':
        return 'bg-yellow-500/20 border-yellow-500/40 hover:bg-yellow-500/30';
      case 'booked':
        return 'bg-red-500/20 border-red-500/40 cursor-not-allowed';
      default:
        return 'bg-border border-border';
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'available':
        return 'Available';
      case 'filling':
        return 'Filling Fast';
      case 'booked':
        return 'Booked';
      default:
        return '';
    }
  };

  return (
    <section id="availability" className="bg-primary py-20 md:py-32" ref={sectionRef}>
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <div className="text-accent text-sm uppercase tracking-widest mb-4 reveal">
            {siteContent.availability.overline}
          </div>
          <h2 className="font-heading font-bold text-4xl md:text-6xl text-text mb-6 reveal">
            {siteContent.availability.headline}
          </h2>
          <p className="text-text-muted text-lg leading-relaxed reveal">
            {siteContent.availability.subtext}
          </p>
        </div>

        {/* Calendar Grid */}
        <div className="reveal bg-secondary border border-border rounded-2xl p-6 md:p-8 overflow-x-auto">
          <div className="min-w-[800px]">
            {/* Days Header */}
            <div className="grid grid-cols-8 gap-4 mb-4">
              <div className="font-heading font-semibold text-text text-sm">Time</div>
              {siteContent.availability.days.map((day, index) => (
                <div key={index} className="text-center">
                  <div className="font-heading font-semibold text-text text-sm mb-1">{day}</div>
                  <div className="text-text-muted text-xs">
                    {new Date(Date.now() + index * 86400000).toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric',
                    })}
                  </div>
                </div>
              ))}
            </div>

            {/* Time Slots */}
            <div className="space-y-3">
              {siteContent.availability.timeSlots.map((slot, slotIndex) => (
                <div key={slotIndex} className="grid grid-cols-8 gap-4 items-center">
                  <div className="font-medium text-text text-sm">{slot.time}</div>
                  {slot.slots.map((status, dayIndex) => (
                    <button
                      key={dayIndex}
                      disabled={status === 'booked'}
                      className={`h-12 rounded-lg border-2 transition-all duration-200 flex items-center justify-center ${getStatusColor(
                        status
                      )}`}
                      title={getStatusLabel(status)}
                    >
                      <span
                        className={`text-xs font-semibold ${
                          status === 'available'
                            ? 'text-accent'
                            : status === 'filling'
                            ? 'text-yellow-500'
                            : 'text-red-500'
                        }`}
                      >
                        {status === 'available' ? '✓' : status === 'filling' ? '!' : '✕'}
                      </span>
                    </button>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Legend */}
        <div className="flex flex-wrap justify-center gap-6 mt-8 reveal">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded bg-accent/20 border-2 border-accent/40" />
            <span className="text-text-muted text-sm">Available</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded bg-yellow-500/20 border-2 border-yellow-500/40" />
            <span className="text-text-muted text-sm">Filling Fast</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded bg-red-500/20 border-2 border-red-500/40" />
            <span className="text-text-muted text-sm">Booked</span>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-12 reveal">
          <button className="bg-accent text-primary font-bold uppercase tracking-wider px-8 py-4 rounded-full hover:bg-accent-hover hover:scale-105 transition-all duration-300 text-sm">
            {siteContent.availability.ctaText}
          </button>
        </div>
      </div>
    </section>
  );
};
