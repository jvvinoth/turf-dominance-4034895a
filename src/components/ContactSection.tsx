import React, { useEffect, useRef } from 'react';
import { Phone, Mail, MapPin, Clock, MessageCircle } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export const ContactSection: React.FC = () => {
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
    <section id="contact" className="bg-secondary py-20 md:py-32" ref={sectionRef}>
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <div className="text-accent text-sm uppercase tracking-widest mb-4 reveal">
            {siteContent.contact.overline}
          </div>
          <h2 className="font-heading font-bold text-4xl md:text-6xl text-text mb-6 reveal">
            {siteContent.contact.headline}
          </h2>
          <p className="text-text-muted text-lg leading-relaxed reveal">
            {siteContent.contact.subtext}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Map */}
          <div className="reveal rounded-2xl overflow-hidden border border-border h-[400px] lg:h-auto">
            <iframe
              src={siteContent.contact.mapEmbed}
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: '400px' }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Turf Dominance Location"
            />
          </div>

          {/* Contact Details */}
          <div className="reveal space-y-6">
            {/* Contact Info Cards */}
            <div className="bg-primary border border-border rounded-2xl p-6 hover:border-accent transition-colors duration-300">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center">
                  <Phone className="text-accent" size={20} />
                </div>
                <div>
                  <h4 className="font-heading font-semibold text-text mb-1">Phone</h4>
                  <a
                    href={`tel:${siteContent.contact.details.phone}`}
                    className="text-text-muted hover:text-accent transition-colors duration-200"
                  >
                    {siteContent.contact.details.phone}
                  </a>
                </div>
              </div>
            </div>

            <div className="bg-primary border border-border rounded-2xl p-6 hover:border-accent transition-colors duration-300">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center">
                  <Mail className="text-accent" size={20} />
                </div>
                <div>
                  <h4 className="font-heading font-semibold text-text mb-1">Email</h4>
                  <a
                    href={`mailto:${siteContent.contact.details.email}`}
                    className="text-text-muted hover:text-accent transition-colors duration-200"
                  >
                    {siteContent.contact.details.email}
                  </a>
                </div>
              </div>
            </div>

            <div className="bg-primary border border-border rounded-2xl p-6 hover:border-accent transition-colors duration-300">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center">
                  <MapPin className="text-accent" size={20} />
                </div>
                <div>
                  <h4 className="font-heading font-semibold text-text mb-1">Address</h4>
                  <p className="text-text-muted">{siteContent.contact.details.address}</p>
                </div>
              </div>
            </div>

            <div className="bg-primary border border-border rounded-2xl p-6 hover:border-accent transition-colors duration-300">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center">
                  <Clock className="text-accent" size={20} />
                </div>
                <div>
                  <h4 className="font-heading font-semibold text-text mb-1">Hours</h4>
                  <p className="text-text-muted">{siteContent.contact.details.hours}</p>
                </div>
              </div>
            </div>

            {/* WhatsApp CTA */}
            <button
              onClick={() =>
                window.open(`https://wa.me/${siteContent.contact.whatsappNumber}`, '_blank')
              }
              className="w-full bg-accent text-primary font-bold uppercase tracking-wider px-8 py-4 rounded-full hover:bg-accent-hover hover:scale-105 transition-all duration-300 text-sm flex items-center justify-center gap-3"
            >
              <MessageCircle size={20} />
              {siteContent.contact.whatsappCta}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
