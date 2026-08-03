import React, { useState } from 'react';
import { PROJECTS } from '../data/mockData';
import { Project } from '../types';
import { MapPin, Calendar, Clock, ArrowRight, Filter } from 'lucide-react';

interface PortfolioViewProps {
  onSelectProject: (project: Project) => void;
  onRequestConsultation: () => void;
}

export const PortfolioView: React.FC<PortfolioViewProps> = ({
  onSelectProject,
  onRequestConsultation,
}) => {
  const [activeCategory, setActiveCategory] = useState<'All' | 'Kitchens' | 'Bathrooms' | 'Whole Home'>('All');

  const filteredProjects = PROJECTS.filter(
    (p) => activeCategory === 'All' || p.category === activeCategory
  );

  return (
    <div id="portfolio-view" className="pt-24 space-y-0">
      {/* Hero */}
      <section id="portfolio-hero" className="py-20 bg-[#171717] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <div className="text-[11px] font-sans font-semibold uppercase tracking-[0.25em] text-[#C5A880]">
            Selected Works
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium">
            Remodeling Portfolio
          </h1>
          <p className="text-sm sm:text-base text-[#FAF9F6]/80 font-sans font-light max-w-2xl mx-auto leading-relaxed">
            An editorial showcase of completed luxury kitchens, spa master bathrooms, and whole-home architectural renovations.
          </p>
        </div>
      </section>

      {/* Main Filter & Gallery */}
      <section id="portfolio-grid-section" className="py-20 bg-[#FAF9F6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-3 border-b border-[#EFECE6] pb-8">
            <span className="text-xs font-sans text-[#6B655F] uppercase tracking-wider flex items-center space-x-1 mr-2 hidden sm:flex">
              <Filter className="w-3.5 h-3.5 text-[#C5A880]" />
              <span>Filter:</span>
            </span>

            {(['All', 'Kitchens', 'Bathrooms', 'Whole Home'] as const).map((cat) => (
              <button
                key={cat}
                id={`portfolio-filter-${cat.replace(/\s+/g, '-').toLowerCase()}`}
                onClick={() => setActiveCategory(cat)}
                className={`text-xs font-sans uppercase tracking-widest px-6 py-2.5 transition-all border ${
                  activeCategory === cat
                    ? 'bg-[#171717] text-white border-[#171717]'
                    : 'bg-white text-[#6B655F] border-[#EFECE6] hover:border-[#171717]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Editorial Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                onClick={() => onSelectProject(project)}
                className="group cursor-pointer bg-white border border-[#EFECE6] overflow-hidden hover:border-[#C5A880] transition-all duration-300 shadow-xs hover:shadow-2xl flex flex-col justify-between"
              >
                <div>
                  <div className="relative aspect-[4/3] overflow-hidden bg-stone-200">
                    <img
                      src={project.heroImage}
                      alt={project.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute top-4 left-4 bg-[#171717]/85 backdrop-blur-md text-white text-[10px] uppercase font-sans font-semibold px-3 py-1 tracking-widest">
                      {project.category}
                    </div>
                  </div>

                  <div className="p-6 space-y-3">
                    <div className="flex items-center space-x-2 text-[11px] font-sans text-[#6B655F]">
                      <MapPin className="w-3.5 h-3.5 text-[#C5A880]" />
                      <span>{project.location}</span>
                    </div>

                    <h3 className="font-serif text-2xl font-medium text-[#171717] group-hover:text-[#C5A880] transition-colors">
                      {project.title}
                    </h3>

                    <p className="text-xs text-[#6B655F] font-sans font-light leading-relaxed line-clamp-3">
                      {project.shortDescription}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-2 border-t border-[#FAF9F6] flex items-center justify-between text-xs font-sans font-semibold text-[#171717]">
                  <span className="group-hover:text-[#C5A880] transition-colors uppercase tracking-wider">
                    View Case Study →
                  </span>
                  <span className="text-[#6B655F] font-light flex items-center space-x-1">
                    <Clock className="w-3 h-3 text-[#C5A880]" />
                    <span>{project.duration}</span>
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* End Callout Banner */}
          <div className="bg-white border border-[#EFECE6] p-8 sm:p-12 text-center space-y-6 max-w-4xl mx-auto shadow-xs mt-16">
            <h3 className="font-serif text-3xl font-medium text-[#171717]">
              Thinking About Your Own Remodel?
            </h3>
            <p className="text-sm text-[#6B655F] font-sans font-light max-w-xl mx-auto leading-relaxed">
              Every home project begins with a conversation. Share your ideas with our design architects and builders.
            </p>
            <button
              id="portfolio-end-cta-btn"
              onClick={onRequestConsultation}
              className="bg-[#171717] hover:bg-[#C5A880] text-white px-8 py-4 text-xs font-sans font-semibold uppercase tracking-widest transition-colors shadow-md inline-flex items-center space-x-2"
            >
              <Calendar className="w-4 h-4" />
              <span>Request a Consultation</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
