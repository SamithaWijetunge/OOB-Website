import { Button } from '@/components/ui/button';
import { Container3D } from './Container3D';
import heroImage from '@/assets/hero-warehouse-ranna.jpg';
import { ArrowRight } from 'lucide-react';
import { useIntersectionObserver } from '@/hooks/useIntersectionObserver';
import { useMagneticHover } from '@/hooks/useMagneticHover';
import { useCountUp } from '@/hooks/useCountUp';
import { useState, useEffect } from 'react';

export const HeroSection = () => {
  console.log("HeroSection component rendering...");
  
  const { ref: statsRef, isIntersecting: statsVisible } = useIntersectionObserver(0.3);
  const { ref: headingRef, style: headingStyle } = useMagneticHover(0.15);
  
  const [showTypewriter, setShowTypewriter] = useState(false);
  
  const projectsCount = useCountUp(500, 2000, 0, statsVisible);
  const ecoPercent = useCountUp(100, 2500, 0, statsVisible);
  const weeksMin = useCountUp(2, 1800, 0, statsVisible);
  const weeksMax = useCountUp(8, 2200, 2, statsVisible);

  useEffect(() => {
    const timer = setTimeout(() => setShowTypewriter(true), 500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section id="home" className="relative min-h-screen flex items-center hero-container industrial-grid">
      <div className="absolute inset-0 bg-gradient-to-r from-background/10 via-background/10 to-transparent dark:from-background dark:via-background/80 z-10" />
      
      {/* Background Image */}
      <div className="absolute inset-0 bg-cover bg-center opacity-90 dark:opacity-40" style={{
        backgroundImage: `url(${heroImage})`
      }} />

      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
        {/* Content */}
        <div className="space-y-8 animate-fade-up">
          <div className="space-y-4">
            <div ref={headingRef} style={headingStyle}>
              <h1 className="text-5xl lg:text-7xl font-bold leading-tight">
                <div className="animate-slide-in-left">Transform</div>
            <div className={`text-gradient-orange animate-glow ${showTypewriter ? 'animate-typewriter' : ''}`} 
                 style={{ 
                   display: 'block'
                 }}>
              Containers
            </div>
                <div className="animate-slide-in-right">Into Dreams</div>
              </h1>
            </div>
            <p className="text-xl text-black dark:text-muted-foreground max-w-lg animate-slide-in-up" style={{ animationDelay: '0.5s' }}>
              Converting shipping containers into resturants, warehouse, stores, cafes, kitchens, and creative studios. You name it, we make it possible.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 animate-slide-in-up" style={{ animationDelay: '0.7s' }}>
            <Button size="lg" className="gradient-orange shadow-glow group relative overflow-hidden" onClick={() => window.location.href = '/customizer'}>
              <span className="relative z-10">Start Your Project</span>
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform relative z-10" />
            </Button>
          </div>

          {/* Stats */}
          <div ref={statsRef} className="grid grid-cols-3 gap-8 pt-8 border-t border-border/30" style={{ animationDelay: '0.9s' }}>
            <div className="text-center group">
              <div className={`text-3xl font-bold text-primary ${statsVisible ? 'animate-count-up' : ''}`}>
                {projectsCount}+
              </div>
              <div className="text-sm text-muted-foreground group-hover:text-primary transition-colors">Projects Completed</div>
            </div>
            <div className="text-center group">
              <div className={`text-3xl font-bold text-success ${statsVisible ? 'animate-count-up' : ''}`}>
                {ecoPercent}%
              </div>
              <div className="text-sm text-muted-foreground group-hover:text-success transition-colors">Eco-Friendly</div>
            </div>
            <div className="text-center group">
              <div className={`text-3xl font-bold text-warning ${statsVisible ? 'animate-count-up' : ''}`}>
                {weeksMin}-{weeksMax}
              </div>
              <div className="text-sm text-muted-foreground group-hover:text-warning transition-colors">Weeks Build Time</div>
            </div>
          </div>
        </div>

        {/* 3D Container */}
        <div className="animate-container-slide">
          <Container3D />
        </div>
      </div>

      {/* Floating Elements */}
      <div className="absolute bottom-20 left-10 animate-float">
        <div className="w-3 h-3 bg-primary rounded-full shadow-glow animate-pulse-custom" />
      </div>
      <div className="absolute top-40 right-20 animate-float" style={{
        animationDelay: '2s'
      }}>
        <div className="w-2 h-2 bg-primary-glow rounded-full shadow-glow animate-pulse-custom" />
      </div>
      <div className="absolute top-1/2 left-1/4 animate-float" style={{
        animationDelay: '4s'
      }}>
        <div className="w-1 h-1 bg-primary rounded-full shadow-glow animate-pulse-custom" />
      </div>
    </section>
  );
};