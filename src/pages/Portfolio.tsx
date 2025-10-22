import { Navigation } from '@/components/Navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useIntersectionObserver } from '@/hooks/useIntersectionObserver';
import { useMagneticHover } from '@/hooks/useMagneticHover';
import { Link } from 'react-router-dom';
import { useState } from 'react';
import Footer from '@/components/Footer';

// Import all project images
import wildlifeOffice from '@/assets/projects/novelty-wildlife-office.jpg';
import mobileGreen from '@/assets/projects/mobile-green-container.jpg';
import mobileBlack from '@/assets/projects/mobile-black-container.jpg';
import mobileCollecting from '@/assets/projects/mobile-collecting-center.jpg';
import mobileField from '@/assets/projects/mobile-field-office.jpg';
import mobileLunch from '@/assets/projects/mobile-lunch-room.jpg';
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
import workshopClassroom from '@/assets/projects/workshop-classroom.jpg';
import hostelKalutara from '@/assets/projects/hostel-kalutara.jpg';
import lectureHall from '@/assets/projects/lecture-hall.jpg';
import vehicleServiceCenter from '@/assets/projects/vehicle-service-center.jpg';
import washroomAccommodation from '@/assets/projects/washroom-accommodation.jpg';
import computerLabInterior from '@/assets/projects/computer-lab-interior.jpg';
import computerLabExterior from '@/assets/projects/computer-lab-exterior.jpg';
import warehouseOfficeRanna from '@/assets/projects/warehouse-office-ranna.jpg';
import storageConstruction1 from '@/assets/projects/storage-facility-construction-1.jpg';
import storageConstruction2 from '@/assets/projects/storage-facility-construction-2.jpg';

