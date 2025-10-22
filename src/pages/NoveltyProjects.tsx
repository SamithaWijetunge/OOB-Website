import { useState } from 'react';
import { Navigation } from '@/components/Navigation';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { useIntersectionObserver } from '@/hooks/useIntersectionObserver';
import { useMagneticHover } from '@/hooks/useMagneticHover';
import { Palette, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import wildlifeOffice from '@/assets/projects/novelty-wildlife-office.jpg';
import Footer from '@/components/Footer';

const projects = [
  {
    id: 1,
    title: "Wildlife Office",
    image: wildlifeOffice,
    keywords: ["Nature-Integrated", "Eco-Tourism", "Wildlife"],
    description: "A sustainable office space designed for wildlife conservation and eco-tourism operations.",
  },
];

export default function NoveltyProjects() {
  const { ref: headerRef, isIntersecting: headerVisible } = useIntersectionObserver(0.2);
  const { ref: magneticRef, style: magneticStyle } = useMagneticHover(0.1);

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative py-32 bg-gradient-to-br from-background via-secondary/30 to-background overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-5" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <Link to="/services" className="inline-flex items-center text-primary hover:text-primary/80 mb-8 transition-colors group">
            <ArrowLeft className="mr-2 h-4 w-4 group-hover:-translate-x-1 transition-transform" />
            Back to Services
          </Link>
          
          <div ref={headerRef} className="text-center">
            <div ref={magneticRef} style={magneticStyle}>
              <div className="inline-flex items-center justify-center mb-6">
                <Palette className="h-16 w-16 text-primary shadow-glow animate-pulse-custom" />
              </div>
              <h1 className={`text-5xl lg:text-7xl font-bold mb-6 ${headerVisible ? 'animate-slide-in-down' : 'opacity-0'}`}>
                Creative <span className="text-gradient-orange animate-glow">Studios</span>
              </h1>
            </div>
            <p className={`text-xl text-muted-foreground max-w-3xl mx-auto ${headerVisible ? 'animate-slide-in-up' : 'opacity-0'}`}
               style={{ animationDelay: '0.3s' }}>
              Inspiring spaces for artists, makers, and creative professionals. Unique and innovative container transformations 
              that push the boundaries of design and functionality.
            </p>
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <Card 
                key={project.id}
                className={`group hover:shadow-container overflow-hidden ${headerVisible ? 'animate-scale-in' : 'opacity-0'}`}
                style={{ 
                  animationDelay: headerVisible ? `${0.6 + index * 0.1}s` : '0s'
                }}
              >
                <div className="relative overflow-hidden">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-64 object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                
                <CardHeader>
                  <CardTitle className="text-2xl group-hover:text-primary transition-colors duration-300">
                    {project.title}
                  </CardTitle>
                  <div className="flex flex-wrap gap-2 mt-3">
                    {project.keywords.map((keyword) => (
                      <Badge key={keyword} variant="secondary" className="group-hover:bg-primary/10 transition-colors">
                        {keyword}
                      </Badge>
                    ))}
                  </div>
                </CardHeader>
                
                <CardContent>
                  <CardDescription className="text-base">
                    {project.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-24 bg-secondary/20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">
            Ready to Start Your <span className="text-gradient-orange">Creative Project?</span>
          </h2>
          <p className="text-xl text-muted-foreground mb-8">
            Let's discuss your unique vision and bring it to life with innovative container solutions.
          </p>
          <Link to="/contact">
            <Button size="lg" className="shadow-glow hover:scale-105 transition-transform">
              Get Started Today
            </Button>
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
