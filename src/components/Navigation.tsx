import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Menu, X } from 'lucide-react';
import { ThemeToggle } from './ThemeToggle';

export const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center">
            <Link to="/" className="flex items-center">
              <img 
                src="/OOB_LOGO.png" 
                alt="Out of the Box Logo" 
                className="h-40 w-auto"
              />
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <Link 
              to="/" 
              className={`text-foreground hover:text-primary transition-colors ${location.pathname === '/' ? 'text-primary font-medium' : ''}`}
            >
              Home
            </Link>
            <Link 
              to="/services" 
              className={`text-foreground hover:text-primary transition-colors ${location.pathname === '/services' ? 'text-primary font-medium' : ''}`}
            >
              Services
            </Link>
            <Link 
              to="/portfolio" 
              className={`text-foreground hover:text-primary transition-colors ${location.pathname === '/portfolio' ? 'text-primary font-medium' : ''}`}
            >
              Portfolio
            </Link>
            <Link 
              to="/about" 
              className={`text-foreground hover:text-primary transition-colors ${location.pathname === '/about' ? 'text-primary font-medium' : ''}`}
            >
              About
            </Link>
            <Link 
              to="/contact" 
              className={`text-foreground hover:text-primary transition-colors ${location.pathname === '/contact' ? 'text-primary font-medium' : ''}`}
            >
              Contact
            </Link>
            <Link 
              to="/customizer" 
              className={`text-foreground hover:text-primary transition-colors ${location.pathname === '/customizer' ? 'text-primary font-medium' : ''}`}
            >
              Quotation Request
            </Link>
            <ThemeToggle />
            <Link to="/customizer">
              <Button variant="default" className="gradient-orange shadow-glow">
                Get Started
              </Button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center space-x-2">
            <ThemeToggle />
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden border-t border-border/50">
            <div className="px-2 pt-2 pb-3 space-y-1 bg-background/90">
              <Link 
                to="/" 
                className={`block px-3 py-2 text-foreground hover:text-primary ${location.pathname === '/' ? 'text-primary font-medium' : ''}`}
                onClick={() => setIsOpen(false)}
              >
                Home
              </Link>
              <Link 
                to="/services" 
                className={`block px-3 py-2 text-foreground hover:text-primary ${location.pathname === '/services' ? 'text-primary font-medium' : ''}`}
                onClick={() => setIsOpen(false)}
              >
                Services
              </Link>
              <Link 
                to="/portfolio" 
                className={`block px-3 py-2 text-foreground hover:text-primary ${location.pathname === '/portfolio' ? 'text-primary font-medium' : ''}`}
                onClick={() => setIsOpen(false)}
              >
                Portfolio
              </Link>
              <Link 
                to="/about" 
                className={`block px-3 py-2 text-foreground hover:text-primary ${location.pathname === '/about' ? 'text-primary font-medium' : ''}`}
                onClick={() => setIsOpen(false)}
              >
                About
              </Link>
              <Link 
                to="/contact" 
                className={`block px-3 py-2 text-foreground hover:text-primary ${location.pathname === '/contact' ? 'text-primary font-medium' : ''}`}
                onClick={() => setIsOpen(false)}
              >
                Contact
              </Link>
              <Link 
                to="/customizer" 
                className={`block px-3 py-2 text-foreground hover:text-primary ${location.pathname === '/customizer' ? 'text-primary font-medium' : ''}`}
                onClick={() => setIsOpen(false)}
              >
                Quotation Request
              </Link>
               <div className="px-3 py-2">
                 <Link to="/customizer" onClick={() => setIsOpen(false)}>
                   <Button variant="default" className="w-full gradient-orange">
                     Get Started
                   </Button>
                 </Link>
               </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};