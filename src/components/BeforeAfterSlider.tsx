import React, { useState, useRef, useCallback } from 'react';
import { ArrowLeftRight, CheckCircle2, Clock, DollarSign, Sparkles } from 'lucide-react';
import { BEFORE_AFTER_PAIRS } from '../data/mockData';

export const BeforeAfterSlider: React.FC = () => {
  const [selectedPairIndex, setSelectedPairIndex] = useState(0);
  const [sliderPosition, setSliderPosition] = useState(50); // percentage 0-100
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const pair = BEFORE_AFTER_PAIRS[selectedPairIndex];

  const handleMove = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    let percentage = (x / rect.width) * 100;
    if (percentage < 0) percentage = 0;
    if (percentage > 100) percentage = 100;
    setSliderPosition(percentage);
  }, []);

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging) return;
    handleMove(e.touches[0].clientX);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    handleMove(e.clientX);
  };

  const handleMouseDown = () => setIsDragging(true);
  const handleMouseUp = () => setIsDragging(false);

  return (
    <section id="before-after-section" className="py-20 bg-[#FAF9F6] border-t border-[#EFECE6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
          <div className="inline-flex items-center space-x-2 text-[11px] font-sans font-semibold uppercase tracking-[0.25em] text-[#C5A880]">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Interactive Transformations</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-medium text-[#171717]">
            From Outdated to Exceptional
          </h2>
          <p className="text-sm sm:text-base text-[#6B655F] font-sans font-light leading-relaxed">
            See how thoughtful design, quality materials, and expert craftsmanship can completely transform a space. Drag the handle horizontally to compare.
          </p>

          {/* Selector Tabs for multiple pairs */}
          <div className="flex flex-wrap justify-center gap-3 pt-4">
            {BEFORE_AFTER_PAIRS.map((item, idx) => (
              <button
                key={item.id}
                id={`ba-tab-${idx}`}
                onClick={() => {
                  setSelectedPairIndex(idx);
                  setSliderPosition(50);
                }}
                className={`text-xs font-sans font-medium uppercase tracking-wider px-5 py-2.5 transition-all border ${
                  selectedPairIndex === idx
                    ? 'bg-[#171717] text-white border-[#171717]'
                    : 'bg-white text-[#6B655F] border-[#EFECE6] hover:border-[#171717]'
                }`}
              >
                {item.title}
              </button>
            ))}
          </div>
        </div>

        {/* Interactive Slider Canvas */}
        <div className="bg-white border border-[#EFECE6] p-4 sm:p-6 shadow-xs max-w-5xl mx-auto">
          <div
            ref={containerRef}
            onMouseDown={handleMouseDown}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
            onMouseMove={handleMouseMove}
            onTouchStart={() => setIsDragging(true)}
            onTouchEnd={() => setIsDragging(false)}
            onTouchMove={handleTouchMove}
            className="relative w-full aspect-[16/9] overflow-hidden select-none cursor-ew-resize rounded-none group"
          >
            {/* After Image (Full Base) */}
            <img
              src={pair.afterImage}
              alt={`After: ${pair.title}`}
              referrerPolicy="no-referrer"
              className="absolute inset-0 w-full h-full object-cover object-center"
            />
            {/* After Label */}
            <div className="absolute top-4 right-4 bg-[#171717]/80 text-white text-[11px] uppercase tracking-widest font-sans font-semibold px-3 py-1.5 backdrop-blur-md z-10">
              REMODELED RESULT
            </div>

            {/* Before Image (Clipped overlay) */}
            <div
              className="absolute inset-y-0 left-0 overflow-hidden z-10"
              style={{ width: `${sliderPosition}%` }}
            >
              <img
                src={pair.beforeImage}
                alt={`Before: ${pair.title}`}
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full object-cover object-center max-w-none"
                style={{
                  width: containerRef.current ? `${containerRef.current.offsetWidth}px` : '100%',
                  height: '100%',
                }}
              />
              {/* Before Label */}
              <div className="absolute top-4 left-4 bg-black/80 text-white text-[11px] uppercase tracking-widest font-sans font-semibold px-3 py-1.5 backdrop-blur-md">
                ORIGINAL SPACE
              </div>
            </div>

            {/* Draggable Split Handle Divider Line */}
            <div
              className="absolute top-0 bottom-0 z-20 w-0.5 bg-white shadow-[0_0_10px_rgba(0,0,0,0.5)]"
              style={{ left: `${sliderPosition}%` }}
            >
              <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-white text-[#171717] shadow-lg flex items-center justify-center border border-[#EFECE6] transition-transform group-hover:scale-110">
                <ArrowLeftRight className="w-5 h-5 text-[#171717]" />
              </div>
            </div>
          </div>

          {/* Transformation Details Panel */}
          <div className="mt-8 pt-6 border-t border-[#EFECE6] grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
            <div className="space-y-2 md:col-span-2">
              <div className="text-xs uppercase tracking-widest text-[#C5A880] font-sans font-semibold">
                Key Transformation Highlights
              </div>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                {pair.keyUpgrades.map((upgrade, idx) => (
                  <li key={idx} className="flex items-start space-x-2 text-xs text-[#171717] font-sans">
                    <CheckCircle2 className="w-4 h-4 text-[#C5A880] shrink-0 mt-0.5" />
                    <span>{upgrade}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-[#FAF9F6] p-4 border border-[#EFECE6] space-y-3 flex flex-col justify-center">
              <div className="flex items-center justify-between text-xs font-sans text-[#6B655F]">
                <span className="flex items-center space-x-1">
                  <Clock className="w-3.5 h-3.5 text-[#C5A880]" />
                  <span>Construction Duration:</span>
                </span>
                <span className="font-semibold text-[#171717]">{pair.duration}</span>
              </div>
              <div className="flex items-center justify-between text-xs font-sans text-[#6B655F]">
                <span className="flex items-center space-x-1">
                  <DollarSign className="w-3.5 h-3.5 text-[#C5A880]" />
                  <span>Investment Level:</span>
                </span>
                <span className="font-semibold text-[#171717]">{pair.investmentRange}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
