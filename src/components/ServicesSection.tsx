import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Home, Building2, Coffee, Palette, Truck, MapPin, Package, Warehouse } from 'lucide-react';
import containerRestaurant from '@/assets/container-restaurant.jpg';
import containerOffice from '@/assets/container-office.jpg';
import creativeStudio from '@/assets/category-creative-studio.jpg';
import mobileSolutions from '@/assets/category-mobile-solutions.jpg';
import siteSpecific from '@/assets/category-site-specific.jpg';
import storage from '@/assets/category-storage.jpg';
import warehouse from '@/assets/category-warehouse.jpg';
import containerHomes from '@/assets/category-container-homes.jpg';
import { useIntersectionObserver } from '@/hooks/useIntersectionObserver';
import { useMagneticHover } from '@/hooks/useMagneticHover';
import { Link } from 'react-router-dom';

const services = [
  {
    icon: Coffee,
    title: "Restaurants & Cafés",
    description: "Unique dining experiences with industrial charm and practical functionality.",
    image: containerRestaurant,
    features: ["Industrial design", "Food-safe materials", "Outdoor seating"],
    link: "/services/restaurants-cafes"
  },
  {
    icon: Building2,
    title: "Office Spaces",
    description: "Professional workspaces that inspire productivity and collaboration.",
    image: containerOffice,
    features: ["Modern amenities", "Scalable design", "Energy efficient"],
    link: "/services/office-spaces"
  },
  {
    icon: Palette,
    title: "Creative Studios",
    description: "Inspiring spaces for artists, makers, and creative professionals.",
    image: creativeStudio,
    features: ["Natural lighting", "Flexible layouts", "Creative atmosphere"],
    link: "/services/novelty-projects"
  },
  {
    icon: Truck,
    title: "Mobile Solutions",
    description: "Portable container spaces that can move with your business needs.",
    image: mobileSolutions,
    features: ["Easy transport", "Quick setup", "Weatherproof"],
    link: "/services/mobile-solutions"
  },
  {
    icon: MapPin,
    title: "Site-Specific Design",
    description: "Custom solutions adapted to your location and environmental needs.",
    image: siteSpecific,
    features: ["Location adapted", "Climate ready", "Local compliance"],
    link: "/services/site-specific"
  },
  {
    icon: Package,
    title: "Storage Purposes",
    description: "Secure and organized storage solutions for personal and business needs.",
    image: storage,
    features: ["Climate controlled", "Security systems", "Multiple sizes"],
    link: "/services/storage"
  },
  {
    icon: Warehouse,
    title: "Warehouse Concepts",
    description: "Large-scale storage and distribution centers with efficient logistics design.",
    image: warehouse,
    features: ["High capacity", "Loading docks", "Inventory management"],
    link: "/services/warehouse"
  },
  {
    icon: Home,
    title: "Container Homes/ Cabanas",
    description: "Sustainable living spaces with modern amenities and customizable layouts.",
    image: containerHomes,
    features: ["Eco-friendly design", "Custom layouts", "Quick installation"],
    link: "/services/container-homes"
  }
];

export const ServicesSection = () => {
  const { ref: headerRef, isIntersecting: headerVisible } = useIntersectionObserver(0.2);
  const { ref: magneticRef, style: magneticStyle } = useMagneticHover(0.1);
  
  return (
    <section id="services" className="py-24 bg-secondary/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={headerRef} className="text-center mb-16">
          <div ref={magneticRef} style={magneticStyle}>
            <h2 className={`text-4xl lg:text-6xl font-bold mb-6 ${headerVisible ? 'animate-slide-in-down' : 'opacity-0'}`}>
              Our <span className="text-gradient-orange animate-glow">Services</span>
            </h2>
          </div>
          <p className={`text-xl text-muted-foreground max-w-3xl mx-auto ${headerVisible ? 'animate-slide-in-up' : 'opacity-0'}`}
             style={{ animationDelay: '0.3s' }}>
            From concept to completion, we transform shipping containers into functional, 
            beautiful spaces tailored to your specific needs and vision.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card 
              key={service.title} 
              className={`service-card group hover:shadow-container ${headerVisible ? 'animate-scale-in' : 'opacity-0'}`}
              style={{ 
                animationDelay: headerVisible ? `${0.6 + index * 0.1}s` : '0s'
              }}
            >
              <div className="relative overflow-hidden rounded-t-xl">
                <img 
                  src={service.image} 
                  alt={service.title}
                  className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110 group-hover:rotate-1"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/30 to-transparent dark:from-background/80" />
                <div className="absolute bottom-4 left-4 transform transition-all duration-300 group-hover:scale-110 group-hover:-translate-y-1">
                  <service.icon className="h-8 w-8 text-primary shadow-glow animate-pulse-custom" />
                </div>
              </div>
              
              <CardHeader>
                <CardTitle className="text-xl group-hover:text-primary transition-colors duration-300">
                  {service.title}
                </CardTitle>
                <CardDescription className="text-muted-foreground">
                  {service.description}
                </CardDescription>
              </CardHeader>
              
              <CardContent className="space-y-4">
                <ul className="space-y-2">
                  {service.features.map((feature, featureIndex) => (
                    <li key={feature} className="flex items-center text-sm group-hover:translate-x-1 transition-transform duration-300"
                        style={{ transitionDelay: `${featureIndex * 0.05}s` }}>
                      <div className="w-2 h-2 bg-primary rounded-full mr-3 shadow-glow group-hover:scale-125 transition-transform" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Link to={service.link} className="block">
                  <Button variant="outline" className="w-full border-primary/30 hover:bg-primary/10 group-hover:border-primary transition-all duration-300">
                    Learn More
                  </Button>
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};