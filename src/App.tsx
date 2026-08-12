import React from 'react';
import { SiteProvider, useSite } from './context/SiteContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { TrustBanner } from './components/TrustBanner';
import { WhyLearnRussian } from './components/WhyLearnRussian';
import { FormationsSection } from './components/FormationsSection';
import { ServicesSection } from './components/ServicesSection';
import { StudyAbroadSection } from './components/StudyAbroadSection';
import { RegistrationSection } from './components/RegistrationSection';
import { MethodSection } from './components/MethodSection';
import { CultureSection } from './components/CultureSection';
import { BlogSection } from './components/BlogSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { StatsSection } from './components/StatsSection';
import { ScheduleAndPricingSection } from './components/ScheduleAndPricingSection';
import { ContactSection } from './components/ContactSection';
import { AboutSection } from './components/AboutSection';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { QRCodeModal } from './components/QRCodeModal';
import { AdminPanel } from './components/AdminPanel';
import { InteractiveRegistrationModal } from './components/InteractiveRegistrationModal';
import { LegalPagesModal } from './components/LegalPagesModal';

const AppContent: React.FC = () => {
  const { activePage } = useSite();

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 font-['Plus_Jakarta_Sans',sans-serif]">
      {/* Main Navbar */}
      <Navbar />

      {/* Dynamic Main Body Content */}
      <main className="flex-grow">
        {activePage === 'home' && (
          <>
            <HeroSection />
            <TrustBanner />
            <WhyLearnRussian />
            <FormationsSection />
            <ServicesSection />
            <StudyAbroadSection />
            <MethodSection />
            <CultureSection />
            <BlogSection />
            <TestimonialsSection />
            <StatsSection />
            <ScheduleAndPricingSection />
            <RegistrationSection />
            <ContactSection />
          </>
        )}

        {activePage === 'about' && (
          <>
            <AboutSection />
            <TrustBanner />
            <MethodSection />
            <ContactSection />
          </>
        )}

        {(activePage === 'formations' || activePage === 'courses') && (
          <>
            <FormationsSection />
            <ScheduleAndPricingSection />
            <RegistrationSection />
          </>
        )}

        {activePage === 'studies' && (
          <>
            <StudyAbroadSection />
            <FormationsSection />
            <ContactSection />
          </>
        )}

        {activePage === 'services' && (
          <>
            <ServicesSection />
            <ContactSection />
          </>
        )}

        {activePage === 'culture' && (
          <>
            <CultureSection />
            <AboutSection />
          </>
        )}

        {activePage === 'news' && (
          <>
            <BlogSection />
          </>
        )}

        {activePage === 'registration' && (
          <>
            <RegistrationSection />
            <ScheduleAndPricingSection />
          </>
        )}

        {activePage === 'contact' && (
          <>
            <ContactSection />
          </>
        )}
      </main>

      {/* Footer */}
      <Footer />

      {/* Floating WhatsApp Action Button */}
      <FloatingWhatsApp />

      {/* Modals & Drawers */}
      <QRCodeModal />
      <AdminPanel />
      <InteractiveRegistrationModal />
      <LegalPagesModal />
    </div>
  );
};

export default function App() {
  return (
    <SiteProvider>
      <AppContent />
    </SiteProvider>
  );
}
