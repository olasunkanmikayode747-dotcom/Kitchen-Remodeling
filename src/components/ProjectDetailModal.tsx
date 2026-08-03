import React, { useState } from 'react';
import { X, Calendar, Check, Layers, ShieldCheck, MapPin, Clock, DollarSign } from 'lucide-react';
import { Project } from '../types';

interface ProjectDetailModalProps {
  project: Project | null;
  onClose: () => void;
  onRequestConsultation: (projectTitle?: string) => void;
}

export const ProjectDetailModal: React.FC<ProjectDetailModalProps> = ({
  project,
  onClose,
  onRequestConsultation,
}) => {
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  if (!project) return null;

  const currentImg = project.gallery[activeImageIndex] || project.heroImage;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 lg:p-8 animate-fadeIn">
      <div className="bg-[#FAF9F6] border border-[#EFECE6] w-full max-w-5xl max-h-[90vh] overflow-y-auto relative shadow-2xl">
        {/* Close Button */}
        <button
          id="close-project-modal-btn"
          onClick={onClose}
          className="sticky top-4 right-4 ml-auto z-30 p-2.5 bg-[#171717] text-white hover:bg-[#C5A880] transition-colors flex items-center justify-center shadow-lg"
          aria-label="Close Project Modal"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="p-6 sm:p-10 space-y-10">
          {/* Header Info */}
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-3 text-xs font-sans font-semibold tracking-widest uppercase text-[#C5A880]">
              <span>{project.category}</span>
              <span>•</span>
              <span className="flex items-center space-x-1 text-[#6B655F]">
                <MapPin className="w-3.5 h-3.5" />
                <span>{project.location}</span>
              </span>
              <span>•</span>
              <span className="text-[#6B655F]">{project.year}</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#171717]">
              {project.title}
            </h2>

            <p className="text-sm sm:text-base text-[#6B655F] font-sans font-light leading-relaxed">
              {project.shortDescription}
            </p>
          </div>

          {/* Main Gallery Display */}
          <div className="space-y-4">
            <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#171717]">
              <img
                src={currentImg}
                alt={project.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center transition-all duration-500"
              />
            </div>

            {/* Gallery Thumbnails */}
            {project.gallery.length > 1 && (
              <div className="flex items-center space-x-3 overflow-x-auto pb-2">
                {project.gallery.map((img, idx) => (
                  <button
                    key={idx}
                    id={`modal-gallery-thumb-${idx}`}
                    onClick={() => setActiveImageIndex(idx)}
                    className={`relative w-24 aspect-[16/9] shrink-0 overflow-hidden border-2 transition-all ${
                      activeImageIndex === idx
                        ? 'border-[#C5A880] opacity-100'
                        : 'border-transparent opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={img}
                      alt={`Thumbnail ${idx + 1}`}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Detailed Project Story Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-4 border-t border-[#EFECE6]">
            {/* Story & Approach */}
            <div className="md:col-span-2 space-y-6">
              <div>
                <h3 className="font-serif text-2xl font-medium text-[#171717] mb-3">
                  Project Architectural Story
                </h3>
                <p className="text-sm text-[#6B655F] leading-relaxed font-sans font-light">
                  {project.fullDescription}
                </p>
              </div>

              <div>
                <h4 className="font-serif text-xl font-medium text-[#171717] mb-2">
                  Client Goals & Requirements
                </h4>
                <ul className="space-y-2">
                  {project.clientGoals.map((goal, idx) => (
                    <li key={idx} className="flex items-start space-x-2 text-xs sm:text-sm text-[#171717] font-sans">
                      <Check className="w-4 h-4 text-[#C5A880] shrink-0 mt-0.5" />
                      <span>{goal}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-white p-5 border border-[#EFECE6] space-y-3">
                <h4 className="font-serif text-xl font-medium text-[#171717]">
                  Structural Challenge & Engineering Solution
                </h4>
                <div className="text-xs sm:text-sm text-[#6B655F] space-y-2">
                  <p><strong className="text-[#171717]">Challenge:</strong> {project.challenges}</p>
                  <p><strong className="text-[#171717]">Solution:</strong> {project.solution}</p>
                </div>
              </div>
            </div>

            {/* Quick Specs & Materials */}
            <div className="space-y-6">
              <div className="bg-white p-6 border border-[#EFECE6] space-y-4">
                <h4 className="font-sans text-xs uppercase tracking-widest font-semibold text-[#C5A880]">
                  Project Metadata
                </h4>

                <div className="space-y-3 text-xs font-sans">
                  <div className="flex justify-between py-1 border-b border-[#EFECE6]">
                    <span className="text-[#6B655F] flex items-center space-x-1">
                      <Clock className="w-3.5 h-3.5 text-[#C5A880]" />
                      <span>Duration:</span>
                    </span>
                    <span className="font-medium text-[#171717]">{project.duration}</span>
                  </div>

                  <div className="flex justify-between py-1 border-b border-[#EFECE6]">
                    <span className="text-[#6B655F] flex items-center space-x-1">
                      <DollarSign className="w-3.5 h-3.5 text-[#C5A880]" />
                      <span>Investment Tier:</span>
                    </span>
                    <span className="font-medium text-[#171717]">{project.budgetTier}</span>
                  </div>

                  <div className="flex justify-between py-1">
                    <span className="text-[#6B655F] flex items-center space-x-1">
                      <ShieldCheck className="w-3.5 h-3.5 text-[#C5A880]" />
                      <span>Warranty:</span>
                    </span>
                    <span className="font-medium text-[#171717]">5-Year Structural</span>
                  </div>
                </div>
              </div>

              {/* Specified Materials */}
              <div className="bg-white p-6 border border-[#EFECE6] space-y-3">
                <h4 className="font-sans text-xs uppercase tracking-widest font-semibold text-[#C5A880] flex items-center space-x-1">
                  <Layers className="w-3.5 h-3.5" />
                  <span>Key Materials Used</span>
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.materialsUsed.map((mat, idx) => (
                    <span
                      key={idx}
                      className="text-[11px] font-sans bg-[#FAF9F6] border border-[#EFECE6] text-[#171717] px-2.5 py-1"
                    >
                      {mat}
                    </span>
                  ))}
                </div>
              </div>

              {/* Consultation CTA Card */}
              <div className="bg-[#171717] text-white p-6 space-y-4 text-center">
                <h4 className="font-serif text-xl font-medium">
                  Love this style for your home?
                </h4>
                <p className="text-xs text-[#FAF9F6]/80 font-sans font-light">
                  Let’s discuss custom options, layout choices, and material pricing.
                </p>
                <button
                  id="modal-request-consultation-btn"
                  onClick={() => {
                    onClose();
                    onRequestConsultation(project.title);
                  }}
                  className="w-full bg-[#C5A880] hover:bg-[#A88B63] text-white py-3 text-xs uppercase font-sans font-semibold tracking-wider flex items-center justify-center space-x-2 transition-colors"
                >
                  <Calendar className="w-3.5 h-3.5" />
                  <span>Book Similar Consultation</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
