import { Navigation } from '@/components/Navigation';
import { ContactSection } from '@/components/ContactSection';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { MapPin } from 'lucide-react';
import { useIntersectionObserver } from '@/hooks/useIntersectionObserver';
import { useMagneticHover } from '@/hooks/useMagneticHover';
import FloatingContactButton from '@/components/FloatingContactButton';
import Footer from '@/components/Footer';
import officeIcon from '@/assets/office-icon.png';
import whatsappIcon from '@/assets/whatsapp-icon.webp';
import emailIcon from '@/assets/email-icon.png';
import businessIcon from '@/assets/business-icon.png';
const Contact = () => {
  const { ref: headerRef, isIntersecting: headerVisible } = useIntersectionObserver(0.2);
  const magneticHeader = useMagneticHover(0.1);
  
  const handleWhatsApp = () => {
    window.open('https://wa.me/94759320907?text=Hello%2C%20I%27m%20interested%20in%20your%20container%20solutions', '_blank');
  };

  const handleMaps = () => {
    window.open('https://www.google.com/maps/dir//364+A+Vaikkiya+Waththa+Rd,+Kaduwela/@6.9267368,79.9279717,12z/data=!4m8!4m7!1m0!1m5!1m1!1s0x3ae25420d8f32923:0x8da7cdc920d1101b!2m2!1d80.0103736!2d6.9267439?entry=ttu&g_ep=EgoyMDI1MTAwNC4wIKXMDSoASAFQAw%3D%3D', '_blank');
  };

  const contactInfo = [{
    icon: officeIcon,
    title: "Visit Our Office",
    details: ["364 A Vaikkiya Waththa Rd", "Kaduwela, Sri Lanka"],
    action: "Get Directions",
    onClick: handleMaps
  }, {
    icon: whatsappIcon,
    title: "WhatsApp Us",
    details: ["+94-75-932-0907"],
    action: "Chat on WhatsApp",
    onClick: handleWhatsApp
  }, {
    icon: emailIcon,
    title: "Email Us",
    details: ["hello@outofthebox.site", "projects@outofthebox.site"],
    action: "Send Email",
    onClick: () => window.location.href = 'mailto:hello@outofthebox.site'
  }, {
    icon: businessIcon,
    title: "Business Hours",
    details: [
      "Monday: 8:30 AM–5:30 PM",
      "Tuesday: 8:30 AM–5:30 PM",
      "Wednesday: 8:30 AM–5:30 PM",
      "Thursday: 8:30 AM–5:30 PM",
      "Friday: 8:30 AM–5:30 PM",
      "Saturday: Closed",
      "Sunday: Closed"
    ],
    action: "View Calendar",
    onClick: undefined
  }];
  return <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      
      <main className="pt-16">
        {/* Hero Section */}
        <section className="py-20 bg-gradient-to-b from-background to-secondary/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center" ref={headerRef}>
            <div ref={magneticHeader.ref} style={magneticHeader.style}>
              <h1 className={`text-5xl lg:text-6xl font-bold mb-6 transition-all duration-700 ${
                headerVisible ? 'opacity-100 animate-slide-in-down' : 'opacity-0'
              }`} style={{ animationDelay: '0.8s', animationFillMode: 'both' }}>
                Get In <span className="text-gradient-orange animate-glow">Touch</span>
              </h1>
            </div>
            <p className={`text-xl text-muted-foreground max-w-3xl mx-auto mb-8 transition-all duration-700 ${
              headerVisible ? 'opacity-100 animate-slide-in-up' : 'opacity-0'
            }`} style={{ animationDelay: '1.1s', animationFillMode: 'both' }}>
              Ready to transform your vision into reality? Contact our team of experts to discuss your container project. We're here to help bring your ideas to life.
            </p>
          </div>
        </section>

        {/* Contact Information */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
              {contactInfo.map((info, index) => <Card key={index} className={`text-center group hover:shadow-xl transition-all duration-700 border-2 border-primary/60 hover:border-primary hover:scale-105 hover:-translate-y-2 ${
                headerVisible ? 'opacity-100 animate-scale-in' : 'opacity-0'
              }`} style={{ animationDelay: `${1.4 + index * 0.1}s`, animationFillMode: 'both' }}>
                  <CardContent className="p-6">
                    <div className="w-20 h-20 mx-auto mb-4 group-hover:scale-110 transition-transform">
                      <img src={info.icon} alt={info.title} className="w-full h-full object-contain" />
                    </div>
                    <h3 className="text-lg font-semibold mb-3">{info.title}</h3>
                    <div className="space-y-1 mb-4">
                      {info.details.map((detail, detailIndex) => <p key={detailIndex} className="text-muted-foreground text-sm">{detail}</p>)}
                    </div>
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="w-full"
                      onClick={info.onClick}
                      disabled={!info.onClick}
                    >
                      {info.action}
                    </Button>
                  </CardContent>
                </Card>)}
            </div>
          </div>
        </section>

        {/* Contact Form Section */}
        <ContactSection />

        {/* Map Section */}
        <section className="py-20 bg-secondary/5">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold mb-4">Find Us</h2>
              <p className="text-xl text-muted-foreground">Located in Kaduwela</p>
            </div>
            
            <div className="bg-muted rounded-lg h-96 flex items-center justify-center">
              <div className="text-center">
                <MapPin className="h-16 w-16 mx-auto mb-4 text-primary" />
                <h3 className="text-xl font-semibold mb-2">364 A Vaikkiya Waththa Rd</h3>
                <p className="text-muted-foreground">Kaduwela, Sri Lanka</p>
                <Button variant="outline" className="mt-4" onClick={handleMaps}>
                  Open in Maps
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />

      {/* Floating Contact Button */}
      <FloatingContactButton />
    </div>;
};
export default Contact;