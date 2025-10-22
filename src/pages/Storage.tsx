import { Navigation } from '@/components/Navigation';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Package } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useState } from 'react';
import Footer from '@/components/Footer';

// Import project images
import storageConstruction1 from '@/assets/projects/storage-facility-construction-1.jpg';
import storageConstruction2 from '@/assets/projects/storage-facility-construction-2.jpg';

const projects = [
  {
    title: "Multi-Level Storage Facility - Construction Phase",
    images: [storageConstruction1],
    keywords: ["Container Storage", "Steel Framework", "On-Site Construction"],
    description: "Active construction of a multi-level container-based storage facility featuring steel frame structure with roofing system. The project showcases efficient use of modified shipping containers for scalable storage solutions with heavy equipment access and flexible layout design."
  },
  {
    title: "Two-Story Container Storage Complex",
    images: [storageConstruction2],
    keywords: ["Multi-Level Design", "Container Architecture", "Storage Optimization"],
    description: "Innovative two-story storage facility utilizing stacked container modules with integrated steel framework. Features multiple access points, weather-resistant construction, and efficient vertical space utilization for maximum storage capacity on limited ground footprint."
  }
];

const Storage = () => {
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
            <Package className="h-12 w-12 text-primary" />
            <h1 className="text-5xl lg:text-7xl font-bold">
              Storage <span className="text-gradient-orange">Solutions</span>
            </h1>
          </div>
          
          <p className="text-xl text-muted-foreground max-w-3xl">
            Versatile container-based storage facilities designed for maximum space efficiency and security. 
            Our modular storage solutions offer flexible configurations for various storage needs, from personal 
            items to commercial inventory.
          </p>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold mb-12 text-center">Our Storage Projects</h2>
          
          <div className="grid md:grid-cols-2 gap-8">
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

      {/* Features Section */}
      <section className="py-20 px-4 bg-secondary/10">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold mb-12 text-center">Storage Features</h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Package className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-2">Modular Design</h3>
              <p className="text-muted-foreground">
                Scalable container units that can be expanded or reconfigured based on storage needs
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Package className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-2">Weather Resistant</h3>
              <p className="text-muted-foreground">
                Durable construction with proper sealing and roofing to protect stored items
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Package className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-2">Quick Installation</h3>
              <p className="text-muted-foreground">
                Rapid deployment with minimal site preparation required
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-secondary/20">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">
            Need Custom Storage Solutions?
          </h2>
          <p className="text-xl text-muted-foreground mb-8">
            We design and build secure, scalable storage facilities tailored to your specific requirements.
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

export default Storage;
