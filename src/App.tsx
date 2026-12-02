import { MotionConfig } from 'framer-motion';
import { LanguageProvider } from '@/i18n/LanguageContext';
import { useLanguage } from '@/i18n/context';
import { ScrollProgressBar } from '@/components/ui/ScrollProgressBar';
import { Navbar } from '@/components/layout/Navbar';
import { HeroSection } from '@/components/sections/HeroSection';
import { CapabilitiesStrip } from '@/components/sections/CapabilitiesStrip';
import { AboutSection } from '@/components/sections/AboutSection';
import { ServicesSection } from '@/components/sections/ServicesSection';
import { WorksSection } from '@/components/sections/WorksSection';
import { ProcessSection } from '@/components/sections/ProcessSection';
import { PricingSection } from '@/components/sections/PricingSection';
import { ContactSection } from '@/components/sections/ContactSection';
import { Footer } from '@/components/layout/Footer';

function AppShell() {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen bg-[#05070B] text-[#F8FAFC]">
      <a href="#main-content" className="skip-link">
        {t.a11y.skipToContent}
      </a>
      <ScrollProgressBar />
      <Navbar />
      <main id="main-content">
        <HeroSection />
        <CapabilitiesStrip />
        <AboutSection />
        <ServicesSection />
        <WorksSection />
        <ProcessSection />
        <PricingSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <LanguageProvider>
        <AppShell />
      </LanguageProvider>
    </MotionConfig>
  );
}
