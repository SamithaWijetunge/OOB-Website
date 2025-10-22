import { Link } from 'react-router-dom';
import { Facebook, Instagram, Linkedin, Mail, Phone, MapPin } from 'lucide-react';
import footerBg from '@/assets/footer-background.jpg';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-secondary text-white">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src={footerBg} 
          alt="Footer background" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/80" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Company Info */}
          <div>
            <h3 className="text-2xl font-bold mb-4 text-gradient-orange">Out of the Box</h3>
            <p className="text-gray-300 mb-6 leading-relaxed">
              Revolutionizing sustainable, creative and practical spaces with innovative container solutions.
            </p>
            <div className="flex gap-4">
              <a 
                href="https://www.facebook.com/OutoftheBoxSriLanka/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-gradient-orange flex items-center justify-center transition-all duration-300 hover:scale-110"
                aria-label="Facebook"
              >
                <Facebook size={20} />
              </a>
              <a 
                href="https://www.instagram.com/outoftheboxsrilanka/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-gradient-orange flex items-center justify-center transition-all duration-300 hover:scale-110"
                aria-label="Instagram"
              >
                <Instagram size={20} />
              </a>
              <a 
                href="https://www.linkedin.com/company/outofthe-box/?viewAsMember=true" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-gradient-orange flex items-center justify-center transition-all duration-300 hover:scale-110"
                aria-label="LinkedIn"
              >
                <Linkedin size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Quick Links</h4>
            <ul className="space-y-3">
              <li>
                <Link to="/" onClick={scrollToTop} className="text-gray-300 hover:text-white hover:translate-x-1 inline-block transition-all duration-300">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/services" onClick={scrollToTop} className="text-gray-300 hover:text-white hover:translate-x-1 inline-block transition-all duration-300">
                  Services
                </Link>
              </li>
              <li>
                <Link to="/portfolio" onClick={scrollToTop} className="text-gray-300 hover:text-white hover:translate-x-1 inline-block transition-all duration-300">
                  Portfolio
                </Link>
              </li>
              <li>
                <Link to="/about" onClick={scrollToTop} className="text-gray-300 hover:text-white hover:translate-x-1 inline-block transition-all duration-300">
                  About
                </Link>
              </li>
              <li>
                <Link to="/contact" onClick={scrollToTop} className="text-gray-300 hover:text-white hover:translate-x-1 inline-block transition-all duration-300">
                  Contact
                </Link>
              </li>
              <li>
                <Link to="/customizer" onClick={scrollToTop} className="text-gray-300 hover:text-white hover:translate-x-1 inline-block transition-all duration-300">
                  Quotation Request
                </Link>
              </li>
            </ul>
          </div>

          {/* Our Services */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Our Services</h4>
            <ul className="space-y-3">
              <li>
                <Link to="/services/restaurants" onClick={scrollToTop} className="text-gray-300 hover:text-white hover:translate-x-1 inline-block transition-all duration-300">
                  Restaurants & Cafés
                </Link>
              </li>
              <li>
                <Link to="/services/office-spaces" onClick={scrollToTop} className="text-gray-300 hover:text-white hover:translate-x-1 inline-block transition-all duration-300">
                  Office Spaces
                </Link>
              </li>
              <li>
                <Link to="/services/creative-studios" onClick={scrollToTop} className="text-gray-300 hover:text-white hover:translate-x-1 inline-block transition-all duration-300">
                  Creative Studios
                </Link>
              </li>
              <li>
                <Link to="/services/mobile-solutions" onClick={scrollToTop} className="text-gray-300 hover:text-white hover:translate-x-1 inline-block transition-all duration-300">
                  Mobile Solutions
                </Link>
              </li>
              <li>
                <Link to="/services/site-specific" onClick={scrollToTop} className="text-gray-300 hover:text-white hover:translate-x-1 inline-block transition-all duration-300">
                  Site-Specific Design
                </Link>
              </li>
              <li>
                <Link to="/services/storage" onClick={scrollToTop} className="text-gray-300 hover:text-white hover:translate-x-1 inline-block transition-all duration-300">
                  Storage Solutions
                </Link>
              </li>
              <li>
                <Link to="/services/warehouse" onClick={scrollToTop} className="text-gray-300 hover:text-white hover:translate-x-1 inline-block transition-all duration-300">
                  Warehouse Solutions
                </Link>
              </li>
              <li>
                <Link to="/services/container-homes" onClick={scrollToTop} className="text-gray-300 hover:text-white hover:translate-x-1 inline-block transition-all duration-300">
                  Container Homes/ Cabanas
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin size={20} className="text-orange-500 flex-shrink-0 mt-1" />
                <span className="text-gray-300">
                  364 A Vaikkiya Waththa Rd,<br />
                  Kaduwela
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={20} className="text-orange-500 flex-shrink-0" />
                <a href="https://wa.me/94759320907" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-white transition-colors">
                  +94-75-932-0907
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={20} className="text-orange-500 flex-shrink-0" />
                <a href="mailto:hello@outofthebox.site" className="text-gray-300 hover:text-white transition-colors break-all">
                  hello@outofthebox.site
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 text-center">
          <p className="text-gray-400">
            © {new Date().getFullYear()} Out of the Box. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
