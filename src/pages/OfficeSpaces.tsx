import { Navigation } from '@/components/Navigation';
import FloatingContactButton from '@/components/FloatingContactButton';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Building2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import Footer from '@/components/Footer';
import califolinkOffice1 from '@/assets/projects/califolink-office-1.jpg';
import califolinkOffice2 from '@/assets/projects/califolink-office-2.jpg';
import califolinkOffice3 from '@/assets/projects/califolink-office-3.jpg';
import containerOffice1 from '@/assets/projects/container-office-1.jpg';
import containerOffice2 from '@/assets/projects/container-office-2.jpg';
import containerOffice3 from '@/assets/projects/container-office-3.jpg';
import multiLevelOffice1 from '@/assets/projects/multi-level-office-1.jpg';
import multiLevelOffice2 from '@/assets/projects/multi-level-office-2.jpg';
import multiLevelOffice3 from '@/assets/projects/multi-level-office-3.jpg';
import multiLevelOffice4 from '@/assets/projects/multi-level-office-4.jpg';
import multiLevelOffice5 from '@/assets/projects/multi-level-office-5.jpg';
import { useState } from 'react';

const projects = [
  {
    title: "Califolink Office Kaduwela",
    images: [califolinkOffice1, califolinkOffice2, califolinkOffice3],
    keywords: ["Professional", "Modern", "Multi-level"],
    description: "Contemporary office space with conference facilities, workstations, and modern amenities for professional business operations."
  },
  {
    title: "Container Conversion Modern Office",
    images: [containerOffice1, containerOffice2, containerOffice3],
    keywords: ["Container Conversion", "Industrial Modern", "Sustainable Design"],
    description: "Innovative container-to-office transformation featuring industrial aesthetics with modern interiors, exposed container structure, and contemporary workspace design."
  },
  {
    title: "Modular Container Office Site",
    images: [multiLevelOffice1],
    keywords: ["Site Office", "Modular", "AC Equipped"],
    description: "Practical container site office with air conditioning and modern amenities, ideal for construction sites and temporary workspaces."
  },
  {
    title: "Premium Interior Office Space",
    images: [multiLevelOffice2],
    keywords: ["Luxury Interior", "Wood Flooring", "Spacious"],
    description: "High-end container office featuring premium wood flooring, modern ceiling panels, and spacious open-plan layout for professional environments."
  },
  {
    title: "Green Multi-Story Container Office",
    images: [multiLevelOffice3],
    keywords: ["Two-Story", "Eco-Friendly", "Multi-Unit"],
    description: "Eye-catching green container office complex with multi-level design, external stairs, and covered roofing for expanded workspace capacity."
  },
  {
    title: "Container Office with Elevated Walkway",
    images: [multiLevelOffice4],
    keywords: ["Skylight Design", "Wood Ceiling", "Modern Corridor"],
    description: "Sophisticated container office featuring elevated walkways, natural skylights, wood ceiling finishes, and industrial-modern aesthetic."
  },
  {
    title: "Container Washroom Facilities",
    images: [multiLevelOffice5],
    keywords: ["Washroom Units", "Sanitation", "Portable"],
    description: "Purpose-built container washroom facilities with proper ventilation, modern fittings, and clean design for office complexes and events."
  }
];

const OfficeSpaces = () => {
  const [selectedImages, setSelectedImages] = useState<{ [key: number]: number }>({});

  const handleImageClick = (projectIndex: number) => {
    setSelectedImages(prev => ({
      ...prev,
      [projectIndex]: ((prev[projectIndex] || 0) + 1) % projects[projectIndex].images.length
    }));
  };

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
            <Building2 className="h-12 w-12 text-primary" />
            <h1 className="text-5xl lg:text-7xl font-bold">
              Office <span className="text-gradient-orange">Spaces</span>
            </h1>
          </div>
          
          <p className="text-xl text-muted-foreground max-w-3xl">
            Professional workspaces that inspire productivity and collaboration. Our container office solutions 
            provide modern amenities, scalable designs, and energy-efficient environments for your business needs.
          </p>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold mb-12 text-center">Our Office Space Projects</h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <Card key={index} className="group hover:shadow-container transition-all duration-300">
                <div 
                  className="relative overflow-hidden rounded-t-xl cursor-pointer"
                  onClick={() => handleImageClick(index)}
                >
                  <img 
                    src={project.images[selectedImages[index] || 0]} 
                    alt={`${project.title} - View ${(selectedImages[index] || 0) + 1}`}
                    className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/20 to-transparent" />
                  {project.images.length > 1 && (
                    <div className="absolute bottom-4 right-4 flex gap-1">
                      {project.images.map((_, imgIndex) => (
                        <div 
                          key={imgIndex}
                          className={`h-2 w-2 rounded-full transition-all ${
                            imgIndex === (selectedImages[index] || 0) 
                              ? 'bg-primary w-4' 
                              : 'bg-white/50'
                          }`}
                        />
                      ))}
                    </div>
                  )}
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
                  
                  {project.images.length > 1 && (
                    <p className="text-xs text-muted-foreground mt-4 italic">
                      Click image to view more photos ({project.images.length} images)
                    </p>
                  )}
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
            Ready to Transform Your Workspace?
          </h2>
          <p className="text-xl text-muted-foreground mb-8">
            Let's discuss how we can create the perfect office space for your business.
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

export default OfficeSpaces;
