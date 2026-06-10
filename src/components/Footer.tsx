import React from 'react';
import { siteContent } from '../lib/siteContent';

export const Footer: React.FC = () => {
  const scrollToSection = (href: string) => {
    if (href.startsWith('#')) {
      const element = document.querySelector(href);
      element?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-primary border-t border-border py-16">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <h3 className="font-heading text-xl font-bold text-text mb-4">
              {siteContent.header.logo}
            </h3>
            <p className="text-text-muted text-sm leading-relaxed">
              {siteContent.footer.tagline}
            </p>
          </div>

          {/* Links Sections */}
          {siteContent.footer.sections.map((section, index) => (
            <div key={index}>
              <h4 className="font-heading font-semibold text-text mb-4">{section.title}</h4>
              <ul className="space-y-3">
                {section.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <button
                      onClick={() => scrollToSection(link.href)}
                      className="text-text-muted hover:text-accent transition-colors duration-200 text-sm"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-border">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-text-muted text-sm">{siteContent.footer.copyright}</p>
            <div className="flex flex-wrap gap-6">
              {siteContent.footer.legal.map((link, index) => (
                <button
                  key={index}
                  onClick={() => scrollToSection(link.href)}
                  className="text-text-muted hover:text-accent transition-colors duration-200 text-sm"
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
