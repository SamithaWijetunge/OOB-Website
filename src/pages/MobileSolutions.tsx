import { Navigation } from '@/components/Navigation';
import FloatingContactButton from '@/components/FloatingContactButton';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Truck } from 'lucide-react';
import { Link } from 'react-router-dom';
import Footer from '@/components/Footer';
import mobileGreen from '@/assets/projects/mobile-green-container.jpg';
import mobileBlack from '@/assets/projects/mobile-black-container.jpg';
import mobileCollecting from '@/assets/projects/mobile-collecting-center.jpg';
import mobileField from '@/assets/projects/mobile-field-office.jpg';
import mobileLunch from '@/assets/projects/mobile-lunch-room.jpg';

const projects = [
  {
    title: "Mobile Solution Container",
    image: mobileGreen,
    keywords: ["Portable", "Multi-door", "Functional"],
    description: "Versatile mobile container solution with multiple access points for flexible deployment."
  },
  {
    title: "Mobile Solution Container",
    image: mobileBlack,
    keywords: ["Security", "Compact", "Guard Room"],
    description: "Compact security office and guard room solution for site protection needs."
  },
  {
    title: "Collecting Center for Mega Police",
    image: mobileCollecting,
    keywords: ["Organized", "Storage", "Municipal"],
    description: "Custom collection center designed for efficient organization and municipal operations."
  },
  {
    title: "Field Office",
    image: mobileField,
    keywords: ["Remote", "Professional", "Workspace"],
    description: "Professional field office solution for remote work locations and construction sites."
  },
  {
    title: "Lunch Room",
    image: mobileLunch,
    keywords: ["Employee Welfare", "Dining", "Comfort"],
    description: "Comfortable lunch room facility providing quality break space for workers."
  }
];

const MobileSolutions = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <FloatingContactButton />
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-4 bg-gradient-to-b from-secondary/20 to-background">
        <div className="max-w-7xl mx-auto">
          <Link to="/services" className="inline-flex items-center text-primary hover:text-primary/80 transition-colors mb-8">
            <ArrowLeft className="mr-2 h-5 w-5" />
            Back to Services
          </Link>
          
          <div className="flex items-center gap-4 mb-6">
            <Truck className="h-12 w-12 text-primary" />
            <h1 className="text-5xl lg:text-7xl font-bold">
              Mobile <span className="text-gradient-orange">Solutions</span>
            </h1>
          </div>
          
          <p className="text-xl text-muted-foreground max-w-3xl">
            Portable container spaces that can move with your business needs. From security offices to field facilities, 
            our mobile solutions offer flexibility, quick deployment, and professional functionality wherever you need it.
          </p>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold mb-12 text-center">Our Mobile Solutions Projects</h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <Card key={index} className="group hover:shadow-container transition-all duration-300">
                <div className="relative overflow-hidden rounded-t-xl">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
                </div>
                
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.keywords.map((keyword) => (
                      <span 
                        key={keyword}
                        className="px-3 py-1 bg-primary/10 text-primary text-sm rounded-full"
                      >
                        {keyword}
                      </span>
                    ))}
                  </div>
                  
                  <p className="text-muted-foreground text-sm">
                    {project.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-secondary/20">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">
            Ready for a Mobile Solution?
          </h2>
          <p className="text-xl text-muted-foreground mb-8">
            Let's discuss how our portable containers can meet your mobile workspace needs.
          </p>
          <Link to="/contact">
            <Button size="lg" className="bg-primary hover:bg-primary/90">
              Get Started
            </Button>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default MobileSolutions;
