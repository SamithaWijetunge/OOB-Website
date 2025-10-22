import { Navigation } from '@/components/Navigation';
import { ServicesSection } from '@/components/ServicesSection';
import { BenefitsSection } from '@/components/BenefitsSection';
import Footer from '@/components/Footer';
const Services = () => {
  return <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      
      <main className="pt-16">
        {/* Hero Section for Services */}
        

        <ServicesSection />
        <BenefitsSection />
        
        {/* Process Section */}
        <section className="py-20 bg-secondary/5">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold mb-4">Our Process</h2>
              <p className="text-xl text-muted-foreground">Simple steps to your dream container space</p>
            </div>
            
            <div className="grid md:grid-cols-4 gap-8">
              {[{
              step: "01",
              title: "Consultation",
              description: "We discuss your vision, requirements, and budget to create the perfect plan."
            }, {
              step: "02",
              title: "Design",
              description: "Our team creates detailed 3D designs and architectural plans for your approval."
            }, {
              step: "03",
              title: "Construction",
              description: "Professional fabrication and construction using high-quality materials."
            }, {
              step: "04",
              title: "Delivery",
              description: "Installation and final setup at your location with full quality assurance."
            }].map((process, index) => <div key={index} className="text-center group">
                  <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-orange text-white flex items-center justify-center text-xl font-bold group-hover:scale-110 transition-transform">
                    {process.step}
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{process.title}</h3>
                  <p className="text-muted-foreground">{process.description}</p>
                </div>)}
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>;
};
export default Services;