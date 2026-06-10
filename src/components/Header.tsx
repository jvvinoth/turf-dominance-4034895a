import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { siteContent } from '../lib/siteContent';

export const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 60);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isMobileMenuOpen]);

  const scrollToSection = (href: string) => {
    setIsMobileMenuOpen(false);
    if (href.startsWith('#')) {
      const element = document.querySelector(href);
      element?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-primary/95 backdrop-blur-xl border-b border-border'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 h-20 flex items-center justify-between">
          <div className="font-heading text-xl font-bold text-text tracking-tight">
            {siteContent.header.logo}
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {siteContent.header.nav.map((link) => (
              <button
                key={link.href}
                onClick={() => scrollToSection(link.href)}
                className="text-text-muted hover:text-accent transition-colors duration-300 text-sm font-medium"
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Desktop CTA */}
          <button
            onClick={() => scrollToSection('#availability')}
            className="hidden md:block bg-accent text-primary font-bold uppercase tracking-wider px-8 py-4 rounded-full hover:bg-accent-hover hover:scale-105 transition-all duration-300 text-sm"
          >
            {siteContent.header.cta}
          </button>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden text-text z-[110]"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 bg-primary z-[100] md:hidden">
          <div className="flex flex-col items-center justify-center h-full gap-6">
            {siteContent.header.nav.map((link, index) => (
              <button
                key={link.href}
                onClick={() => scrollToSection(link.href)}
                className="text-4xl font-heading font-bold text-text hover:text-accent transition-colors duration-300"
                style={{
                  animation: `fadeInUp 0.5s ease forwards ${index * 0.05}s`,
                  opacity: 0,
                }}
              >
                {link.label}
              </button>
            ))}
            <button
              onClick={() => scrollToSection('#availability')}
              className="bg-accent text-primary font-bold uppercase tracking-wider px-8 py-4 rounded-full hover:bg-accent-hover hover:scale-105 transition-all duration-300 text-sm mt-4"
              style={{
                animation: `fadeInUp 0.5s ease forwards ${siteContent.header.nav.length * 0.05}s`,
                opacity: 0,
              }}
            >
              {siteContent.header.cta}
            </button>
          </div>
        </div>
      )}
    </>
  );
};