const projects = [
  // Creative Studios
  {
    title: "Wildlife Office",
    images: [wildlifeOffice],
    category: "Creative Studios",
    keywords: ["Nature-Integrated", "Eco-Tourism", "Wildlife"],
    description: "A sustainable office space designed for wildlife conservation and eco-tourism operations."
  },
  
  // Mobile Solutions
  {
    title: "Mobile Solution Container",
    images: [mobileGreen],
    category: "Mobile Solutions",
    keywords: ["Portable", "Multi-door", "Functional"],
    description: "Versatile mobile container solution with multiple access points for flexible deployment."
  },
  {
    title: "Compact Security Office",
    images: [mobileBlack],
    category: "Mobile Solutions",
    keywords: ["Security", "Compact", "Guard Room"],
    description: "Compact security office and guard room solution for site protection needs."
  },
  {
    title: "Collecting Center for Mega Police",
    images: [mobileCollecting],
    category: "Mobile Solutions",
    keywords: ["Organized", "Storage", "Municipal"],
    description: "Custom collection center designed for efficient organization and municipal operations."
  },
  {
    title: "Field Office",
    images: [mobileField],
    category: "Mobile Solutions",
    keywords: ["Remote", "Professional", "Workspace"],
    description: "Professional field office solution for remote work locations and construction sites."
  },
  {
    title: "Lunch Room",
    images: [mobileLunch],
    category: "Mobile Solutions",
    keywords: ["Employee Welfare", "Dining", "Comfort"],
    description: "Comfortable lunch room facility providing quality break space for workers."
  },
  
  // Office Spaces
  {
    title: "Califolink Office Kaduwela",
    images: [califolinkOffice1, califolinkOffice2, califolinkOffice3],
    category: "Office Spaces",
    keywords: ["Professional", "Modern", "Multi-level"],
    description: "Contemporary office space with conference facilities, workstations, and modern amenities for professional business operations."
  },
  {
    title: "Container Conversion Modern Office",
    images: [containerOffice1, containerOffice2, containerOffice3],
    category: "Office Spaces",
    keywords: ["Container Conversion", "Industrial Modern", "Sustainable"],
    description: "Innovative container-to-office transformation featuring industrial aesthetics with modern interiors."
  },
  {
    title: "Modular Container Office Site",
    images: [multiLevelOffice1],
    category: "Office Spaces",
    keywords: ["Site Office", "Modular", "AC Equipped"],
    description: "Practical container site office with air conditioning and modern amenities, ideal for construction sites."
  },
  {
    title: "Premium Interior Office Space",
    images: [multiLevelOffice2],
    category: "Office Spaces",
    keywords: ["Luxury Interior", "Wood Flooring", "Spacious"],
    description: "High-end container office featuring premium wood flooring, modern ceiling panels, and spacious open-plan layout."
  },
  {
    title: "Green Multi-Story Container Office",
    images: [multiLevelOffice3],
    category: "Office Spaces",
    keywords: ["Two-Story", "Eco-Friendly", "Multi-Unit"],
    description: "Eye-catching green container office complex with multi-level design and expanded workspace capacity."
  },
  {
    title: "Container Office with Elevated Walkway",
    images: [multiLevelOffice4],
    category: "Office Spaces",
    keywords: ["Skylight Design", "Wood Ceiling", "Modern"],
    description: "Sophisticated container office featuring elevated walkways, natural skylights, and wood ceiling finishes."
  },
  {
    title: "Container Washroom Facilities made by container",
    images: [multiLevelOffice5],
    category: "Office Spaces",
    keywords: ["Washroom Units", "Sanitation", "Portable"],
    description: "Purpose-built container washroom facilities with proper ventilation and modern fittings."
  },
  
  // Restaurants & Cafés
  {
    title: "Container Café with Accommodation",
    images: [cafeNTC],
    category: "Restaurants & Cafés",
    keywords: ["Multi-Story", "Café & Lodging", "Urban"],
    description: "Innovative two-level container café featuring accommodation space on upper level."
  },
  {
    title: "Multi-Level Burger Restaurant",
    images: [burgerRestaurant],
    category: "Restaurants & Cafés",
    keywords: ["Two-Story Dining", "Modern", "Outdoor Seating"],
    description: "Contemporary container restaurant with elevated dining deck and outdoor seating area."
  },
  {
    title: "Container Café",
    images: [modernCafe],
    category: "Restaurants & Cafés",
    keywords: ["Two-Story Café", "Service Window", "Branded"],
    description: "Eye-catching yellow container café with dual-level design and custom branding."
  },
  {
    title: "Beachside Container Café",
    images: [beachsideCafeExterior, beachsideCafeInterior],
    category: "Restaurants & Cafés",
    keywords: ["Beach Location", "Ocean View", "Tropical"],
    description: "Stunning beachfront container café featuring warm wood interiors and panoramic ocean views."
  },
  {
    title: "Modern Multi-Container Restaurant Complex",
    images: [modernRestaurantExterior, modernRestaurantCourtyard],
    category: "Restaurants & Cafés",
    keywords: ["Multi-Unit", "Colorful", "Open-Air"],
    description: "Contemporary restaurant featuring vibrant blue and orange containers with modern courtyard layout."
  },
  {
    title: "Large-Scale Container Cafeteria",
    images: [cafeteriaInterior, cafeteriaDeck, cafeteriaCounter],
    category: "Restaurants & Cafés",
    keywords: ["High Capacity", "Full Service", "Indoor & Outdoor"],
    description: "Expansive multi-container cafeteria complex featuring spacious indoor dining and outdoor seating."
  },
  
  // Site-Specific Design
  {
    title: "Workshop & Classroom Container",
    images: [workshopClassroom],
    category: "Site-Specific Design",
    keywords: ["Educational", "Multi-Purpose", "Climate Adapted"],
    description: "Versatile container structure featuring combined workshop and classroom facilities."
  },
  {
    title: "Two-Story Container Hostel - Kalutara",
    images: [hostelKalutara],
    category: "Site-Specific Design",
    keywords: ["Accommodation", "Two-Level", "External Access"],
    description: "Practical hostel solution with dual-level design and external staircase access."
  },
  {
    title: "Educational Lecture Hall Complex",
    images: [lectureHall],
    category: "Site-Specific Design",
    keywords: ["Two-Story", "Educational", "High Capacity"],
    description: "Modern two-story lecture hall featuring gray and yellow exterior paneling."
  },
  {
    title: "Commercial Vehicle Service Center",
    images: [vehicleServiceCenter],
    category: "Site-Specific Design",
    keywords: ["Automotive", "Industrial", "Large Bay"],
    description: "Industrial container service center designed for commercial automotive repair operations."
  },
  {
    title: "Dual-Purpose Washroom & Accommodation",
    images: [washroomAccommodation],
    category: "Site-Specific Design",
    keywords: ["Two-Story", "Facilities", "Worker Housing"],
    description: "Functional green container complex with ground floor washroom facilities and upper level accommodation."
  },
  {
    title: "Modern Container Computer Lab",
    images: [computerLabExterior, computerLabInterior],
    category: "Site-Specific Design",
    keywords: ["Educational Tech", "AC Climate Control", "Professional"],
    description: "Purpose-built two-story computer lab container with fully air-conditioned interior."
  },
  
  // Warehouse
  {
    title: "Industrial Warehouse & Office Complex - Ranna",
    images: [warehouseOfficeRanna],
    category: "Warehouse",
    keywords: ["Steel Structure", "Office Integration", "Loading Bay"],
    description: "Large-scale warehouse facility with integrated office space and covered loading bay area."
  },
  
  // Storage
  {
    title: "Multi-Level Storage Facility",
    images: [storageConstruction1],
    category: "Storage",
    keywords: ["Container Storage", "Steel Framework", "Construction"],
    description: "Multi-level container-based storage facility featuring steel frame structure with roofing system."
  },
  {
    title: "Two-Story Container Storage Complex",
    images: [storageConstruction2],
    category: "Storage",
    keywords: ["Multi-Level", "Container Architecture", "Optimization"],
    description: "Innovative two-story storage facility utilizing stacked container modules with integrated steel framework."
  }
];

