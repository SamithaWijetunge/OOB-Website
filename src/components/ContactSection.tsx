import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { MapPin, Phone, Mail } from 'lucide-react';
import { useIntersectionObserver } from '@/hooks/useIntersectionObserver';
import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import { z } from 'zod';

const inquirySchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100, "Name must be less than 100 characters"),
  email: z.string().trim().email("Invalid email address").max(255, "Email must be less than 255 characters"),
  phone: z.string().trim().min(1, "Phone is required").max(20, "Phone must be less than 20 characters"),
  projectType: z.string().min(1, "Please select a project type"),
  message: z.string().trim().min(10, "Message must be at least 10 characters").max(2000, "Message must be less than 2000 characters")
});

export const ContactSection = () => {
  const { ref: headerRef, isIntersecting: headerVisible } = useIntersectionObserver(0.2);
  const [ripples, setRipples] = useState<Array<{id: number, x: number, y: number}>>([]);
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    projectType: '',
    message: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleButtonClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const newRipple = {
      id: Date.now(),
      x,
      y
    };
    
    setRipples(prev => [...prev, newRipple]);
    
    setTimeout(() => {
      setRipples(prev => prev.filter(ripple => ripple.id !== newRipple.id));
    }, 600);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate form data
    try {
      inquirySchema.parse(formData);
    } catch (error) {
      if (error instanceof z.ZodError) {
        toast({
          title: "Validation Error",
          description: error.errors[0].message,
          variant: "destructive",
        });
        return;
      }
    }

    setIsSubmitting(true);

    try {
      const response = await fetch('https://xavdelxmhaxoaqlmqhqd.supabase.co/functions/v1/send-inquiry', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData)
      });

      if (!response.ok) {
        throw new Error('Failed to send inquiry');
      }

      toast({
        title: "Success!",
        description: "Your inquiry has been sent. We'll get back to you soon!",
      });

      // Reset form
      setFormData({
        name: '',
        email: '',
        phone: '',
        projectType: '',
        message: ''
      });
    } catch (error) {
      console.error('Error sending inquiry:', error);
      toast({
        title: "Error",
        description: "Failed to send inquiry. Please try again or contact us directly.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-24 bg-secondary/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={headerRef} className="text-center mb-16">
          <h2 className={`text-4xl lg:text-6xl font-bold mb-6 ${headerVisible ? 'animate-text-morph' : 'opacity-0'}`}>
            Let's Build Your <span className="text-gradient-orange animate-glow">Dream Space</span>
          </h2>
          <p className={`text-xl text-muted-foreground max-w-3xl mx-auto ${headerVisible ? 'animate-slide-in-up' : 'opacity-0'}`}
             style={{ animationDelay: '0.3s' }}>
            Ready to transform a container into your perfect space? Get in touch with our team 
            and let's discuss your vision.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-12">
          {/* Contact Info */}
          <div className="space-y-6">
            <Card className={`service-card group ${headerVisible ? 'animate-slide-in-left' : 'opacity-0'}`}
                  style={{ animationDelay: '0.5s' }}>
              <CardHeader>
                <CardTitle className="flex items-center gap-3 group-hover:text-primary transition-colors duration-300">
                  <MapPin className="h-5 w-5 text-primary group-hover:animate-pulse-custom" />
                  Location
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground group-hover:text-foreground transition-colors duration-300">
                  364 A Vaikkiya Waththa Rd<br />
                  Kaduwela
                </p>
              </CardContent>
            </Card>

            <Card className={`service-card group ${headerVisible ? 'animate-slide-in-left' : 'opacity-0'}`}
                  style={{ animationDelay: '0.6s' }}>
              <CardHeader>
                <CardTitle className="flex items-center gap-3 group-hover:text-primary transition-colors duration-300">
                  <Phone className="h-5 w-5 text-primary group-hover:animate-pulse-custom" />
                  WhatsApp
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground group-hover:text-foreground transition-colors duration-300">
                  +94-75-932-0907
                </p>
              </CardContent>
            </Card>

            <Card className={`service-card group ${headerVisible ? 'animate-slide-in-left' : 'opacity-0'}`}
                  style={{ animationDelay: '0.7s' }}>
              <CardHeader>
                <CardTitle className="flex items-center gap-3 group-hover:text-primary transition-colors duration-300">
                  <Mail className="h-5 w-5 text-primary group-hover:animate-pulse-custom" />
                  Email
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground group-hover:text-foreground transition-colors duration-300">
                  hello@outofthebox.site
                </p>
              </CardContent>
            </Card>

          </div>

          {/* Enhanced Contact Form */}
          <div className="lg:col-span-2">
            <Card className={`service-card ${headerVisible ? 'animate-slide-in-right' : 'opacity-0'}`}
                  style={{ animationDelay: '0.9s' }}>
              <CardHeader>
                <CardTitle className="group-hover:text-primary transition-colors duration-300">Start Your Project</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="group">
                      <label className="text-sm font-medium mb-2 block group-focus-within:text-primary transition-colors">Name</label>
                      <Input 
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="Your name" 
                        required
                        className="transition-all duration-300 focus:scale-105 focus:shadow-glow" 
                      />
                    </div>
                    <div className="group">
                      <label className="text-sm font-medium mb-2 block group-focus-within:text-primary transition-colors">Email</label>
                      <Input 
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="your@email.com"
                        required
                        className="transition-all duration-300 focus:scale-105 focus:shadow-glow" 
                      />
                    </div>
                  </div>
                  
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="group">
                      <label className="text-sm font-medium mb-2 block group-focus-within:text-primary transition-colors">Phone</label>
                      <Input 
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="Your phone number"
                        required
                        className="transition-all duration-300 focus:scale-105 focus:shadow-glow" 
                      />
                    </div>
                    <div className="group">
                      <label className="text-sm font-medium mb-2 block group-focus-within:text-primary transition-colors">Project Type</label>
                      <select 
                        name="projectType"
                        value={formData.projectType}
                        onChange={handleInputChange}
                        required
                        className="w-full px-3 py-2 bg-input border border-border rounded-md transition-all duration-300 focus:scale-105 focus:shadow-glow focus:border-primary"
                      >
                        <option value="">Select project type</option>
                        <option>Container Homes/ Cabanas</option>
                        <option>Office Spaces</option>
                        <option>Restaurants & Cafés</option>
                        <option>Creative Studios</option>
                        <option>Mobile Solutions</option>
                        <option>Site-Specific Design</option>
                        <option>Storage Purposes</option>
                        <option>Warehouse Concepts</option>
                      </select>
                    </div>
                  </div>

                  <div className="group">
                    <label className="text-sm font-medium mb-2 block group-focus-within:text-primary transition-colors">Project Details</label>
                    <Textarea 
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder="Tell us about your vision, requirements, timeline, and budget..."
                      rows={5}
                      required
                      className="transition-all duration-300 focus:scale-105 focus:shadow-glow"
                    />
                  </div>

                  <Button 
                    type="submit"
                    size="lg" 
                    disabled={isSubmitting}
                    className="w-full gradient-orange shadow-glow relative overflow-hidden group"
                    onClick={handleButtonClick}
                  >
                    <span className="relative z-10 group-hover:scale-110 transition-transform duration-300">
                      {isSubmitting ? 'Sending...' : 'Send Project Inquiry'}
                    </span>
                    {ripples.map((ripple) => (
                      <span
                        key={ripple.id}
                        className="absolute bg-white/30 rounded-full animate-ripple pointer-events-none"
                        style={{
                          left: ripple.x - 10,
                          top: ripple.y - 10,
                          width: 20,
                          height: 20,
                        }}
                      />
                    ))}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};