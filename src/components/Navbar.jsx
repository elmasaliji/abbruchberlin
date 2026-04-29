import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, Mail } from 'lucide-react';
import { Button } from './ui/button';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Leistungen', path: '/leistungen' },
    { name: 'Referenzen', path: '/referenzen' },
    { name: 'Über uns', path: '/ueber-uns' },
    { name: 'Karriere', path: '/karriere' },
    { name: 'Soziales', path: '/soziales' },
    { name: 'Kontakt', path: '/kontakt' }
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white shadow-lg' : 'bg-white/95 backdrop-blur-sm'
      }`}
    >
      {/* Top bar with contact info */}
      <div className="bg-gray-900 text-white py-2">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center text-sm">
            <div className="flex items-center gap-6">
              <a href="tel:+493021802582" className="flex items-center gap-2 hover:text-orange-400 transition-colors">
                <Phone size={14} />
                <span>+49 30 218 025 82</span>
              </a>
              <a href="mailto:info@abbruchberlin.de" className="flex items-center gap-2 hover:text-orange-400 transition-colors">
                <Mail size={14} />
                <span>info@abbruchberlin.de</span>
              </a>
            </div>
            <div className="hidden md:block">
              <span>Mo-Fr: 07:00 - 18:00 Uhr</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main navbar */}
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3">
            <img 
              src="https://cdn-ildkhdd.nitrocdn.com/tEBVUunlYjxwwBYteCMxDtviPivizkpl/assets/images/optimized/rev-d006b39/abbruchberlin.de/wp-content/uploads/2024/10/MMG-Facility-Abbruchberlin.png"
              alt="MMG Facility Management - Abbruch Berlin"
              className="h-12 w-auto"
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-1">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  location.pathname === link.path
                    ? 'text-orange-600 bg-orange-50'
                    : 'text-gray-700 hover:text-orange-600 hover:bg-gray-50'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden lg:block">
            <Button asChild style={{ backgroundColor: 'rgba(10, 152, 202, 0.95)' }} className="hover:opacity-90 text-white">
              <Link to="/kontakt">Angebot anfragen</Link>
            </Button>
          </div>

          {/* Mobile menu button */}
          <button
            className="lg:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-gray-200 shadow-lg">
          <div className="container mx-auto px-4 py-4 space-y-2">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`block px-4 py-3 rounded-lg text-sm font-medium transition-all ${
                  location.pathname === link.path
                    ? 'text-orange-600 bg-orange-50'
                    : 'text-gray-700 hover:bg-gray-50'
                }`}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            <Button asChild className="w-full text-white hover:opacity-90 mt-4" style={{ backgroundColor: 'rgba(10, 152, 202, 0.95)' }}>
              <Link to="/kontakt" onClick={() => setIsMobileMenuOpen(false)}>
                Angebot anfragen
              </Link>
            </Button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;