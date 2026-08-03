import React from 'react';
import { Phone, Calendar } from 'lucide-react';

interface MobileStickyCTAProps {
  onRequestConsultation: () => void;
}

export const MobileStickyCTA: React.FC<MobileStickyCTAProps> = ({
  onRequestConsultation,
}) => {
  return (
    <div id="mobile-sticky-bar" className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#171717]/95 backdrop-blur-md border-t border-white/10 p-3 shadow-2xl">
      <div className="grid grid-cols-2 gap-3 max-w-md mx-auto">
        <a
          href="tel:5123829100"
          className="bg-white/10 hover:bg-white/20 text-white py-2.5 px-3 text-xs uppercase font-sans font-semibold tracking-wider flex items-center justify-center space-x-2 transition-colors border border-white/20"
        >
          <Phone className="w-3.5 h-3.5 text-[#C5A880]" />
          <span>Call Us</span>
        </a>

        <button
          id="mobile-sticky-consultation-btn"
          onClick={onRequestConsultation}
          className="bg-[#C5A880] hover:bg-[#A88B63] text-white py-2.5 px-3 text-xs uppercase font-sans font-semibold tracking-wider flex items-center justify-center space-x-2 transition-colors shadow-md"
        >
          <Calendar className="w-3.5 h-3.5" />
          <span>Consultation</span>
        </button>
      </div>
    </div>
  );
};
