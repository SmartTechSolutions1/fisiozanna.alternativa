import { AchievementsSection } from './components/AchievementsSection';
import { ContactSection } from './components/ContactSection';
import { ExperienceAndJourneySection } from './components/ExperienceAndJourneySection';
import { FaqSection } from './components/FaqSection';
import { FocusBlocksSection } from './components/FocusBlocksSection';
import { Footer } from './components/Footer';
import { GoogleReviewsWidget } from './components/GoogleReviewsWidget';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ProgramsSection } from './components/ProgramsSection';
import { SocialDock } from './components/SocialDock';
import { TestimonialsAndReviewsSection } from './components/TestimonialsAndReviewsSection';
import { WaveDivider } from './components/WaveDivider';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-[#10214B]">
      <Header />
      <SocialDock />
      <GoogleReviewsWidget />
      <main className="flex-1">
        <HeroSection />
        <WaveDivider topColor="#EAF5FC" bottomColor="#FFFFFF" />
        <FocusBlocksSection />
        <WaveDivider topColor="#FFFFFF" bottomColor="#EAF5FC" flip />
        <AchievementsSection />
        <WaveDivider topColor="#EAF5FC" bottomColor="#F4FAEA" />
        <ProgramsSection />
        <WaveDivider topColor="#F4FAEA" bottomColor="#FFFFFF" flip />
        <ExperienceAndJourneySection />
        <WaveDivider topColor="#FFFFFF" bottomColor="#EAF5FC" />
        <TestimonialsAndReviewsSection />
        <WaveDivider topColor="#EAF5FC" bottomColor="#FFFFFF" flip />
        <FaqSection />
        <WaveDivider topColor="#FFFFFF" bottomColor="#F4FAEA" />
        <ContactSection />
        <WaveDivider topColor="#F4FAEA" bottomColor="#0A1634" flip />
      </main>
      <Footer />
    </div>
  );
}
