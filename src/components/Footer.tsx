import React from 'react';
import { Phone, Mail, MapPin, Clock, ShieldCheck, Award } from 'lucide-react';
import { PageView } from '../types';

interface FooterProps {
  onNavigate: (page: PageView) => void;
  onRequestConsultation: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onNavigate,
  onRequestConsultation,
}) => {
  return (
    <footer id="main-footer" className="bg-[#171717] text-white pt-16 pb-12 border-t border-white/10 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-10">
          {/* Col 1: Brand & Bio */}
          <div className="lg:col-span-2 space-y-4">
            <div className="cursor-pointer" onClick={() => onNavigate('home')}>
              <span className="block font-serif text-2xl tracking-wider font-semibold text-white">
                AETHERIA
              </span>
              <span className="block text-[10px] tracking-[0.25em] uppercase text-[#C5A880] font-sans">
                Kitchen & Bath Remodeling
              </span>
            </div>

            <p className="text-xs text-[#FAF9F6]/70 leading-relaxed max-w-sm font-light">
              Crafting bespoke luxury kitchens, spa bathrooms, and architectural whole-home remodels built around spatial harmony, material longevity, and master craftsmanship.
            </p>

            <div className="flex items-center space-x-4 pt-2">
              <div className="flex items-center space-x-1.5 text-[11px] text-[#C5A880]">
                <ShieldCheck className="w-4 h-4" />
                <span>Licensed & Insured ($2M)</span>
              </div>
              <div className="flex items-center space-x-1.5 text-[11px] text-[#C5A880]">
                <Award className="w-4 h-4" />
                <span>NKBA & NARI Certified</span>
              </div>
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-sans font-semibold uppercase tracking-widest text-[#C5A880]">
              Navigation
            </h4>
            <ul className="space-y-2 text-xs text-[#FAF9F6]/80 font-light">
              <li>
                <button onClick={() => onNavigate('home')} className="hover:text-[#C5A880] transition-colors">
                  Home
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('about')} className="hover:text-[#C5A880] transition-colors">
                  About Us & Team
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('services')} className="hover:text-[#C5A880] transition-colors">
                  Remodeling Services
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('portfolio')} className="hover:text-[#C5A880] transition-colors">
                  Project Portfolio
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('contact')} className="hover:text-[#C5A880] transition-colors">
                  Contact & Enquiries
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Services */}
          <div className="space-y-3">
            <h4 className="text-xs font-sans font-semibold uppercase tracking-widest text-[#C5A880]">
              Our Expertise
            </h4>
            <ul className="space-y-2 text-xs text-[#FAF9F6]/80 font-light">
              <li>Custom Kitchen Remodeling</li>
              <li>Spa Bathroom Sanctuaries</li>
              <li>Curbless Steam Showers</li>
              <li>Whole-Home Renovations</li>
              <li>Custom Design & Build</li>
              <li>Architectural Cabinetry</li>
            </ul>
          </div>

          {/* Col 4: Contact & Studio Info */}
          <div className="space-y-3">
            <h4 className="text-xs font-sans font-semibold uppercase tracking-widest text-[#C5A880]">
              Austin Design Studio
            </h4>
            <div className="space-y-2.5 text-xs text-[#FAF9F6]/80 font-light">
              <a href="tel:5123829100" className="flex items-center space-x-2 hover:text-[#C5A880] transition-colors">
                <Phone className="w-3.5 h-3.5 text-[#C5A880]" />
                <span>(512) 382-9100</span>
              </a>
              <div className="flex items-center space-x-2">
                <Mail className="w-3.5 h-3.5 text-[#C5A880]" />
                <span>inquiries@aetheriabuild.com</span>
              </div>
              <div className="flex items-start space-x-2">
                <MapPin className="w-3.5 h-3.5 text-[#C5A880] shrink-0 mt-0.5" />
                <span>3400 Bee Cave Rd, Suite 200, Austin TX 78746</span>
              </div>
              <div className="flex items-center space-x-2 text-[11px] text-[#FAF9F6]/60 pt-1">
                <Clock className="w-3.5 h-3.5 text-[#C5A880]" />
                <span>Mon – Fri: 8:00 AM – 5:30 PM</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between text-[11px] text-[#FAF9F6]/60 space-y-4 sm:space-y-0">
          <div>
            © {new Date().getFullYear()} Aetheria Kitchen & Bath Remodeling LLC. All rights reserved.
          </div>
          <div className="flex items-center space-x-6">
            <span className="hover:text-white cursor-pointer transition-colors">Privacy Policy</span>
            <span className="hover:text-white cursor-pointer transition-colors">Terms of Service</span>
            <span className="hover:text-white cursor-pointer transition-colors">Site Map</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
