import React from 'react';
import { TEAM_MEMBERS, FAQS } from '../data/mockData';
import { PageView } from '../types';
import { PartnerLogosSection } from '../components/PartnerLogos';
import { Award, ShieldCheck, CheckCircle2, Calendar, ArrowRight, Sparkles, Users, Hammer } from 'lucide-react';

interface AboutViewProps {
  onNavigate: (page: PageView) => void;
  onRequestConsultation: () => void;
}

export const AboutView: React.FC<AboutViewProps> = ({
  onNavigate,
  onRequestConsultation,
}) => {
  return (
    <div id="about-view" className="pt-24 space-y-0">
      {/* 1. Hero Section */}
      <section id="about-hero" className="relative py-20 bg-[#171717] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <div className="text-[11px] font-sans font-semibold uppercase tracking-[0.25em] text-[#C5A880]">
              About Aetheria
            </div>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium leading-tight">
              Craftsmanship You Can See. Confidence You Can Feel.
            </h1>
            <p className="text-sm sm:text-base text-[#FAF9F6]/80 font-sans font-light leading-relaxed">
              Founded on the principle that home remodeling should be an inspiring, predictable journey defined by spatial beauty and master construction.
            </p>
          </div>
        </div>
      </section>

      {/* Hero Image Strip */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 relative z-10">
        <div className="aspect-[21/9] w-full overflow-hidden bg-stone-200 border border-[#EFECE6] shadow-2xl">
          <img
            src="https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1600&q=80"
            alt="Aetheria Craftsmen Studio"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* 2. Company Story */}
      <section id="about-story" className="py-20 bg-[#FAF9F6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="space-y-6">
              <div className="text-[11px] font-sans font-semibold uppercase tracking-[0.25em] text-[#C5A880]">
                Our Origin & Philosophy
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#171717]">
                Eliminating Friction in Luxury Remodeling
              </h2>
              <div className="space-y-4 text-xs sm:text-sm text-[#6B655F] font-sans font-light leading-relaxed">
                <p>
                  Aetheria was established in 2010 by Julian Vance after observing a systemic flaw in traditional residential construction: the disconnect between interior designers and general contractors. Too often, homeowners were left managing budget discrepancies and conflicting timelines.
                </p>
                <p>
                  We built Aetheria as a single integrated studio where interior architecture, material procurement, engineering, and master carpentry operate under one roof. This guarantees that every design concept is buildable, every budget is respected, and every detail is executed flawlessly.
                </p>
              </div>

              <div className="pt-2 flex items-center space-x-6 text-xs font-sans text-[#171717]">
                <div>
                  <span className="block font-serif text-3xl text-[#C5A880] font-semibold">16+</span>
                  <span className="text-[#6B655F]">Years Operating</span>
                </div>
                <div className="h-8 w-px bg-[#EFECE6]" />
                <div>
                  <span className="block font-serif text-3xl text-[#C5A880] font-semibold">280+</span>
                  <span className="text-[#6B655F]">Completed Homes</span>
                </div>
                <div className="h-8 w-px bg-[#EFECE6]" />
                <div>
                  <span className="block font-serif text-3xl text-[#C5A880] font-semibold">100%</span>
                  <span className="text-[#6B655F]">Fixed-Price Contracts</span>
                </div>
              </div>
            </div>

            <div className="bg-white p-8 border border-[#EFECE6] space-y-6 shadow-xs">
              <h3 className="font-serif text-2xl font-medium text-[#171717]">
                What Sets Aetheria Apart
              </h3>
              <ul className="space-y-4">
                {[
                  {
                    title: 'Turnkey Design & Build Integration',
                    desc: 'No separate designer fees or contractor finger-pointing. One cohesive team manages your project from spatial concept to final cleaning.',
                  },
                  {
                    title: 'Dust-Free Jobsite Protection',
                    desc: 'We treat your home with immense respect. Zipper containment doors, floor armor, and negative air filtration keep dust out of your living quarters.',
                  },
                  {
                    title: 'Direct Digital Portal Progress',
                    desc: 'Receive daily log updates, schedule timelines, site photos, and material delivery tracking via your personal client dashboard.',
                  },
                ].map((item, idx) => (
                  <li key={idx} className="space-y-1">
                    <div className="font-sans text-sm font-semibold text-[#171717] flex items-center space-x-2">
                      <CheckCircle2 className="w-4 h-4 text-[#C5A880]" />
                      <span>{item.title}</span>
                    </div>
                    <p className="text-xs text-[#6B655F] font-sans font-light pl-6">
                      {item.desc}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Core Values */}
      <section id="about-values" className="py-20 bg-white border-t border-[#EFECE6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <div className="text-[11px] font-sans font-semibold uppercase tracking-[0.25em] text-[#C5A880]">
              Guiding Principles
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#171717]">
              Our Core Values
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              {
                title: 'Uncompromised Craftsmanship',
                desc: 'We measure success in millimeter tolerances, tight mitered tile joints, and seamless custom cabinet reveals.',
              },
              {
                title: 'Radical Transparency',
                desc: 'Fixed-price proposals with itemized material costs. You will never encounter hidden surprise invoices.',
              },
              {
                title: 'Attention to Detail',
                desc: 'From electrical outlet placement to grain-matching white oak panels, every element is considered.',
              },
              {
                title: 'Client-Focused Service',
                desc: 'We respect your daily routine, communicate proactively, and ensure complete peace of mind throughout construction.',
              },
            ].map((value, idx) => (
              <div key={idx} className="bg-[#FAF9F6] border border-[#EFECE6] p-6 space-y-3">
                <div className="w-8 h-8 bg-[#C5A880]/15 text-[#C5A880] rounded-none flex items-center justify-center font-serif text-lg font-semibold">
                  0{idx + 1}
                </div>
                <h3 className="font-serif text-xl font-medium text-[#171717]">
                  {value.title}
                </h3>
                <p className="text-xs text-[#6B655F] font-sans font-light leading-relaxed">
                  {value.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Leadership & Craftsmen Team */}
      <section id="about-team" className="py-20 bg-[#FAF9F6] border-t border-[#EFECE6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <div className="text-[11px] font-sans font-semibold uppercase tracking-[0.25em] text-[#C5A880]">
              Meet Our Leadership
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#171717]">
              The People Behind the Craft
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TEAM_MEMBERS.map((member) => (
              <div key={member.id} className="bg-white border border-[#EFECE6] overflow-hidden space-y-4 p-6 text-center hover:border-[#C5A880] transition-colors">
                <div className="w-32 h-32 rounded-full overflow-hidden mx-auto border-2 border-[#C5A880]">
                  <img
                    src={member.image}
                    alt={member.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="space-y-1">
                  <h3 className="font-serif text-2xl font-medium text-[#171717]">
                    {member.name}
                  </h3>
                  <div className="text-xs font-sans font-semibold text-[#C5A880] uppercase tracking-wider">
                    {member.role}
                  </div>
                  <div className="text-[11px] font-sans text-[#6B655F]">
                    {member.credentials}
                  </div>
                </div>
                <p className="text-xs text-[#6B655F] font-sans font-light leading-relaxed">
                  {member.bio}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Credentials & Accreditation */}
      <section id="about-credentials" className="py-16 bg-white border-t border-[#EFECE6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#171717] text-white p-8 sm:p-12 text-center space-y-8">
            <h3 className="font-serif text-3xl font-medium">
              Licensing, Insurance & Professional Associations
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-xs font-sans">
              <div className="p-4 bg-white/10 border border-white/10 space-y-2">
                <ShieldCheck className="w-6 h-6 text-[#C5A880] mx-auto" />
                <div className="font-semibold text-white">General Contractor</div>
                <div className="text-[#FAF9F6]/70 text-[11px]">Texas Licensed #GC-89420</div>
              </div>
              <div className="p-4 bg-white/10 border border-white/10 space-y-2">
                <ShieldCheck className="w-6 h-6 text-[#C5A880] mx-auto" />
                <div className="font-semibold text-white">General Liability</div>
                <div className="text-[#FAF9F6]/70 text-[11px]">$2,000,000 Full Coverage</div>
              </div>
              <div className="p-4 bg-white/10 border border-white/10 space-y-2">
                <Award className="w-6 h-6 text-[#C5A880] mx-auto" />
                <div className="font-semibold text-white">NKBA Member</div>
                <div className="text-[#FAF9F6]/70 text-[11px]">National Kitchen & Bath Assoc.</div>
              </div>
              <div className="p-4 bg-white/10 border border-white/10 space-y-2">
                <Award className="w-6 h-6 text-[#C5A880] mx-auto" />
                <div className="font-semibold text-white">NARI Master Remodeler</div>
                <div className="text-[#FAF9F6]/70 text-[11px]">Certified Remodeling Industry</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Partner Brands */}
      <PartnerLogosSection
        title="Our Manufacturing Partners"
        subtitle="We partner directly with leading luxury manufacturers to guarantee full warranty coverage and priority procurement."
      />

      {/* 6. CTA Section */}
      <section id="about-cta" className="py-20 bg-[#FAF9F6] border-t border-[#EFECE6]">
        <div className="max-w-4xl mx-auto px-4 text-center space-y-6">
          <h2 className="font-serif text-4xl sm:text-5xl font-medium text-[#171717]">
            Let’s Talk About Your Project
          </h2>
          <p className="text-sm text-[#6B655F] font-sans font-light max-w-xl mx-auto leading-relaxed">
            Schedule a complimentary consultation with Julian Vance and our design team to explore layout options, budgets, and timelines.
          </p>
          <button
            id="about-cta-btn"
            onClick={onRequestConsultation}
            className="bg-[#171717] hover:bg-[#C5A880] text-white px-8 py-4 text-xs font-sans font-semibold uppercase tracking-widest transition-colors shadow-lg inline-flex items-center space-x-2"
          >
            <Calendar className="w-4 h-4" />
            <span>Request a Consultation</span>
          </button>
        </div>
      </section>
    </div>
  );
};
