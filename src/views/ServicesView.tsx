import React from 'react';
import { SERVICES } from '../data/mockData';
import { PageView } from '../types';
import { Check, Calendar, ArrowRight, ShieldCheck, Clock, DollarSign, Layers } from 'lucide-react';

interface ServicesViewProps {
  onNavigate: (page: PageView) => void;
  onRequestConsultation: (scope?: string) => void;
}

export const ServicesView: React.FC<ServicesViewProps> = ({
  onNavigate,
  onRequestConsultation,
}) => {
  return (
    <div id="services-view" className="pt-24 space-y-0">
      {/* Hero Section */}
      <section id="services-hero" className="py-20 bg-[#171717] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <div className="text-[11px] font-sans font-semibold uppercase tracking-[0.25em] text-[#C5A880]">
            Our Architectural Expertise
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium">
            Remodeling Designed Around You
          </h1>
          <p className="text-sm sm:text-base text-[#FAF9F6]/80 font-sans font-light max-w-2xl mx-auto leading-relaxed">
            From bespoke custom kitchen joinery to curbless limestone spa bathrooms, we deliver turnkey remodeling solutions built with uncompromised precision.
          </p>
        </div>
      </section>

      {/* Detailed Services Breakdown */}
      <section id="services-list" className="py-20 bg-[#FAF9F6] space-y-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24">
          {SERVICES.map((service, index) => {
            const isEven = index % 2 === 0;
            return (
              <div
                key={service.id}
                id={`service-detail-${service.slug}`}
                className={`grid grid-cols-1 lg:grid-cols-12 gap-12 items-center ${
                  isEven ? '' : 'lg:flex-row-reverse'
                }`}
              >
                {/* Service Image */}
                <div className={`lg:col-span-6 ${isEven ? 'lg:order-1' : 'lg:order-2'}`}>
                  <div className="aspect-[4/3] overflow-hidden bg-stone-200 border border-[#EFECE6] shadow-xl relative group">
                    <img
                      src={service.image}
                      alt={service.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute bottom-4 left-4 bg-[#171717]/90 text-white p-4 backdrop-blur-md max-w-xs border border-white/10">
                      <div className="text-[10px] uppercase font-sans font-semibold text-[#C5A880]">
                        Project Estimates
                      </div>
                      <div className="text-xs font-sans mt-1">
                        Timeline: <strong>{service.estimatedTimeline}</strong>
                      </div>
                      <div className="text-xs font-sans">
                        Investment: <strong>{service.averageInvestment}</strong>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Service Copy & Features */}
                <div className={`lg:col-span-6 space-y-6 ${isEven ? 'lg:order-2' : 'lg:order-1'}`}>
                  <div className="space-y-2">
                    <div className="text-[11px] font-sans font-semibold uppercase tracking-[0.25em] text-[#C5A880]">
                      Service Category 0{index + 1}
                    </div>
                    <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#171717]">
                      {service.title}
                    </h2>
                  </div>

                  <p className="text-xs sm:text-sm text-[#6B655F] font-sans font-light leading-relaxed">
                    {service.fullDescription}
                  </p>

                  <div className="space-y-3">
                    <h3 className="text-xs font-sans font-semibold uppercase tracking-wider text-[#171717] flex items-center space-x-1">
                      <Layers className="w-3.5 h-3.5 text-[#C5A880]" />
                      <span>Included Architectural Features</span>
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {service.features.map((feat, idx) => (
                        <div key={idx} className="flex items-start space-x-2 text-xs font-sans text-[#171717]">
                          <Check className="w-4 h-4 text-[#C5A880] shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Materials & Process Highlights */}
                  <div className="bg-white p-5 border border-[#EFECE6] space-y-3">
                    <div className="text-xs font-sans font-semibold text-[#171717] uppercase tracking-wider">
                      Turnkey Material Sourcing
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {service.materialsIncluded.map((mat, idx) => (
                        <span key={idx} className="text-[11px] font-sans bg-[#FAF9F6] border border-[#EFECE6] text-[#6B655F] px-2.5 py-1">
                          {mat}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-2">
                    <button
                      id={`start-project-btn-${service.slug}`}
                      onClick={() => onRequestConsultation(service.title)}
                      className="bg-[#171717] hover:bg-[#C5A880] text-white px-7 py-3.5 text-xs font-sans font-semibold uppercase tracking-widest transition-colors shadow-sm inline-flex items-center space-x-2"
                    >
                      <Calendar className="w-4 h-4" />
                      <span>Start Your {service.title.split(' ')[0]} Project</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section id="services-bottom-cta" className="py-20 bg-[#171717] text-white text-center">
        <div className="max-w-3xl mx-auto px-4 space-y-6">
          <h2 className="font-serif text-4xl font-medium">
            Have a Custom Scope or Specialty Space?
          </h2>
          <p className="text-xs sm:text-sm text-[#FAF9F6]/80 font-sans font-light leading-relaxed">
            We handle sculleries, outdoor kitchens, wine cellars, and primary suite additions. Speak directly with our lead builder.
          </p>
          <button
            id="services-cta-consult-btn"
            onClick={() => onRequestConsultation('Custom Scope')}
            className="bg-[#C5A880] hover:bg-[#A88B63] text-white px-8 py-4 text-xs font-sans font-semibold uppercase tracking-widest transition-colors shadow-lg"
          >
            Request a Consultation
          </button>
        </div>
      </section>
    </div>
  );
};
