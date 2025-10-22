import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Leaf, DollarSign, Zap, Puzzle, Globe, Timer } from 'lucide-react';
import { useIntersectionObserver } from '@/hooks/useIntersectionObserver';
import { useCountUp } from '@/hooks/useCountUp';

const benefits = [
  {
    icon: Leaf,
    title: "Green & Sustainable",
    description: "Eco-friendly upcycling reduces waste and environmental impact while creating beautiful spaces."
  },
  {
    icon: DollarSign,
    title: "Cost-Effective",
    description: "Requires fewer materials and labor, making it faster and more budget-friendly than traditional construction."
  },
  {
    icon: Zap,
    title: "Rapid Deployment",
    description: "Quick installation process gets your space ready in weeks, not months."
  },
  {
    icon: Puzzle,
    title: "Modularity & Portability", 
    description: "Container units can be dismantled, reassembled, and transported easily for changing needs."
  },
  {
    icon: Globe,
    title: "Adaptable to Any Location",
    description: "Whether urban or remote, structures can be customized to suit specific environmental needs."
  },
  {
    icon: Timer,
    title: "Creative, Bespoke Designs",
    description: "Tailored, highly adaptable spaces designed for unique branding and use cases."
  }
];

export const BenefitsSection = () => {
  const { ref: headerRef, isIntersecting: headerVisible } = useIntersectionObserver(0.2);
  const { ref: statsRef, isIntersecting: statsVisible } = useIntersectionObserver(0.5);
  
  const costReduction = useCountUp(75, 2000, 0, statsVisible);
  const fasterBuild = useCountUp(50, 2200, 0, statsVisible);
  const lessWaste = useCountUp(90, 2400, 0, statsVisible);
  const customizable = useCountUp(100, 1800, 0, statsVisible);

  return (
    <section className="py-24 bg-gradient-to-b from-background to-secondary/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={headerRef} className="text-center mb-16">
          <h2 className={`text-4xl lg:text-6xl font-bold mb-6 ${headerVisible ? 'animate-text-morph' : 'opacity-0'}`}>
            Why Choose <span className="text-gradient-orange animate-glow">Container Living</span>?
          </h2>
          <p className={`text-xl text-muted-foreground max-w-3xl mx-auto ${headerVisible ? 'animate-slide-in-up' : 'opacity-0'}`}
             style={{ animationDelay: '0.3s' }}>
            Discover the advantages of container architecture - sustainable, affordable, 
            and endlessly adaptable to your lifestyle and business needs.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <Card 
              key={benefit.title}
              className={`service-card text-center hover:shadow-container group ${headerVisible ? 'animate-scale-in' : 'opacity-0'}`}
              style={{ 
                animationDelay: headerVisible ? `${0.6 + index * 0.1}s` : '0s'
              }}
            >
              <CardHeader className="pb-4">
                <div className="mx-auto w-16 h-16 bg-gradient-to-br from-primary to-primary-dark rounded-2xl flex items-center justify-center shadow-glow mb-4 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                  <benefit.icon className="h-8 w-8 text-primary-foreground group-hover:animate-pulse-custom" />
                </div>
                <CardTitle className="text-xl group-hover:text-primary transition-colors duration-300">
                  {benefit.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed group-hover:text-foreground transition-colors duration-300">
                  {benefit.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Enhanced Stats Bar */}
        <div ref={statsRef} className={`mt-20 bg-card/50 backdrop-blur-sm rounded-2xl border border-border/50 p-8 ${statsVisible ? 'animate-scale-in' : 'opacity-0'}`}
             style={{ animationDelay: '0.5s' }}>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div className="group cursor-pointer">
              <div className={`text-4xl font-bold text-primary mb-2 ${statsVisible ? 'animate-count-up' : ''} group-hover:scale-110 transition-transform duration-300`}>
                {costReduction}%
              </div>
              <div className="text-sm text-muted-foreground group-hover:text-primary transition-colors">Cost Reduction</div>
              <div className="h-1 bg-gradient-to-r from-primary/20 to-primary rounded-full mt-2 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
            </div>
            <div className="group cursor-pointer">
              <div className={`text-4xl font-bold text-success mb-2 ${statsVisible ? 'animate-count-up' : ''} group-hover:scale-110 transition-transform duration-300`}>
                {fasterBuild}%
              </div>
              <div className="text-sm text-muted-foreground group-hover:text-success transition-colors">Faster Build</div>
              <div className="h-1 bg-gradient-to-r from-success/20 to-success rounded-full mt-2 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
            </div>
            <div className="group cursor-pointer">
              <div className={`text-4xl font-bold text-warning mb-2 ${statsVisible ? 'animate-count-up' : ''} group-hover:scale-110 transition-transform duration-300`}>
                {lessWaste}%
              </div>
              <div className="text-sm text-muted-foreground group-hover:text-warning transition-colors">Less Waste</div>
              <div className="h-1 bg-gradient-to-r from-warning/20 to-warning rounded-full mt-2 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
            </div>
            <div className="group cursor-pointer">
              <div className={`text-4xl font-bold text-primary-glow mb-2 ${statsVisible ? 'animate-count-up' : ''} group-hover:scale-110 transition-transform duration-300`}>
                {customizable}%
              </div>
              <div className="text-sm text-muted-foreground group-hover:text-primary-glow transition-colors">Customizable</div>
              <div className="h-1 bg-gradient-to-r from-primary-glow/20 to-primary-glow rounded-full mt-2 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};