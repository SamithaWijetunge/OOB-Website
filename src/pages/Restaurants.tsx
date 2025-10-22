import { Navigation } from '@/components/Navigation';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useIntersectionObserver } from '@/hooks/useIntersectionObserver';
import { useMagneticHover } from '@/hooks/useMagneticHover';
import { useState } from 'react';
import Footer from '@/components/Footer';

// Import project images
import cafeNTC from '@/assets/projects/cafe-accommodation-ntc.jpg';
import burgerRestaurant from '@/assets/projects/burger-restaurant.jpg';
import modernCafe from '@/assets/projects/modern-cafe.jpg';
import beachsideCafeInterior from '@/assets/projects/beachside-cafe-interior.jpg';
import beachsideCafeExterior from '@/assets/projects/beachside-cafe-exterior.jpg';
import modernRestaurantExterior from '@/assets/projects/modern-restaurant-exterior.jpg';
import modernRestaurantCourtyard from '@/assets/projects/modern-restaurant-courtyard.jpg';
import cafeteriaInterior from '@/assets/projects/cafeteria-interior.jpg';
import cafeteriaDeck from '@/assets/projects/cafeteria-deck.jpg';
import cafeteriaCounter from '@/assets/projects/cafeteria-counter.jpg';

const projects = [
  {
    title: "Container Café with Accommodation",
    images: [cafeNTC],
    keywords: ["Multi-Story", "Café & Lodging", "Urban Design"],
    description: "Innovative two-level container café featuring accommodation space on upper level, external staircase access, protective roofing, and vibrant blue exterior perfect for tourist locations."
  },
  {
    title: "Multi-Level Burger Restaurant",
    images: [burgerRestaurant],
    keywords: ["Two-Story Dining", "Modern Architecture", "Outdoor Seating"],
    description: "Contemporary container restaurant with elevated dining deck, outdoor seating area, wooden furniture, and stylish branding featuring multi-level access and open-air experience."
  },
  {
    title: "Container Café",
    images: [modernCafe],
    keywords: ["Two-Story Café", "Service Window", "Branded Design"],
    description: "Eye-catching yellow container café with dual-level design, ground floor service window, custom branding, outdoor seating area, and practical operational layout for high-traffic locations."
  },
  {
    title: "Beachside Container Café",
    images: [beachsideCafeExterior, beachsideCafeInterior],
    keywords: ["Beach Location", "Ocean View", "Tropical Design"],
    description: "Stunning beachfront container café featuring warm wood interiors, panoramic ocean views, elevated deck seating, rustic tin roofing, and perfect integration with natural tropical surroundings for seaside dining experience."
  },
  {
    title: "Modern Multi-Container Restaurant Complex",
    images: [modernRestaurantExterior, modernRestaurantCourtyard],
    keywords: ["Multi-Unit", "Colorful Design", "Open-Air Dining"],
    description: "Contemporary restaurant featuring vibrant blue and orange containers, covered outdoor dining pavilion, glass-front design, modern courtyard layout, and integrated multiple units for kitchen, dining, and service areas."
  },
  {
    title: "Large-Scale Container Cafeteria",
    images: [cafeteriaInterior, cafeteriaDeck, cafeteriaCounter],
    keywords: ["High Capacity", "Full Service", "Indoor & Outdoor"],
    description: "Expansive multi-container cafeteria complex featuring spacious indoor dining hall with corrugated metal roofing, wood deck outdoor seating area, professional food service counter, and complete facilities for large-scale food operations."
  }
];

const Restaurants = () => {
  const { ref: headerRef, isIntersecting: headerVisible } = useIntersectionObserver(0.2);
  const { ref: magneticRef, style: magneticStyle } = useMagneticHover(0.1);
  const [selectedImages, setSelectedImages] = useState<{ [key: number]: number }>({});

  const handleImageClick = (projectIndex: number) => {
    setSelectedImages(prev => ({
      ...prev,
      [projectIndex]: ((prev[projectIndex] || 0) + 1) % projects[projectIndex].images.length
    }));
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      
      <main className="pt-16">
        {/* Hero Section */}
        <section className="relative py-20 bg-gradient-to-br from-secondary/20 via-background to-secondary/10 overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div ref={headerRef} className="text-center">
              <div ref={magneticRef} style={magneticStyle}>
                <h1 className={`text-5xl lg:text-7xl font-bold mb-6 ${headerVisible ? 'animate-slide-in-down' : 'opacity-0'}`}>
                  Restaurant & Café <span className="text-gradient-orange animate-glow">Projects</span>
                </h1>
              </div>
              <p className={`text-xl text-muted-foreground max-w-3xl mx-auto ${headerVisible ? 'animate-slide-in-up' : 'opacity-0'}`}
                 style={{ animationDelay: '0.3s' }}>
                Transforming shipping containers into unique dining experiences with modern design, 
                functional layouts, and unforgettable ambiance for restaurants and cafés.
              </p>
            </div>
          </div>
        </section>

        {/* Projects Grid */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {projects.map((project, index) => (
                <Card 
                  key={project.title}
                  className={`group hover:shadow-container overflow-hidden ${headerVisible ? 'animate-scale-in' : 'opacity-0'}`}
                  style={{ animationDelay: `${0.6 + index * 0.1}s` }}
                >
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
                    
                    <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors">
                      {project.title}
                    </h3>
                    
                    <p className="text-muted-foreground text-sm leading-relaxed">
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
        <section className="py-20 bg-secondary/20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-4xl font-bold mb-6">
              Ready to Create Your Dream <span className="text-gradient-orange">Dining Space?</span>
            </h2>
            <p className="text-xl text-muted-foreground mb-8">
              Let's transform a shipping container into your unique restaurant or café
            </p>
            <a 
              href="/contact" 
              className="inline-block px-8 py-4 bg-gradient-orange text-white rounded-lg hover:shadow-glow transition-all duration-300 hover:scale-105 font-semibold"
            >
              Start Your Project
            </a>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
};

export default Restaurants;
