import React, { useState } from 'react';
import { Upload, X, CheckCircle2, Image as ImageIcon, Phone, Mail, Clock, MapPin } from 'lucide-react';

interface EnquiryFormProps {
  onSuccess?: () => void;
  compact?: boolean;
}

export const EnquiryForm: React.FC<EnquiryFormProps> = ({ compact = false }) => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    projectType: 'Kitchen Remodeling',
    propertyLocation: '',
    estimatedBudget: '$50,000–$100,000',
    desiredStartDate: 'Within 1-2 Months',
    message: '',
  });

  const [uploadedFiles, setUploadedFiles] = useState<{ name: string; url: string }[]>([]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const newFiles = Array.from(e.target.files).map((file: File) => ({
        name: file.name,
        url: URL.createObjectURL(file),
      }));
      setUploadedFiles((prev) => [...prev, ...newFiles]);
    }
  };

  const removeFile = (index: number) => {
    setUploadedFiles((prev) => prev.filter((_, idx) => idx !== index));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="bg-white border border-[#EFECE6] p-8 sm:p-12 text-center space-y-6 shadow-xs animate-fadeIn">
        <div className="w-16 h-16 bg-[#C5A880]/15 text-[#C5A880] rounded-full flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-10 h-10" />
        </div>
        <h3 className="font-serif text-3xl font-medium text-[#171717]">
          Thank You for Reaching Out
        </h3>
        <p className="text-sm text-[#6B655F] font-sans max-w-lg mx-auto leading-relaxed">
          We have received your remodeling enquiry for <strong>{formData.projectType}</strong>. A member of our design team will review your project details and contact you within 24 business hours to schedule your initial consultation.
        </p>
        <div className="bg-[#FAF9F6] p-4 border border-[#EFECE6] max-w-sm mx-auto text-xs text-[#6B655F]">
          Prefer immediate assistance? Call us directly at <a href="tel:5123829100" className="text-[#171717] font-semibold underline">(512) 382-9100</a>.
        </div>
        <button
          onClick={() => {
            setSubmitted(false);
            setUploadedFiles([]);
          }}
          className="text-xs font-sans font-semibold uppercase tracking-widest text-[#C5A880] hover:text-[#171717] underline pt-2"
        >
          Submit Another Request
        </button>
      </div>
    );
  }

  return (
    <form id="enquiry-form" onSubmit={handleSubmit} className="bg-white border border-[#EFECE6] p-6 sm:p-10 shadow-xs space-y-6">
      <div className="border-b border-[#EFECE6] pb-4">
        <h3 className="font-serif text-2xl sm:text-3xl font-medium text-[#171717]">
          Request a Consultation
        </h3>
        <p className="text-xs text-[#6B655F] font-sans mt-1">
          Tell us about your remodeling vision. We reply promptly with advice and scheduling availability.
        </p>
      </div>

      {/* Name Fields */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-sans font-medium text-[#171717] mb-1">
            First Name <span className="text-[#C5A880]">*</span>
          </label>
          <input
            type="text"
            required
            value={formData.firstName}
            onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
            placeholder="Jane"
            className="w-full bg-[#FAF9F6] border border-[#EFECE6] px-4 py-2.5 text-xs font-sans text-[#171717] focus:outline-hidden focus:border-[#C5A880] transition-colors"
          />
        </div>
        <div>
          <label className="block text-xs font-sans font-medium text-[#171717] mb-1">
            Last Name <span className="text-[#C5A880]">*</span>
          </label>
          <input
            type="text"
            required
            value={formData.lastName}
            onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
            placeholder="Smith"
            className="w-full bg-[#FAF9F6] border border-[#EFECE6] px-4 py-2.5 text-xs font-sans text-[#171717] focus:outline-hidden focus:border-[#C5A880] transition-colors"
          />
        </div>
      </div>

      {/* Contact Info */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-sans font-medium text-[#171717] mb-1">
            Email Address <span className="text-[#C5A880]">*</span>
          </label>
          <input
            type="email"
            required
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            placeholder="jane.smith@example.com"
            className="w-full bg-[#FAF9F6] border border-[#EFECE6] px-4 py-2.5 text-xs font-sans text-[#171717] focus:outline-hidden focus:border-[#C5A880] transition-colors"
          />
        </div>
        <div>
          <label className="block text-xs font-sans font-medium text-[#171717] mb-1">
            Phone Number <span className="text-[#C5A880]">*</span>
          </label>
          <input
            type="tel"
            required
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            placeholder="(512) 555-0199"
            className="w-full bg-[#FAF9F6] border border-[#EFECE6] px-4 py-2.5 text-xs font-sans text-[#171717] focus:outline-hidden focus:border-[#C5A880] transition-colors"
          />
        </div>
      </div>

      {/* Project Type & Location */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-sans font-medium text-[#171717] mb-1">
            Project Type <span className="text-[#C5A880]">*</span>
          </label>
          <select
            value={formData.projectType}
            onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
            className="w-full bg-[#FAF9F6] border border-[#EFECE6] px-4 py-2.5 text-xs font-sans text-[#171717] focus:outline-hidden focus:border-[#C5A880] transition-colors"
          >
            <option value="Kitchen Remodeling">Kitchen Remodeling</option>
            <option value="Bathroom Remodeling">Bathroom Remodeling</option>
            <option value="Whole Home Renovation">Whole Home Renovation</option>
            <option value="Custom Design & Build">Custom Design & Build</option>
            <option value="Other / Addition">Other / Addition</option>
          </select>
        </div>
        <div>
          <label className="block text-xs font-sans font-medium text-[#171717] mb-1">
            Property Location / Neighborhood <span className="text-[#C5A880]">*</span>
          </label>
          <input
            type="text"
            required
            value={formData.propertyLocation}
            onChange={(e) => setFormData({ ...formData, propertyLocation: e.target.value })}
            placeholder="e.g. Westlake Hills, Austin"
            className="w-full bg-[#FAF9F6] border border-[#EFECE6] px-4 py-2.5 text-xs font-sans text-[#171717] focus:outline-hidden focus:border-[#C5A880] transition-colors"
          />
        </div>
      </div>

      {/* Budget & Desired Start Date */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-sans font-medium text-[#171717] mb-1">
            Estimated Project Budget
          </label>
          <select
            value={formData.estimatedBudget}
            onChange={(e) => setFormData({ ...formData, estimatedBudget: e.target.value })}
            className="w-full bg-[#FAF9F6] border border-[#EFECE6] px-4 py-2.5 text-xs font-sans text-[#171717] focus:outline-hidden focus:border-[#C5A880] transition-colors"
          >
            <option value="Under $25,000">Under $25,000</option>
            <option value="$25,000–$50,000">$25,000–$50,000</option>
            <option value="$50,000–$100,000">$50,000–$100,000</option>
            <option value="$100,000+">$100,000+</option>
            <option value="Not Sure">Not Sure</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-sans font-medium text-[#171717] mb-1">
            Desired Start Date
          </label>
          <select
            value={formData.desiredStartDate}
            onChange={(e) => setFormData({ ...formData, desiredStartDate: e.target.value })}
            className="w-full bg-[#FAF9F6] border border-[#EFECE6] px-4 py-2.5 text-xs font-sans text-[#171717] focus:outline-hidden focus:border-[#C5A880] transition-colors"
          >
            <option value="Immediately / Asap">Immediately / ASAP</option>
            <option value="Within 1-2 Months">Within 1-2 Months</option>
            <option value="3-6 Months Out">3-6 Months Out</option>
            <option value="Planning Phase">Planning Phase</option>
          </select>
        </div>
      </div>

      {/* Tell Us About Your Project */}
      <div>
        <label className="block text-xs font-sans font-medium text-[#171717] mb-1">
          Tell Us About Your Space & Goals
        </label>
        <textarea
          rows={compact ? 3 : 4}
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          placeholder="Share your ideas, layout challenges, preferred materials, or specific questions..."
          className="w-full bg-[#FAF9F6] border border-[#EFECE6] p-4 text-xs font-sans text-[#171717] focus:outline-hidden focus:border-[#C5A880] transition-colors"
        />
      </div>

      {/* Optional Photo Upload Dropzone */}
      <div className="space-y-2">
        <label className="block text-xs font-sans font-medium text-[#171717]">
          Upload Current Space Photos (Optional)
        </label>
        <div className="relative border-2 border-dashed border-[#EFECE6] bg-[#FAF9F6] p-4 text-center hover:border-[#C5A880] transition-colors cursor-pointer">
          <input
            type="file"
            multiple
            accept="image/*"
            onChange={handleFileChange}
            className="absolute inset-0 opacity-0 cursor-pointer w-full h-full"
          />
          <div className="flex flex-col items-center space-y-1">
            <Upload className="w-5 h-5 text-[#C5A880]" />
            <span className="text-xs font-sans font-medium text-[#171717]">
              Click to select or drag & drop photos of your kitchen/bathroom
            </span>
            <span className="text-[10px] text-[#6B655F]">
              JPG, PNG, WEBP (Max 10MB per image)
            </span>
          </div>
        </div>

        {/* Uploaded File Previews */}
        {uploadedFiles.length > 0 && (
          <div className="flex flex-wrap gap-2 pt-2">
            {uploadedFiles.map((file, idx) => (
              <div
                key={idx}
                className="flex items-center space-x-2 bg-white border border-[#EFECE6] px-3 py-1.5 text-xs text-[#171717] rounded-none"
              >
                <ImageIcon className="w-3.5 h-3.5 text-[#C5A880]" />
                <span className="max-w-[120px] truncate">{file.name}</span>
                <button
                  type="button"
                  onClick={() => removeFile(idx)}
                  className="text-[#6B655F] hover:text-red-600 transition-colors"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        id="submit-enquiry-form-btn"
        className="w-full bg-[#171717] hover:bg-[#C5A880] text-white py-4 text-xs font-sans font-semibold uppercase tracking-widest transition-all shadow-md"
      >
        Request My Consultation
      </button>

      <p className="text-[11px] text-center text-[#6B655F] font-sans">
        🔒 We respect your privacy. Your information is strictly used for project communication.
      </p>
    </form>
  );
};
