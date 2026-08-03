import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { MobileStickyCTA } from './components/MobileStickyCTA';
import { ProjectDetailModal } from './components/ProjectDetailModal';
import { BookingModal } from './components/BookingModal';

import { HomeView } from './views/HomeView';
import { AboutView } from './views/AboutView';
import { ServicesView } from './views/ServicesView';
import { PortfolioView } from './views/PortfolioView';
import { ContactView } from './views/ContactView';

import { PageView, Project } from './types';

export default function App() {
  const [activePage, setActivePage] = useState<PageView>('home');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [bookingProjectTitle, setBookingProjectTitle] = useState<string | undefined>(undefined);

  const handleOpenConsultation = (projectTitle?: string) => {
    setBookingProjectTitle(projectTitle);
    setIsBookingOpen(true);
  };

  const handleCloseConsultation = () => {
    setIsBookingOpen(false);
    setBookingProjectTitle(undefined);
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#171717] flex flex-col justify-between selection:bg-[#C5A880]/20 selection:text-[#171717] pb-16 md:pb-0">
      {/* Sticky Header */}
      <Navbar
        activePage={activePage}
        setActivePage={setActivePage}
        onRequestConsultation={() => handleOpenConsultation()}
      />

      {/* Main Page View Routing */}
      <main className="grow">
        {activePage === 'home' && (
          <HomeView
            onNavigate={setActivePage}
            onSelectProject={setSelectedProject}
            onRequestConsultation={() => handleOpenConsultation()}
          />
        )}

        {activePage === 'about' && (
          <AboutView
            onNavigate={setActivePage}
            onRequestConsultation={() => handleOpenConsultation()}
          />
        )}

        {activePage === 'services' && (
          <ServicesView
            onNavigate={setActivePage}
            onRequestConsultation={(scope) => handleOpenConsultation(scope)}
          />
        )}

        {activePage === 'portfolio' && (
          <PortfolioView
            onSelectProject={setSelectedProject}
            onRequestConsultation={() => handleOpenConsultation()}
          />
        )}

        {activePage === 'contact' && (
          <ContactView
            onRequestBooking={() => handleOpenConsultation()}
          />
        )}
      </main>

      {/* Architectural Footer */}
      <Footer
        onNavigate={setActivePage}
        onRequestConsultation={() => handleOpenConsultation()}
      />

      {/* Mobile Bottom Sticky Bar */}
      <MobileStickyCTA
        onRequestConsultation={() => handleOpenConsultation()}
      />

      {/* Interactive Project Case Study Detail Modal */}
      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onRequestConsultation={(title) => handleOpenConsultation(title)}
      />

      {/* Step-by-Step Consultation Booking Modal */}
      <BookingModal
        isOpen={isBookingOpen}
        onClose={handleCloseConsultation}
        initialProjectTitle={bookingProjectTitle}
      />
    </div>
  );
}
