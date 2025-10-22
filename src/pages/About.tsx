import { Navigation } from '@/components/Navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Eye, Target } from 'lucide-react';
import { useIntersectionObserver } from '@/hooks/useIntersectionObserver';
import { useMagneticHover } from '@/hooks/useMagneticHover';
import { useCountUp } from '@/hooks/useCountUp';
import Footer from '@/components/Footer';

// Import Baticalo Exhibition images
import baticaloExterior from '@/assets/baticalo-exhibition-exterior.jpg';
import baticaloBedroom from '@/assets/baticalo-exhibition-bedroom.jpg';
import baticaloKitchen from '@/assets/baticalo-exhibition-kitchen.jpg';
import baticaloBalcony from '@/assets/baticalo-exhibition-balcony.jpg';

// Import value icons
import iconCoaction from '@/assets/icon-coaction.png';
import iconCourage from '@/assets/icon-courage.png';
import iconCaring from '@/assets/icon-caring.png';

// Import about image
import aboutImage from '@/assets/about-outofthebox.png';
const About = () => {
  const { ref: headerRef, isIntersecting: headerVisible } = useIntersectionObserver(0.2);
  const magneticHeader = useMagneticHover(0.1);
  const { ref: statsRef, isIntersecting: statsVisible } = useIntersectionObserver(0.3);
  
  const count1 = useCountUp(500, 2000, 0, statsVisible);
  const count2 = useCountUp(15, 2000, 0, statsVisible);
  const count3 = useCountUp(100, 2000, 0, statsVisible);
  const count4 = useCountUp(50, 2000, 0, statsVisible);
  
  const values = [{
    icon: iconCoaction,
    title: "Coaction",
    subValues: ["Integrity", "Appreciate Differences", "Think Win-Win"]
  }, {
    icon: iconCourage,
    title: "Courage",
    subValues: ["Commitment to Principles", "Think out of the Box", "Perseverance"]
  }, {
    icon: iconCaring,
    title: "Caring",
    subValues: ["Empathy", "Love", "Respect"]
  }];
  
  const stats = [{
    number: "500+",
    label: "Projects Completed"
  }, {
    number: "15+",
    label: "Years Experience"
  }, {
    number: "100%",
    label: "Client Satisfaction"
  }, {
    number: "50+",
    label: "Awards Won"
  }];
  const baticaloExhibition = {
    title: "Batticaloa Exhibition",
    category: "Modern Architecture Showcase",
    description: "Experience our modern container living spaces featuring innovative design and contemporary aesthetics. This exhibition showcases cutting-edge modular container homes with luxury interiors, modern amenities, and sustainable construction techniques.",
    images: [baticaloExterior, baticaloBedroom, baticaloKitchen, baticaloBalcony]
  };
  return <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      
      <main className="pt-16">
        {/* Hero Section */}
        <section className="py-20 bg-gradient-to-b from-background to-secondary/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl" ref={headerRef}>
              <div ref={magneticHeader.ref} style={magneticHeader.style}>
                <h1 className={`text-5xl lg:text-6xl font-bold mb-6 transition-all duration-700 ${
                  headerVisible ? 'opacity-100 animate-slide-in-down' : 'opacity-0'
                }`} style={{ animationDelay: '0.8s', animationFillMode: 'both' }}>
                  About <span className="text-gradient-orange animate-glow">Out of the Box</span>
                </h1>
              </div>
              <p className={`text-xl text-muted-foreground mb-8 transition-all duration-700 ${
                headerVisible ? 'opacity-100 animate-slide-in-up' : 'opacity-0'
              }`} style={{ animationDelay: '1.1s', animationFillMode: 'both' }}>
                Out of the Box, a member of the Ceyline Group of Companies, transforms shipping containers into sustainable, customizable, and sophisticated living and working spaces. Committed to innovation and eco-friendly design, we offer affordable, stylish, and functional container solutions that turn your dream space into reality.
              </p>
            </div>
          </div>
        </section>

        {/* Our Foundation - Compact Table */}
        <section className="py-16">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold text-center mb-8">Our Foundation</h2>
            <Card className="border-2 border-primary/60 shadow-lg overflow-hidden">
              <CardContent className="p-0">
                <div className="overflow-x-auto hidden md:block">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b-2 border-primary/60">
                        <th className="px-6 py-4 text-left font-bold text-lg bg-primary/5">Vision</th>
                        <th className="px-6 py-4 text-left font-bold text-lg bg-primary/5">Mission</th>
                        <th className="px-6 py-4 text-left font-bold text-lg bg-primary/5">Purpose</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="hover:bg-primary/5 transition-colors">
                        <td className="px-6 py-6 align-top border-r border-border/30">
                          <p className="text-sm leading-relaxed">
                            To be a leader, an innovator and a standard setter in all our endeavours.
                          </p>
                        </td>
                        <td className="px-6 py-6 align-top border-r border-border/30">
                          <p className="text-sm leading-relaxed">
                            To create value on a consistent and sustainable way benefitting all our stakeholders including our principals, customers, employees, shareholders, service providers and our societies where we operate.
                          </p>
                        </td>
                        <td className="px-6 py-6 align-top">
                          <p className="text-sm leading-relaxed">
                            Inspiring leadership in everyone we touch, to build a sustainable and equitable future for all.
                          </p>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                {/* Mobile Responsive Version */}
                <div className="block md:hidden divide-y divide-border/30">
                  <div className="p-6">
                    <h3 className="font-bold text-primary mb-2">Vision</h3>
                    <p className="text-sm leading-relaxed">
                      To be a leader, an innovator and a standard setter in all our endeavours.
                    </p>
                  </div>
                  <div className="p-6">
                    <h3 className="font-bold text-primary mb-2">Mission</h3>
                    <p className="text-sm leading-relaxed">
                      To create value on a consistent and sustainable way benefitting all our stakeholders including our principals, customers, employees, shareholders, service providers and our societies where we operate.
                    </p>
                  </div>
                  <div className="p-6">
                    <h3 className="font-bold text-primary mb-2">Purpose</h3>
                    <p className="text-sm leading-relaxed">
                      Inspiring leadership in everyone we touch, to build a sustainable and equitable future for all.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Values */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold mb-4">Our Values</h2>
              <p className="text-xl text-muted-foreground">The principles that guide everything we do</p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {values.map((value, index) => (
                <Card key={index} className="text-center group hover:shadow-2xl transition-all duration-300 border-border/30 hover:border-primary/30">
                  <CardContent className="p-10">
                    <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-orange flex items-center justify-center group-hover:scale-110 transition-transform shadow-lg p-4">
                      <img src={value.icon} alt={value.title} className="w-full h-full object-contain" />
                    </div>
                    <h3 className="text-2xl font-bold mb-6">{value.title}</h3>
                    <ul className="space-y-3">
                      {value.subValues.map((subValue, subIndex) => (
                        <li key={subIndex} className="text-muted-foreground font-medium">
                          {subValue}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="py-20 bg-secondary/5">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-4 gap-8 text-center" ref={statsRef}>
              <div className="space-y-2">
                <div className="text-5xl font-bold text-gradient-orange">{count1}+</div>
                <div className="text-muted-foreground">Projects Completed</div>
              </div>
              <div className="space-y-2">
                <div className="text-5xl font-bold text-gradient-orange">{count2}+</div>
                <div className="text-muted-foreground">Years Experience</div>
              </div>
              <div className="space-y-2">
                <div className="text-5xl font-bold text-gradient-orange">{count3}%</div>
                <div className="text-muted-foreground">Client Satisfaction</div>
              </div>
              <div className="space-y-2">
                <div className="text-5xl font-bold text-gradient-orange">{count4}+</div>
                <div className="text-muted-foreground">Awards Won</div>
              </div>
            </div>
          </div>
        </section>

        {/* Sponsored Events & Exhibitions */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold mb-4">Sponsored Events & Exhibitions</h2>
              <p className="text-xl text-muted-foreground">Showcasing innovation and thought leadership across the industry</p>
            </div>
            
            <Card className="max-w-6xl mx-auto overflow-hidden hover:shadow-2xl transition-all duration-500 border-border/30">
              <div className="grid md:grid-cols-2 gap-4 p-4">
                {baticaloExhibition.images.map((image, index) => (
                  <div key={index} className="relative overflow-hidden rounded-lg group">
                    <img 
                      src={image} 
                      alt={`Baticalo Exhibition ${index + 1}`} 
                      className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                  </div>
                ))}
              </div>
              
              <CardContent className="p-8">
                <div className="mb-4">
                  <Badge variant="secondary" className="bg-primary/90 text-primary-foreground hover:bg-primary mb-2">
                    {baticaloExhibition.category}
                  </Badge>
                  <h3 className="text-2xl font-semibold mb-4">
                    {baticaloExhibition.title}
                  </h3>
                </div>
                
                <p className="text-muted-foreground text-lg leading-relaxed">
                  {baticaloExhibition.description}
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-4xl font-bold mb-6">Want to Work With Us?</h2>
            <p className="text-xl text-muted-foreground mb-8">
              Join us in creating a more sustainable future through innovative container architecture.
            </p>
            <div className="flex justify-center">
              <Button size="lg" className="gradient-orange shadow-glow" onClick={() => window.location.href = '/customizer'}>
                Start Your Project
              </Button>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>;
};
export default About;