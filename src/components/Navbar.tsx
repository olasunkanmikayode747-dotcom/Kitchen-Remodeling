import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, Calendar, ArrowRight } from 'lucide-react';
import { PageView } from '../types';

interface NavbarProps {
  activePage: PageView;
  setActivePage: (page: PageView) => void;
  onRequestConsultation: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activePage,
  setActivePage,
  onRequestConsultation,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems: { label: string; value: PageView }[] = [
    { label: 'Home', value: 'home' },
    { label: 'About', value: 'about' },
    { label: 'Services', value: 'services' },
    { label: 'Portfolio', value: 'portfolio' },
    { label: 'Contact', value: 'contact' },
  ];

  const handleNavClick = (page: PageView) => {
    setActivePage(page);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header
      id="main-header"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#FAF9F6]/90 backdrop-blur-md border-b border-[#EFECE6] py-3.5 shadow-xs'
          : 'bg-gradient-to-b from-black/60 via-black/30 to-transparent py-5 text-white'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <button
            id="nav-logo-btn"
            onClick={() => handleNavClick('home')}
            className="group text-left focus:outline-hidden"
          >
            <span
              className={`block font-serif text-2xl sm:text-3xl tracking-wider font-semibold transition-colors ${
                scrolled ? 'text-[#171717]' : 'text-white'
              }`}
            >
              AETHERIA
            </span>
            <span
              className={`block text-[10px] tracking-[0.25em] uppercase font-sans font-medium transition-colors ${
                scrolled ? 'text-[#C5A880]' : 'text-[#EFECE6]/80'
              }`}
            >
              Kitchen & Bath Remodeling
            </span>
          </button>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => {
              const isActive = activePage === item.value;
              return (
                <button
                  key={item.value}
                  id={`nav-link-${item.value}`}
                  onClick={() => handleNavClick(item.value)}
                  className={`text-sm tracking-widest uppercase font-sans font-medium transition-all relative py-1 ${
                    scrolled
                      ? isActive
                        ? 'text-[#171717] font-semibold'
                        : 'text-[#6B655F] hover:text-[#171717]'
                      : isActive
                      ? 'text-white font-semibold'
                      : 'text-white/80 hover:text-white'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span
                      className={`absolute bottom-0 left-0 right-0 h-0.5 ${
                        scrolled ? 'bg-[#C5A880]' : 'bg-white'
                      }`}
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right Action CTA Button & Phone */}
          <div className="hidden lg:flex items-center space-x-6">
            <a
              href="tel:5123829100"
              className={`text-xs font-sans tracking-wider flex items-center space-x-2 transition-colors ${
                scrolled
                  ? 'text-[#6B655F] hover:text-[#171717]'
                  : 'text-white/90 hover:text-white'
              }`}
            >
              <Phone className="w-3.5 h-3.5 text-[#C5A880]" />
              <span>(512) 382-9100</span>
            </a>

            <button
              id="header-cta-btn"
              onClick={onRequestConsultation}
              className={`inline-flex items-center space-x-2 text-xs font-sans font-semibold tracking-wider uppercase px-5 py-2.5 rounded-none transition-all border ${
                scrolled
                  ? 'bg-[#171717] text-white border-[#171717] hover:bg-[#C5A880] hover:border-[#C5A880]'
                  : 'bg-white text-[#171717] border-white hover:bg-[#C5A880] hover:text-white hover:border-[#C5A880]'
              }`}
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>Request Consultation</span>
            </button>
          </div>

          {/* Mobile Hamburger Toggle Button */}
          <div className="flex items-center space-x-3 md:hidden">
            <button
              id="mobile-request-consultation-quick-btn"
              onClick={onRequestConsultation}
              className={`text-[11px] font-sans font-semibold uppercase tracking-wider px-3 py-1.5 border ${
                scrolled
                  ? 'bg-[#171717] text-white border-[#171717]'
                  : 'bg-white text-[#171717] border-white'
              }`}
            >
              Consultation
            </button>

            <button
              id="mobile-menu-toggle-btn"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`p-2 focus:outline-hidden transition-colors ${
                scrolled ? 'text-[#171717]' : 'text-white'
              }`}
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-0 top-[65px] bg-[#171717] text-white z-40 flex flex-col justify-between p-6 animate-fadeIn">
          <div className="space-y-6 pt-4">
            <div className="text-[10px] tracking-[0.25em] text-[#C5A880] uppercase font-sans font-semibold">
              Navigation
            </div>
            <div className="flex flex-col space-y-4">
              {navItems.map((item) => (
                <button
                  key={item.value}
                  id={`mobile-nav-link-${item.value}`}
                  onClick={() => handleNavClick(item.value)}
                  className={`text-left font-serif text-2xl tracking-wide transition-colors ${
                    activePage === item.value
                      ? 'text-[#C5A880] font-semibold pl-2 border-l-2 border-[#C5A880]'
                      : 'text-white/80 hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-4 pt-6 border-t border-white/10">
            <div className="text-xs text-[#FAF9F6]/70">
              Ready to transform your kitchen or bathroom?
            </div>
            <button
              id="mobile-drawer-cta-btn"
              onClick={() => {
                setMobileMenuOpen(false);
                onRequestConsultation();
              }}
              className="w-full bg-[#C5A880] hover:bg-[#A88B63] text-white py-3.5 text-xs uppercase font-sans font-semibold tracking-widest flex items-center justify-center space-x-2 transition-all"
            >
              <span>Request a Consultation</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <a
              href="tel:5123829100"
              className="flex items-center justify-center space-x-2 text-xs text-white/80 py-2"
            >
              <Phone className="w-3.5 h-3.5 text-[#C5A880]" />
              <span>Call (512) 382-9100</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