const Portfolio = () => {
  const { ref: headerRef, isIntersecting: headerVisible } = useIntersectionObserver(0.2);
  const magneticHeader = useMagneticHover(0.1);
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
        <section className="py-20 bg-gradient-to-b from-background to-secondary/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center" ref={headerRef}>
            <div ref={magneticHeader.ref} style={magneticHeader.style}>
              <h1 className={`text-5xl lg:text-6xl font-bold mb-6 transition-all duration-700 ${
                headerVisible ? 'opacity-100 animate-slide-in-down' : 'opacity-0'
              }`} style={{ animationDelay: '0.8s', animationFillMode: 'both' }}>
                Our <span className="text-gradient-orange animate-glow">Portfolio</span>
              </h1>
            </div>
            <p className={`text-xl text-muted-foreground max-w-3xl mx-auto mb-8 transition-all duration-700 ${
              headerVisible ? 'opacity-100 animate-slide-in-up' : 'opacity-0'
            }`} style={{ animationDelay: '1.1s', animationFillMode: 'both' }}>
              Explore our innovative container transformation projects. From offices to restaurants, mobile solutions to storage facilities, 
              each project showcases our commitment to sustainable design and functional excellence.
            </p>
          </div>
        </section>

        {/* Projects Grid */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {projects.map((project, index) => (
                <Card 
                  key={index} 
                  className={`group overflow-hidden hover:shadow-xl transition-all duration-700 border-border/30 hover:scale-105 hover:-translate-y-2 ${
                    headerVisible ? 'opacity-100 animate-scale-in' : 'opacity-0'
                  }`} 
                  style={{ animationDelay: `${0.1 + (index % 9) * 0.1}s`, animationFillMode: 'both' }}
                >
                  <div 
                    className="relative overflow-hidden cursor-pointer"
                    onClick={() => handleImageClick(index)}
                  >
                    <img 
                      src={project.images[selectedImages[index] || 0]} 
                      alt={`${project.title} - View ${(selectedImages[index] || 0) + 1}`}
                      className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background/20 to-transparent pointer-events-none" />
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
                    <h3 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-muted-foreground mb-4 text-sm">{project.description}</p>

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
        <section className="py-20 bg-secondary/5">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-4xl font-bold mb-6">Ready to Start Your Project?</h2>
            <p className="text-xl text-muted-foreground mb-8">
              Let's transform your vision into reality with our innovative container solutions.
            </p>
            <Link to="/contact">
              <Button size="lg" className="bg-primary hover:bg-primary/90 shadow-glow">
                Get Started Today
              </Button>
            </Link>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
};

export default Portfolio;
