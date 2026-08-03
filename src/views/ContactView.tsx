import React, { useState } from 'react';
import { EnquiryForm } from '../components/EnquiryForm';
import { FAQS, SERVICE_AREAS } from '../data/mockData';
import { Phone, Mail, MapPin, Clock, Calendar, ChevronDown, ChevronUp, ShieldCheck } from 'lucide-react';

interface ContactViewProps {
  onRequestBooking: () => void;
}

export const ContactView: React.FC<ContactViewProps> = ({ onRequestBooking }) => {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  return (
    <div id="contact-view" className="pt-24 space-y-0">
      {/* Hero Header */}
      <section id="contact-hero" className="py-20 bg-[#171717] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <div className="text-[11px] font-sans font-semibold uppercase tracking-[0.25em] text-[#C5A880]">
            Get In Touch
          </div>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium">
            Let’s Talk About Your Project
          </h1>
          <p className="text-sm sm:text-base text-[#FAF9F6]/80 font-sans font-light max-w-2xl mx-auto leading-relaxed">
            Tell us a little about your remodeling project and we'll get back to you to discuss the next steps.
          </p>
        </div>
      </section>

      {/* Main Form & Info Grid */}
      <section id="contact-form-section" className="py-20 bg-[#FAF9F6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Left Col: Contact Info & Studio details */}
            <div className="lg:col-span-5 space-y-8">
              <div className="bg-white border border-[#EFECE6] p-8 space-y-6 shadow-xs">
                <h3 className="font-serif text-2xl font-medium text-[#171717]">
                  Austin Design Studio & Office
                </h3>

                <div className="space-y-4 text-xs sm:text-sm font-sans">
                  <div className="flex items-start space-x-3 text-[#171717]">
                    <MapPin className="w-5 h-5 text-[#C5A880] shrink-0 mt-0.5" />
                    <div>
                      <div className="font-semibold">Showroom Address</div>
                      <div className="text-[#6B655F] font-light">
                        3400 Bee Cave Rd, Suite 200<br />Austin, TX 78746
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3 text-[#171717]">
                    <Phone className="w-5 h-5 text-[#C5A880] shrink-0 mt-0.5" />
                    <div>
                      <div className="font-semibold">Direct Phone</div>
                      <a href="tel:5123829100" className="text-[#6B655F] hover:text-[#171717] underline font-light">
                        (512) 382-9100
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3 text-[#171717]">
                    <Mail className="w-5 h-5 text-[#C5A880] shrink-0 mt-0.5" />
                    <div>
                      <div className="font-semibold">Email Enquiries</div>
                      <div className="text-[#6B655F] font-light">
                        inquiries@aetheriabuild.com
                      </div>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3 text-[#171717]">
                    <Clock className="w-5 h-5 text-[#C5A880] shrink-0 mt-0.5" />
                    <div>
                      <div className="font-semibold">Studio Hours</div>
                      <div className="text-[#6B655F] font-light">
                        Monday – Friday: 8:00 AM – 5:30 PM<br />Saturday: By Appointment
                      </div>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-[#EFECE6] space-y-3">
                  <button
                    id="contact-interactive-booking-btn"
                    onClick={onRequestBooking}
                    className="w-full bg-[#171717] hover:bg-[#C5A880] text-white py-3.5 text-xs font-sans font-semibold uppercase tracking-widest flex items-center justify-center space-x-2 transition-colors"
                  >
                    <Calendar className="w-4 h-4" />
                    <span>Instant Online Scheduler</span>
                  </button>

                  <a
                    href="tel:5123829100"
                    className="w-full bg-[#FAF9F6] border border-[#EFECE6] hover:border-[#171717] text-[#171717] py-3 text-xs font-sans font-semibold uppercase tracking-widest flex items-center justify-center space-x-2 transition-colors block text-center"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#C5A880]" />
                    <span>Call Now (512) 382-9100</span>
                  </a>
                </div>
              </div>

              {/* Service Areas */}
              <div className="bg-white border border-[#EFECE6] p-8 space-y-4 shadow-xs">
                <h4 className="font-serif text-xl font-medium text-[#171717]">
                  Primary Service Coverage
                </h4>
                <div className="flex flex-wrap gap-2 text-xs font-sans">
                  {SERVICE_AREAS.map((area, idx) => (
                    <span key={idx} className="bg-[#FAF9F6] border border-[#EFECE6] px-3 py-1 text-[#6B655F]">
                      {area}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Col: Interactive Enquiry Form */}
            <div className="lg:col-span-7">
              <EnquiryForm />
            </div>
          </div>
        </div>
      </section>

      {/* FAQs Section */}
      <section id="contact-faq-section" className="py-20 bg-white border-t border-[#EFECE6]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="text-center space-y-3">
            <div className="text-[11px] font-sans font-semibold uppercase tracking-[0.25em] text-[#C5A880]">
              Clear Answers
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#171717]">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-4">
            {FAQS.map((faq, index) => {
              const isOpen = openFaqIndex === index;
              return (
                <div
                  key={index}
                  className="bg-[#FAF9F6] border border-[#EFECE6] transition-all"
                >
                  <button
                    id={`faq-toggle-${index}`}
                    onClick={() => toggleFaq(index)}
                    className="w-full text-left p-6 flex items-center justify-between focus:outline-hidden"
                  >
                    <span className="font-serif text-xl font-medium text-[#171717]">
                      {faq.question}
                    </span>
                    {isOpen ? (
                      <ChevronUp className="w-5 h-5 text-[#C5A880] shrink-0" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-[#6B655F] shrink-0" />
                    )}
                  </button>

                  {isOpen && (
                    <div className="px-6 pb-6 text-xs sm:text-sm text-[#6B655F] font-sans font-light leading-relaxed border-t border-[#EFECE6] pt-4 animate-fadeIn">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};
