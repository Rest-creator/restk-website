import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import restkLogo from '@/assets/restk-logo.jpg';

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Services', path: '/services' },
  { name: 'Contact', path: '/contact' },
];

export const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      <nav className="flex items-center justify-between p-4 md:p-6 lg:p-8">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3 z-50">
          <img 
            src={restkLogo} 
            alt="RESTK Solutions Logo" 
            className="h-10 md:h-12 w-auto object-contain rounded-lg shadow-glow"
          />
          <span className="font-heading font-bold text-lg md:text-xl text-foreground hidden sm:block">
            RESTK
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`font-body text-sm uppercase tracking-wider transition-colors hover:text-primary ${
                location.pathname === link.path ? 'text-primary font-semibold' : 'text-foreground/80'
              }`}
            >
              {link.name}
            </Link>
          ))}
          <Link
            to="/contact"
            className="px-6 py-2 bg-primary text-primary-foreground font-heading font-semibold text-sm rounded-lg hover:bg-primary/90 transition-colors shadow-glow"
          >
            Get Started
          </Link>
        </div>

        {/* Hamburger Menu Button */}
        <button
          onClick={toggleMenu}
          className="md:hidden z-50 p-2 text-foreground hover:text-primary transition-colors"
          aria-label={isOpen ? 'Close menu' : 'Open menu'}
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 bg-background/95 backdrop-blur-xl md:hidden transition-all duration-300 ${
          isOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
        }`}
      >
        <div className="flex flex-col items-center justify-center h-full gap-8">
          {navLinks.map((link, index) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setIsOpen(false)}
              className={`font-heading text-2xl font-semibold transition-all duration-300 hover:text-primary ${
                location.pathname === link.path ? 'text-primary' : 'text-foreground'
              }`}
              style={{
                animationDelay: `${index * 100}ms`,
                animation: isOpen ? 'fade-up 0.5s ease-out forwards' : 'none',
              }}
            >
              {link.name}
            </Link>
          ))}
          <Link
            to="/contact"
            onClick={() => setIsOpen(false)}
            className="mt-4 px-8 py-3 bg-primary text-primary-foreground font-heading font-semibold rounded-lg hover:bg-primary/90 transition-colors shadow-glow"
            style={{
              animationDelay: '400ms',
              animation: isOpen ? 'fade-up 0.5s ease-out forwards' : 'none',
            }}
          >
            Start Your Clarity Audit
          </Link>
        </div>
      </div>
    </header>
  );
};
