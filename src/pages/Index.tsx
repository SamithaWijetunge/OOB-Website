import { Navigation } from '@/components/Navigation';
import { HeroSection } from '@/components/HeroSection';
import { ServicesSection } from '@/components/ServicesSection';
import { BenefitsSection } from '@/components/BenefitsSection';
import { ContactSection } from '@/components/ContactSection';
import FloatingContactButton from '@/components/FloatingContactButton';
import Footer from '@/components/Footer';
const Index = () => {
  console.log("Index page rendering...");
  return <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      <HeroSection />
      <ServicesSection />
      <BenefitsSection />
      <ContactSection />
      
      <Footer />
      
      {/* Floating Contact Button */}
      <FloatingContactButton />
    </div>;
};
export default Index;