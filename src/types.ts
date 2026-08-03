export type PageView = 'home' | 'about' | 'services' | 'portfolio' | 'contact';

export interface HeroSlide {
  id: string;
  tag: string;
  headline: string;
  subtitle: string;
  image: string;
  location: string;
  primaryCtaText: string;
  secondaryCtaText: string;
}

export interface ServiceItem {
  id: string;
  slug: 'kitchens' | 'bathrooms' | 'whole-home' | 'design-build';
  title: string;
  shortDescription: string;
  fullDescription: string;
  image: string;
  features: string[];
  materialsIncluded: string[];
  estimatedTimeline: string;
  averageInvestment: string;
  processHighlights: string[];
}

export interface Project {
  id: string;
  title: string;
  category: 'Kitchens' | 'Bathrooms' | 'Whole Home';
  location: string;
  year: string;
  shortDescription: string;
  fullDescription: string;
  heroImage: string;
  gallery: string[];
  beforeImage?: string;
  afterImage?: string;
  clientGoals: string[];
  designApproach: string;
  materialsUsed: string[];
  challenges: string;
  solution: string;
  budgetTier: string;
  duration: string;
}

export interface BeforeAfterPair {
  id: string;
  title: string;
  category: 'Kitchen' | 'Bathroom' | 'Whole House';
  location: string;
  beforeImage: string;
  afterImage: string;
  beforeCaption: string;
  afterCaption: string;
  keyUpgrades: string[];
  investmentRange: string;
  duration: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  clientName: string;
  projectType: string;
  location: string;
  rating: number;
  image?: string;
  verified: boolean;
  year: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  credentials: string;
  bio: string;
  image: string;
  experienceYears: number;
}

export interface BrandPartner {
  name: string;
  category: string;
  logoText: string;
}

export interface ConsultationBooking {
  consultationType: 'In-Home Visit' | 'Showroom Strategy' | 'Virtual Consultation';
  date: string;
  timeSlot: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  propertyAddress: string;
  projectScope: 'Kitchen' | 'Bathroom' | 'Whole Home' | 'Multiple Spaces';
  estimatedBudget: string;
  notes?: string;
}

export interface EnquiryFormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  projectType: string;
  propertyLocation: string;
  estimatedBudget: string;
  desiredStartDate: string;
  notes: string;
  photos: File[];
}
