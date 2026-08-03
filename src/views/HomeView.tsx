import React, { useState } from 'react';
import { HeroSlider } from '../components/HeroSlider';
import { BeforeAfterSlider } from '../components/BeforeAfterSlider';
import { PartnerLogosSection } from '../components/PartnerLogos';
import { 
  TRUST_STATS, 
  SERVICES, 
  PROJECTS, 
  TESTIMONIALS, 
  BRAND_PARTNERS, 
  SERVICE_AREAS 
} from '../data/mockData';
import { PageView, Project } from '../types';
import { 
  ArrowRight, 
  CheckCircle2, 
  Star, 
  Award, 
  Phone, 
  Calendar, 
  MapPin, 
  ShieldCheck, 
  Clock, 
  Sparkles,
  ChevronRight
} from 'lucide-react';

interface HomeViewProps {
  onNavigate: (page: PageView) => void;
  onSelectProject: (project: Project) => void;
  onRequestConsultation: () => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  onNavigate,
  onSelectProject,
  onRequestConsultation,
}) => {
  const [portfolioCategory, setPortfolioCategory] = useState<'All' | 'Kitchens' | 'Bathrooms' | 'Whole Home'>('All');

  const filteredProjects = PROJECTS.filter(
    (p) => portfolioCategory === 'All' || p.category === portfolioCategory
  );

  return (
    <div id="home-view" className="space-y-0">
      {/* 1. Hero Slider */}
      <HeroSlider onNavigate={onNavigate} onRequestConsultation={onRequestConsultation} />

      {/* 2. Trust / Credibility Section */}
      <section id="trust-section" className="bg-[#171717] text-white py-10 border-y border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-6 text-center divide-y md:divide-y-0 md:divide-x divide-white/10">
            {TRUST_STATS.map((stat, idx) => (
              <div key={idx} className={`space-y-1 ${idx > 0 ? 'pt-4 md:pt-0' : ''}`}>
                <div className="font-serif text-2xl sm:text-3xl lg:text-4xl font-medium text-[#C5A880]">
                  {stat.value}
                </div>
                <div className="text-[11px] font-sans uppercase tracking-widest text-[#FAF9F6]/75 font-light">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. About Preview Section */}
      <section id="about-preview-section" className="py-20 bg-[#FAF9F6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Image Side */}
            <div className="relative">
              <div className="aspect-[4/3] overflow-hidden bg-stone-200 border border-[#EFECE6] shadow-lg">
                <img
                  src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80"
                  alt="Aetheria Design & Build Team at Work"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Decorative Accent Card */}
              <div className="absolute -bottom-6 -right-6 bg-[#171717] text-white p-6 max-w-xs hidden sm:block border border-[#C5A880]/30 shadow-xl">
                <div className="flex items-center space-x-3">
                  <Award className="w-8 h-8 text-[#C5A880] shrink-0" />
                  <div className="text-xs font-sans">
                    <span className="block font-semibold text-white">Austin’s Premier Remodeler</span>
                    <span className="text-[#FAF9F6]/70">5-Star Rated for 16 Consecutive Years</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Content Side */}
            <div className="space-y-6">
              <div className="inline-flex items-center space-x-2 text-[11px] font-sans font-semibold uppercase tracking-[0.25em] text-[#C5A880]">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Our Philosophy</span>
              </div>

              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-[#171717] leading-tight">
                Remodeling With Intention
              </h2>

              <p className="text-sm sm:text-base text-[#6B655F] font-sans font-light leading-relaxed">
                We believe true craftsmanship is built on thoughtful space planning, uncompromised material standards, and zero shortcuts. Whether transforming a compartmentalized kitchen into an open culinary hub or turning an outdated bath into a spa sanctuary, we design spaces that harmonize with how you live.
              </p>

              <div className="space-y-3 pt-2">
                {[
                  'Single point of accountability from architectural concept to final detail',
                  'Dedicated daily on-site site supervision & dust-free isolation protocols',
                  'Guaranteed fixed-price proposal before construction begins',
                  '5-Year comprehensive structural and workmanship warranty',
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start space-x-3 text-xs sm:text-sm font-sans text-[#171717]">
                    <CheckCircle2 className="w-4 h-4 text-[#C5A880] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <div className="pt-4">
                <button
                  id="about-preview-more-btn"
                  onClick={() => onNavigate('about')}
                  className="inline-flex items-center space-x-2 bg-[#171717] hover:bg-[#C5A880] text-white px-6 py-3.5 text-xs font-sans font-semibold uppercase tracking-widest transition-colors shadow-sm"
                >
                  <span>More About Us</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Services Preview */}
      <section id="services-preview-section" className="py-20 bg-white border-t border-[#EFECE6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <div className="text-[11px] font-sans font-semibold uppercase tracking-[0.25em] text-[#C5A880]">
                Tailored Solutions
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#171717]">
                Remodeling Services Designed Around You
              </h2>
              <p className="text-sm text-[#6B655F] font-sans font-light">
                Every space we build balances architectural elegance, durable materials, and everyday functional ease.
              </p>
            </div>

            <button
              id="view-all-services-btn"
              onClick={() => onNavigate('services')}
              className="inline-flex items-center space-x-2 text-xs font-sans font-semibold uppercase tracking-wider text-[#171717] hover:text-[#C5A880] transition-colors self-start md:self-end"
            >
              <span>Explore All Services</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Services Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {SERVICES.map((service) => (
              <div
                key={service.id}
                className="group bg-[#FAF9F6] border border-[#EFECE6] overflow-hidden flex flex-col justify-between hover:border-[#C5A880] transition-all duration-300 hover:shadow-lg"
              >
                <div>
                  <div className="aspect-[4/3] overflow-hidden bg-stone-200 relative">
                    <img
                      src={service.image}
                      alt={service.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute top-3 left-3 bg-black/70 backdrop-blur-md text-[#C5A880] text-[10px] font-sans uppercase font-semibold px-2.5 py-1 tracking-wider">
                      {service.estimatedTimeline}
                    </div>
                  </div>

                  <div className="p-6 space-y-3">
                    <h3 className="font-serif text-2xl font-medium text-[#171717]">
                      {service.title}
                    </h3>
                    <p className="text-xs text-[#6B655F] font-sans font-light leading-relaxed">
                      {service.shortDescription}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-2">
                  <button
                    id={`service-card-learn-more-${service.slug}`}
                    onClick={() => onNavigate('services')}
                    className="inline-flex items-center space-x-1.5 text-xs font-sans font-semibold text-[#171717] group-hover:text-[#C5A880] transition-colors uppercase tracking-wider"
                  >
                    <span>Learn More</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Featured Portfolio Section */}
      <section id="portfolio-preview-section" className="py-20 bg-[#FAF9F6] border-t border-[#EFECE6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <div className="text-[11px] font-sans font-semibold uppercase tracking-[0.25em] text-[#C5A880]">
              Architectural Showcase
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#171717]">
              Featured Projects
            </h2>
            <p className="text-sm text-[#6B655F] font-sans font-light">
              Explore our recent kitchen, bathroom, and whole-home transformations in Austin’s premier neighborhoods.
            </p>

            {/* Filter Tabs */}
            <div className="flex flex-wrap justify-center gap-2 pt-4">
              {(['All', 'Kitchens', 'Bathrooms', 'Whole Home'] as const).map((cat) => (
                <button
                  key={cat}
                  id={`home-portfolio-filter-${cat.replace(/\s+/g, '-').toLowerCase()}`}
                  onClick={() => setPortfolioCategory(cat)}
                  className={`text-xs font-sans uppercase tracking-widest px-5 py-2 transition-all border ${
                    portfolioCategory === cat
                      ? 'bg-[#171717] text-white border-[#171717]'
                      : 'bg-white text-[#6B655F] border-[#EFECE6] hover:border-[#171717]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Project Cards Editorial Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                onClick={() => onSelectProject(project)}
                className="group cursor-pointer bg-white border border-[#EFECE6] overflow-hidden hover:border-[#C5A880] transition-all shadow-xs hover:shadow-xl"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-stone-200">
                  <img
                    src={project.heroImage}
                    alt={project.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute top-4 left-4 bg-[#171717]/80 backdrop-blur-md text-white text-[10px] uppercase font-sans font-semibold px-3 py-1 tracking-widest">
                    {project.category}
                  </div>
                  <div className="absolute top-4 right-4 bg-white/90 text-[#171717] text-[10px] uppercase font-sans font-semibold px-3 py-1 tracking-widest">
                    {project.location}
                  </div>
                </div>

                <div className="p-6 space-y-3">
                  <h3 className="font-serif text-2xl font-medium text-[#171717] group-hover:text-[#C5A880] transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-xs text-[#6B655F] font-sans font-light leading-relaxed line-clamp-2">
                    {project.shortDescription}
                  </p>

                  <div className="pt-2 flex items-center justify-between text-xs font-sans font-semibold text-[#171717]">
                    <span className="uppercase tracking-wider">View Project Case Study →</span>
                    <span className="text-[#C5A880] font-normal">{project.duration}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center pt-4">
            <button
              id="home-view-all-portfolio-btn"
              onClick={() => onNavigate('portfolio')}
              className="inline-flex items-center space-x-2 bg-transparent hover:bg-[#171717] text-[#171717] hover:text-white border border-[#171717] px-8 py-3.5 text-xs font-sans font-semibold uppercase tracking-widest transition-all"
            >
              <span>View All Projects</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* 6. Interactive Before & After Section */}
      <BeforeAfterSlider />

      {/* 7. Remodeling Process (4 Steps) */}
      <section id="process-section" className="py-20 bg-white border-t border-[#EFECE6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <div className="text-[11px] font-sans font-semibold uppercase tracking-[0.25em] text-[#C5A880]">
              Predictable & Organized
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#171717]">
              Our 4-Step Remodeling Experience
            </h2>
            <p className="text-sm text-[#6B655F] font-sans font-light">
              How we guide your project seamlessly from initial consultation to final inspection.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              {
                num: '01',
                title: 'Consultation',
                desc: 'We visit your space, listen to your functional pain points, assess layout feasibility, and define your realistic budget parameters.',
              },
              {
                num: '02',
                title: 'Design & Selection',
                desc: 'Develop 3D floorplans, material moodboards, custom cabinetry specs, and provide a fixed-price contract before demo.',
              },
              {
                num: '03',
                title: 'Precision Build',
                desc: 'Our master craftsmen handle dust containment, plumbing, electrical, tile setting, and daily site cleanup under lead supervision.',
              },
              {
                num: '04',
                title: 'Enjoy & Warranty',
                desc: 'Final detail walkthrough, deep clean, operation demonstration, and activation of our 5-Year Structural Warranty.',
              },
            ].map((step, idx) => (
              <div
                key={idx}
                className="bg-[#FAF9F6] border border-[#EFECE6] p-6 space-y-4 relative hover:border-[#C5A880] transition-colors"
              >
                <div className="font-serif text-4xl font-light text-[#C5A880]">
                  {step.num}
                </div>
                <h3 className="font-serif text-2xl font-medium text-[#171717]">
                  {step.title}
                </h3>
                <p className="text-xs text-[#6B655F] font-sans font-light leading-relaxed">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Partner / Brand Logos */}
      <PartnerLogosSection />

      {/* 9. Testimonials */}
      <section id="testimonials-section" className="py-20 bg-white border-t border-[#EFECE6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <div className="text-[11px] font-sans font-semibold uppercase tracking-[0.25em] text-[#C5A880]">
              Client Testimonials
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#171717]">
              Words From Our Homeowners
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((t) => (
              <div
                key={t.id}
                className="bg-[#FAF9F6] border border-[#EFECE6] p-8 space-y-6 flex flex-col justify-between"
              >
                <div className="space-y-4">
                  {/* Stars */}
                  <div className="flex items-center space-x-1 text-[#C5A880]">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>

                  {/* Quote */}
                  <p className="text-xs sm:text-sm text-[#171717] font-sans font-light italic leading-relaxed">
                    “{t.quote}”
                  </p>
                </div>

                <div className="pt-4 border-t border-[#EFECE6] flex items-center justify-between text-xs font-sans">
                  <div>
                    <div className="font-semibold text-[#171717]">{t.clientName}</div>
                    <div className="text-[#6B655F] text-[11px]">{t.projectType} • {t.location}</div>
                  </div>
                  {t.verified && (
                    <span className="text-[10px] bg-[#C5A880]/15 text-[#C5A880] uppercase font-semibold px-2 py-0.5">
                      Verified Client
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. Service Area Section */}
      <section id="service-area-section" className="py-16 bg-[#FAF9F6] border-t border-[#EFECE6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#171717] text-white p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div className="space-y-4">
              <div className="text-xs font-sans font-semibold uppercase tracking-[0.2em] text-[#C5A880]">
                Local Expertise
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium">
                Proudly Serving Homeowners Across Greater Austin & Hill Country
              </h2>
              <p className="text-xs sm:text-sm text-[#FAF9F6]/80 font-sans font-light leading-relaxed">
                We specialize in luxury remodeling throughout Austin’s premier neighborhoods, complying with all local architectural review guidelines, historical board requirements, and municipal building permits.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs font-sans">
              {SERVICE_AREAS.map((area, idx) => (
                <div key={idx} className="flex items-center space-x-2 bg-white/10 p-3 border border-white/10">
                  <MapPin className="w-3.5 h-3.5 text-[#C5A880] shrink-0" />
                  <span>{area}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 11. Final Homepage Banner CTA */}
      <section id="final-cta-section" className="relative py-24 bg-[#171717] text-white overflow-hidden">
        <div className="absolute inset-0 opacity-25">
          <img
            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80"
            alt="Remodeled Kitchen Background"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center space-y-6">
          <div className="inline-flex items-center space-x-2 text-[11px] font-sans font-semibold uppercase tracking-[0.25em] text-[#C5A880] bg-black/40 backdrop-blur-md px-3.5 py-1 border border-white/20">
            Start Your Transformation
          </div>

          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium leading-tight">
            Ready to Transform Your Space?
          </h2>

          <p className="text-sm sm:text-base text-[#FAF9F6]/85 font-sans font-light max-w-2xl mx-auto leading-relaxed">
            Tell us about your kitchen or bathroom project. Schedule an in-home consultation or strategy call with our lead builders today.
          </p>

          <div className="flex flex-wrap justify-center items-center gap-4 pt-4">
            <button
              id="final-cta-request-btn"
              onClick={onRequestConsultation}
              className="bg-[#C5A880] hover:bg-[#A88B63] text-white px-8 py-4 text-xs font-sans font-semibold uppercase tracking-widest transition-all shadow-lg flex items-center space-x-2"
            >
              <Calendar className="w-4 h-4" />
              <span>Request a Consultation</span>
            </button>

            <a
              href="tel:5123829100"
              className="bg-transparent hover:bg-white/10 text-white border border-white/40 hover:border-white px-8 py-4 text-xs font-sans font-semibold uppercase tracking-widest transition-all flex items-center space-x-2"
            >
              <Phone className="w-4 h-4 text-[#C5A880]" />
              <span>Call (512) 382-9100</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
