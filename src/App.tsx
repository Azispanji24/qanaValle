import { MotionConfig } from 'framer-motion';
import { LanguageProvider } from '@/i18n/LanguageContext';
import { useLanguage } from '@/i18n/context';
import { CustomCursor } from '@/components/ui/CustomCursor';
import { ScrollProgressBar } from '@/components/ui/ScrollProgressBar';
import { Navbar } from '@/components/layout/Navbar';
import { HeroSection } from '@/components/sections/HeroSection';
import { WorksSection } from '@/components/sections/WorksSection';
import { ServicesSection } from '@/components/sections/ServicesSection';
import { StudioSection } from '@/components/sections/StudioSection';
import { ProcessSection } from '@/components/sections/ProcessSection';
import { PricingSection } from '@/components/sections/PricingSection';
import { ContactSection } from '@/components/sections/ContactSection';
import { Footer } from '@/components/layout/Footer';

function AppShell() {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen bg-[#111111] text-[#F4F0E8]">
      <a href="#main-content" className="skip-link">
        {t.a11y.skipToContent}
      </a>
      <CustomCursor />
      <ScrollProgressBar />
      <Navbar />
      <main id="main-content">
        <HeroSection />
        <WorksSection />
        <ServicesSection />
        <StudioSection />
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
