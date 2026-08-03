import React, { useState } from 'react';
import { X, Calendar as CalendarIcon, Clock, CheckCircle2, User, Phone, Mail, MapPin, ArrowRight, ArrowLeft } from 'lucide-react';
import { ConsultationBooking } from '../types';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialProjectTitle?: string;
}

export const BookingModal: React.FC<BookingModalProps> = ({
  isOpen,
  onClose,
  initialProjectTitle,
}) => {
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [submitted, setSubmitted] = useState(false);

  const [bookingData, setBookingData] = useState<ConsultationBooking>({
    consultationType: 'In-Home Visit',
    date: '2026-08-10',
    timeSlot: '10:00 AM',
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    propertyAddress: '',
    projectScope: 'Kitchen',
    estimatedBudget: '$50,000 – $100,000',
    notes: initialProjectTitle ? `Interested in a style similar to: ${initialProjectTitle}` : '',
  });

  if (!isOpen) return null;

  const handleNextStep = (e: React.FormEvent) => {
    e.preventDefault();
    if (step < 3) {
      setStep((prev) => (prev + 1) as 1 | 2 | 3 | 4);
    } else {
      setSubmitted(true);
    }
  };

  const handleReset = () => {
    setSubmitted(false);
    setStep(1);
    onClose();
  };

  const timeSlots = ['09:00 AM', '11:00 AM', '02:00 PM', '04:00 PM'];
  const dates = [
    { day: 'Mon', date: 'Aug 10', full: '2026-08-10' },
    { day: 'Tue', date: 'Aug 11', full: '2026-08-11' },
    { day: 'Wed', date: 'Aug 12', full: '2026-08-12' },
    { day: 'Thu', date: 'Aug 13', full: '2026-08-13' },
    { day: 'Fri', date: 'Aug 14', full: '2026-08-14' },
    { day: 'Sat', date: 'Aug 15', full: '2026-08-15' },
  ];

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/80 backdrop-blur-md flex items-center justify-center p-4 animate-fadeIn">
      <div className="bg-[#FAF9F6] border border-[#EFECE6] w-full max-w-2xl relative shadow-2xl p-6 sm:p-8">
        {/* Close Button */}
        <button
          id="close-booking-modal-btn"
          onClick={handleReset}
          className="absolute top-4 right-4 p-2 text-[#6B655F] hover:text-[#171717] transition-colors"
          aria-label="Close Booking Modal"
        >
          <X className="w-5 h-5" />
        </button>

        {!submitted ? (
          <div>
            {/* Header */}
            <div className="text-center space-y-2 mb-6">
              <div className="text-[10px] font-sans font-semibold uppercase tracking-[0.25em] text-[#C5A880]">
                Interactive Scheduling
              </div>
              <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#171717]">
                Schedule Your Remodeling Consultation
              </h2>
              <p className="text-xs text-[#6B655F] font-sans">
                Step {step} of 3 — {step === 1 ? 'Select Consultation Format' : step === 2 ? 'Choose Date & Time' : 'Contact & Project Details'}
              </p>
              {/* Progress Indicator */}
              <div className="flex items-center justify-center space-x-2 pt-2">
                {[1, 2, 3].map((i) => (
                  <div
                    key={i}
                    className={`h-1 rounded-full transition-all duration-300 ${
                      i <= step ? 'w-10 bg-[#C5A880]' : 'w-4 bg-[#EFECE6]'
                    }`}
                  />
                ))}
              </div>
            </div>

            <form onSubmit={handleNextStep} className="space-y-6">
              {/* STEP 1: Select Type */}
              {step === 1 && (
                <div className="space-y-4">
                  <label className="block text-xs font-sans font-semibold uppercase tracking-wider text-[#171717]">
                    Choose Consultation Format
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {[
                      {
                        type: 'In-Home Visit',
                        desc: 'Our lead builder & designer assess your current space in person.',
                        icon: MapPin,
                      },
                      {
                        type: 'Showroom Strategy',
                        desc: 'Visit our Austin studio to explore cabinetry & stone samples.',
                        icon: User,
                      },
                      {
                        type: 'Virtual Consultation',
                        desc: 'Initial video call to review floorplans & ballpark estimates.',
                        icon: CalendarIcon,
                      },
                    ].map((item) => {
                      const Icon = item.icon;
                      const isSelected = bookingData.consultationType === item.type;
                      return (
                        <button
                          key={item.type}
                          type="button"
                          id={`consultation-type-${item.type.replace(/\s+/g, '-').toLowerCase()}`}
                          onClick={() =>
                            setBookingData({ ...bookingData, consultationType: item.type as any })
                          }
                          className={`p-4 border text-left transition-all ${
                            isSelected
                              ? 'bg-white border-[#C5A880] shadow-sm ring-1 ring-[#C5A880]'
                              : 'bg-white border-[#EFECE6] hover:border-[#171717]'
                          }`}
                        >
                          <Icon className={`w-5 h-5 mb-2 ${isSelected ? 'text-[#C5A880]' : 'text-[#6B655F]'}`} />
                          <div className="text-xs font-sans font-semibold text-[#171717]">{item.type}</div>
                          <div className="text-[11px] text-[#6B655F] font-light mt-1">{item.desc}</div>
                        </button>
                      );
                    })}
                  </div>

                  <div className="space-y-2 pt-2">
                    <label className="block text-xs font-sans font-semibold uppercase tracking-wider text-[#171717]">
                      Primary Project Interest
                    </label>
                    <select
                      value={bookingData.projectScope}
                      onChange={(e) =>
                        setBookingData({ ...bookingData, projectScope: e.target.value as any })
                      }
                      className="w-full bg-white border border-[#EFECE6] px-4 py-2.5 text-xs font-sans text-[#171717] focus:outline-hidden focus:border-[#C5A880]"
                    >
                      <option value="Kitchen">Kitchen Remodel</option>
                      <option value="Bathroom">Bathroom Remodel</option>
                      <option value="Whole Home">Whole-Home Renovation</option>
                      <option value="Multiple Spaces">Multiple Spaces / Custom Build</option>
                    </select>
                  </div>
                </div>
              )}

              {/* STEP 2: Date & Time */}
              {step === 2 && (
                <div className="space-y-5">
                  <div>
                    <label className="block text-xs font-sans font-semibold uppercase tracking-wider text-[#171717] mb-3">
                      Select Available Date
                    </label>
                    <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                      {dates.map((d) => (
                        <button
                          key={d.full}
                          type="button"
                          id={`date-select-${d.full}`}
                          onClick={() => setBookingData({ ...bookingData, date: d.full })}
                          className={`py-3 px-2 text-center border transition-all ${
                            bookingData.date === d.full
                              ? 'bg-[#171717] text-white border-[#171717]'
                              : 'bg-white text-[#171717] border-[#EFECE6] hover:border-[#171717]'
                          }`}
                        >
                          <div className="text-[10px] uppercase font-sans font-light tracking-wider opacity-80">{d.day}</div>
                          <div className="text-xs font-sans font-semibold">{d.date}</div>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-sans font-semibold uppercase tracking-wider text-[#171717] mb-3">
                      Select Preferred Time Slot
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {timeSlots.map((slot) => (
                        <button
                          key={slot}
                          type="button"
                          id={`time-select-${slot.replace(/\s+/g, '')}`}
                          onClick={() => setBookingData({ ...bookingData, timeSlot: slot })}
                          className={`py-2.5 text-center text-xs font-sans font-medium border transition-all flex items-center justify-center space-x-1 ${
                            bookingData.timeSlot === slot
                              ? 'bg-[#C5A880] text-white border-[#C5A880]'
                              : 'bg-white text-[#171717] border-[#EFECE6] hover:border-[#171717]'
                          }`}
                        >
                          <Clock className="w-3 h-3" />
                          <span>{slot}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="bg-[#EFECE6]/50 p-3 text-xs text-[#6B655F] font-sans flex items-center space-x-2">
                    <CalendarIcon className="w-4 h-4 text-[#C5A880] shrink-0" />
                    <span>
                      Selected Appointment: <strong>{bookingData.consultationType}</strong> on <strong>{bookingData.date}</strong> at <strong>{bookingData.timeSlot}</strong>
                    </span>
                  </div>
                </div>
              )}

              {/* STEP 3: Contact & Property Info */}
              {step === 3 && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-sans text-[#171717] mb-1 font-medium">First Name *</label>
                      <input
                        type="text"
                        required
                        value={bookingData.firstName}
                        onChange={(e) => setBookingData({ ...bookingData, firstName: e.target.value })}
                        placeholder="e.g. Marcus"
                        className="w-full bg-white border border-[#EFECE6] px-3.5 py-2 text-xs font-sans text-[#171717] focus:outline-hidden focus:border-[#C5A880]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-sans text-[#171717] mb-1 font-medium">Last Name *</label>
                      <input
                        type="text"
                        required
                        value={bookingData.lastName}
                        onChange={(e) => setBookingData({ ...bookingData, lastName: e.target.value })}
                        placeholder="e.g. Vance"
                        className="w-full bg-white border border-[#EFECE6] px-3.5 py-2 text-xs font-sans text-[#171717] focus:outline-hidden focus:border-[#C5A880]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-sans text-[#171717] mb-1 font-medium">Email Address *</label>
                      <input
                        type="email"
                        required
                        value={bookingData.email}
                        onChange={(e) => setBookingData({ ...bookingData, email: e.target.value })}
                        placeholder="marcus@example.com"
                        className="w-full bg-white border border-[#EFECE6] px-3.5 py-2 text-xs font-sans text-[#171717] focus:outline-hidden focus:border-[#C5A880]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-sans text-[#171717] mb-1 font-medium">Phone Number *</label>
                      <input
                        type="tel"
                        required
                        value={bookingData.phone}
                        onChange={(e) => setBookingData({ ...bookingData, phone: e.target.value })}
                        placeholder="(512) 555-0199"
                        className="w-full bg-white border border-[#EFECE6] px-3.5 py-2 text-xs font-sans text-[#171717] focus:outline-hidden focus:border-[#C5A880]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-sans text-[#171717] mb-1 font-medium">Property City / Neighborhood *</label>
                    <input
                      type="text"
                      required
                      value={bookingData.propertyAddress}
                      onChange={(e) => setBookingData({ ...bookingData, propertyAddress: e.target.value })}
                      placeholder="e.g. Westlake Hills, Austin TX"
                      className="w-full bg-white border border-[#EFECE6] px-3.5 py-2 text-xs font-sans text-[#171717] focus:outline-hidden focus:border-[#C5A880]"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-sans text-[#171717] mb-1 font-medium">Estimated Investment Tier</label>
                      <select
                        value={bookingData.estimatedBudget}
                        onChange={(e) => setBookingData({ ...bookingData, estimatedBudget: e.target.value })}
                        className="w-full bg-white border border-[#EFECE6] px-3 py-2 text-xs font-sans text-[#171717] focus:outline-hidden focus:border-[#C5A880]"
                      >
                        <option value="Under $35,000">Under $35,000</option>
                        <option value="$35,000 – $50,000">$35,000 – $50,000</option>
                        <option value="$50,000 – $100,000">$50,000 – $100,000</option>
                        <option value="$100,000+">$100,000+</option>
                        <option value="Not Sure Yet">Not Sure Yet</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-sans text-[#171717] mb-1 font-medium">Project Scope Notes</label>
                      <input
                        type="text"
                        value={bookingData.notes}
                        onChange={(e) => setBookingData({ ...bookingData, notes: e.target.value })}
                        placeholder="Briefly describe your goals..."
                        className="w-full bg-white border border-[#EFECE6] px-3.5 py-2 text-xs font-sans text-[#171717] focus:outline-hidden focus:border-[#C5A880]"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Navigation Buttons */}
              <div className="flex items-center justify-between pt-4 border-t border-[#EFECE6]">
                {step > 1 ? (
                  <button
                    type="button"
                    onClick={() => setStep((prev) => (prev - 1) as 1 | 2 | 3)}
                    className="inline-flex items-center space-x-1 text-xs font-sans text-[#6B655F] hover:text-[#171717]"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>Previous Step</span>
                  </button>
                ) : <div />}

                <button
                  type="submit"
                  id="booking-submit-btn"
                  className="bg-[#171717] hover:bg-[#C5A880] text-white px-6 py-3 text-xs uppercase font-sans font-semibold tracking-wider flex items-center space-x-2 transition-colors"
                >
                  <span>{step === 3 ? 'Confirm Consultation Booking' : 'Continue to Next Step'}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </form>
          </div>
        ) : (
          /* Confirmation State */
          <div className="text-center py-8 space-y-6 animate-fadeIn">
            <div className="w-16 h-16 bg-[#C5A880]/10 text-[#C5A880] rounded-full flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <div className="space-y-2">
              <h3 className="font-serif text-3xl font-medium text-[#171717]">
                Consultation Request Received!
              </h3>
              <p className="text-sm text-[#6B655F] font-sans max-w-md mx-auto leading-relaxed">
                Thank you, <strong>{bookingData.firstName}</strong>. We have reserved your <strong>{bookingData.consultationType}</strong> slot on <strong>{bookingData.date}</strong> at <strong>{bookingData.timeSlot}</strong>.
              </p>
            </div>

            <div className="bg-white p-5 border border-[#EFECE6] max-w-md mx-auto text-left text-xs font-sans space-y-2">
              <div className="font-semibold text-[#171717] uppercase tracking-wider text-[11px]">
                Appointment Summary
              </div>
              <p><strong className="text-[#171717]">Type:</strong> {bookingData.consultationType}</p>
              <p><strong className="text-[#171717]">Date & Time:</strong> {bookingData.date} @ {bookingData.timeSlot}</p>
              <p><strong className="text-[#171717]">Contact:</strong> {bookingData.email} | {bookingData.phone}</p>
              <p><strong className="text-[#171717]">Location:</strong> {bookingData.propertyAddress}</p>
            </div>

            <p className="text-xs text-[#6B655F] font-sans">
              Our Senior Designer, Helena Sterling, will email you a calendar invitation and pre-meeting questionnaire within 2 hours.
            </p>

            <button
              id="booking-done-btn"
              onClick={handleReset}
              className="bg-[#171717] text-white px-8 py-3 text-xs uppercase font-sans font-semibold tracking-wider hover:bg-[#C5A880] transition-colors"
            >
              Back to Website
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
