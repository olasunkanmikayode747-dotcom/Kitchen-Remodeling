import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Calendar, ArrowUpRight } from 'lucide-react';
import { HERO_SLIDES } from '../data/mockData';
import { PageView } from '../types';

interface HeroSliderProps {
  onNavigate: (page: PageView) => void;
  onRequestConsultation: () => void;
}

export const HeroSlider: React.FC<HeroSliderProps> = ({
  onNavigate,
  onRequestConsultation,
}) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 7000);
    return () => clearInterval(timer);
  }, []);

  const handlePrev = () => {
    setCurrentSlide((prev) => (prev === 0 ? HERO_SLIDES.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  const slide = HERO_SLIDES[currentSlide];

  return (
    <section id="hero-section" className="relative w-full h-[90vh] min-h-[640px] max-h-[920px] bg-[#171717] text-white overflow-hidden">
      {/* Background Slides */}
      {HERO_SLIDES.map((item, index) => (
        <div
          key={item.id}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === currentSlide ? 'opacity-100 z-10' : 'opacity-0 z-0'
          }`}
        >
          <img
            src={item.image}
            alt={item.headline}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center scale-105 transition-transform duration-10000 ease-out transform"
          />
          {/* Subtle architectural gradient overlays */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/30" />
        </div>
      ))}

      {/* Hero Content Box */}
      <div className="relative z-20 max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex flex-col justify-end pb-20 md:pb-28">
        <div className="max-w-2xl space-y-5 animate-fadeIn">
          {/* Tagline Badge */}
          <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-md px-3.5 py-1.5 border border-white/20 text-[11px] font-sans font-semibold tracking-[0.2em] uppercase text-[#C5A880]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C5A880]" />
            <span>{slide.tag}</span>
          </div>

          {/* Main Headline */}
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl tracking-tight leading-[1.1] font-medium text-white">
            {slide.headline}
          </h1>

          {/* Subtitle */}
          <p className="text-sm sm:text-base md:text-lg text-[#FAF9F6]/85 font-sans font-light leading-relaxed max-w-xl">
            {slide.subtitle}
          </p>

          {/* Call to Actions */}
          <div className="pt-3 flex flex-wrap items-center gap-4">
            <button
              id={`hero-primary-cta-${currentSlide}`}
              onClick={onRequestConsultation}
              className="inline-flex items-center space-x-2 bg-[#C5A880] hover:bg-[#A88B63] text-white px-7 py-3.5 text-xs font-sans font-semibold uppercase tracking-widest transition-all shadow-lg hover:shadow-xl"
            >
              <Calendar className="w-4 h-4" />
              <span>{slide.primaryCtaText}</span>
            </button>

            <button
              id="hero-secondary-cta"
              onClick={() => onNavigate('portfolio')}
              className="inline-flex items-center space-x-2 bg-transparent hover:bg-white/10 text-white border border-white/40 hover:border-white px-6 py-3.5 text-xs font-sans font-semibold uppercase tracking-widest transition-all"
            >
              <span>{slide.secondaryCtaText}</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Slide Navigation & Indicators (Bottom Right) */}
      <div className="absolute bottom-8 right-4 sm:right-8 z-30 flex items-center space-x-6 bg-black/40 backdrop-blur-md px-4 py-2.5 border border-white/10">
        {/* Slide Counter */}
        <span className="text-xs font-sans tracking-widest text-white/80">
          <span className="text-[#C5A880] font-semibold">0{currentSlide + 1}</span> / 0{HERO_SLIDES.length}
        </span>

        {/* Ticks */}
        <div className="flex items-center space-x-2">
          {HERO_SLIDES.map((_, idx) => (
            <button
              key={idx}
              id={`hero-slide-indicator-${idx}`}
              onClick={() => setCurrentSlide(idx)}
              aria-label={`Go to slide ${idx + 1}`}
              className={`h-1 transition-all duration-300 ${
                idx === currentSlide ? 'w-8 bg-[#C5A880]' : 'w-2 bg-white/40 hover:bg-white/80'
              }`}
            />
          ))}
        </div>

        {/* Arrow Buttons */}
        <div className="flex items-center space-x-1 border-l border-white/20 pl-4">
          <button
            id="hero-prev-btn"
            onClick={handlePrev}
            aria-label="Previous Slide"
            className="p-1.5 text-white/80 hover:text-white hover:bg-white/10 transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            id="hero-next-btn"
            onClick={handleNext}
            aria-label="Next Slide"
            className="p-1.5 text-white/80 hover:text-white hover:bg-white/10 transition-colors"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
};
