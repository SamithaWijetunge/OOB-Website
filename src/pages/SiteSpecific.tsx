import { Navigation } from '@/components/Navigation';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ArrowLeft, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useState } from 'react';
import Footer from '@/components/Footer';

// Import project images
import workshopClassroom from '@/assets/projects/workshop-classroom.jpg';
import hostelKalutara from '@/assets/projects/hostel-kalutara.jpg';
import lectureHall from '@/assets/projects/lecture-hall.jpg';
import vehicleServiceCenter from '@/assets/projects/vehicle-service-center.jpg';
import washroomAccommodation from '@/assets/projects/washroom-accommodation.jpg';
import computerLabInterior from '@/assets/projects/computer-lab-interior.jpg';
import computerLabExterior from '@/assets/projects/computer-lab-exterior.jpg';

const projects = [
  {
    title: "Workshop & Classroom Container",
    images: [workshopClassroom],
    keywords: ["Educational", "Multi-Purpose", "Climate Adapted"],
    description: "Versatile container structure featuring combined workshop and classroom facilities with green corrugated roofing, white exterior finish, multiple windows for natural ventilation, perfect for tropical climate educational environments."
  },
  {
    title: "Two-Story Container Hostel - Kalutara",
    images: [hostelKalutara],
    keywords: ["Accommodation", "Two-Level", "External Access"],
    description: "Practical hostel solution with dual-level design, external staircase access, covered upper deck, white container finish with green roofing, and foundations adapted to sloped terrain for hillside locations."
  },
  {
    title: "Educational Lecture Hall Complex",
    images: [lectureHall],
    keywords: ["Two-Story", "Educational", "High Capacity"],
    description: "Modern two-story lecture hall featuring gray and yellow exterior paneling, external staircase access, multiple classroom spaces, and robust foundation system designed for educational institution requirements."
  },
  {
    title: "Commercial Vehicle Service Center",
    images: [vehicleServiceCenter],
    keywords: ["Automotive", "Industrial", "Large Bay"],
    description: "Industrial container service center with blue corrugated cladding, large vehicle bay opening, high clearance ceiling, and practical layout designed for commercial automotive repair and maintenance operations."
  },
  {
    title: "Dual-Purpose Washroom & Accommodation",
    images: [washroomAccommodation],
    keywords: ["Two-Story", "Facilities", "Worker Housing"],
    description: "Functional green container complex with two-level design featuring ground floor washroom facilities and upper level accommodation units, external covered walkway, and practical layout for construction sites or remote work camps."
  },
  {
    title: "Modern Container Computer Lab",
    images: [computerLabExterior, computerLabInterior],
    keywords: ["Educational Tech", "AC Climate Control", "Professional Interior"],
    description: "Purpose-built two-story computer lab container featuring modern white and blue exterior paneling, fully air-conditioned interior with wood paneling, individual workstations, and professional setup for educational technology facilities."
  }
];

const SiteSpecific = () => {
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
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-4 bg-gradient-to-b from-secondary/20 to-background">
        <div className="max-w-7xl mx-auto">
          <Link to="/services" className="inline-flex items-center text-primary hover:text-primary/80 transition-colors mb-8">
            <ArrowLeft className="mr-2 h-5 w-5" />
            Back to Services
          </Link>
          
          <div className="flex items-center gap-4 mb-6">
            <MapPin className="h-12 w-12 text-primary" />
            <h1 className="text-5xl lg:text-7xl font-bold">
              Site-Specific <span className="text-gradient-orange">Design</span>
            </h1>
          </div>
          
          <p className="text-xl text-muted-foreground max-w-3xl">
            Custom container solutions adapted to your location and environmental needs. Each project is tailored 
            to local climate conditions, terrain requirements, and specific functional purposes.
          </p>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold mb-12 text-center">Our Site-Specific Projects</h2>
          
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
                      <Badge 
                        key={keyword}
                        variant="secondary"
                        className="bg-primary/10 text-primary hover:bg-primary/20 transition-colors"
                      >
                        {keyword}
                      </Badge>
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
            Need a Custom Solution for Your Location?
          </h2>
          <p className="text-xl text-muted-foreground mb-8">
            We specialize in adapting container designs to your specific site requirements and environmental conditions.
          </p>
          <Link to="/contact">
            <Button size="lg" className="bg-primary hover:bg-primary/90">
              Discuss Your Project
            </Button>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default SiteSpecific;
