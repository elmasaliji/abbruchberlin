import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Facebook, Instagram, Linkedin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-orange-600 rounded-lg flex items-center justify-center shadow-lg">
                <span className="text-white font-bold text-xl">MMG</span>
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-lg text-white">Abbruch Berlin</span>
                <span className="text-xs text-gray-400">MMG Facility Management</span>
              </div>
            </div>
            <p className="text-sm mb-4">
              Professionelle Abbrucharbeiten mit über 20 Jahren Erfahrung in Berlin und Brandenburg.
            </p>
            <div className="flex space-x-3">
              <a href="#" className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center hover:bg-orange-600 transition-colors">
                <Facebook size={16} />
              </a>
              <a href="#" className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center hover:bg-orange-600 transition-colors">
                <Instagram size={16} />
              </a>
              <a href="#" className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center hover:bg-orange-600 transition-colors">
                <Linkedin size={16} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-4">Schnellzugriff</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/" className="hover:text-orange-400 transition-colors">Home</Link>
              </li>
              <li>
                <Link to="/leistungen" className="hover:text-orange-400 transition-colors">Leistungen</Link>
              </li>
              <li>
                <Link to="/referenzen" className="hover:text-orange-400 transition-colors">Referenzen</Link>
              </li>
              <li>
                <Link to="/ueber-uns" className="hover:text-orange-400 transition-colors">Über uns</Link>
              </li>
              <li>
                <Link to="/karriere" className="hover:text-orange-400 transition-colors">Karriere</Link>
              </li>
              <li>
                <Link to="/soziales" className="hover:text-orange-400 transition-colors">Soziales</Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-4">Unsere Leistungen</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/leistung/abbrucharbeiten" className="hover:text-orange-400 transition-colors">Abbrucharbeiten</Link>
              </li>
              <li>
                <Link to="/leistung/entkernungsarbeiten" className="hover:text-orange-400 transition-colors">Entkernungsarbeiten</Link>
              </li>
              <li>
                <Link to="/leistung/rueckbau" className="hover:text-orange-400 transition-colors">Rückbau</Link>
              </li>
              <li>
                <Link to="/leistung/erdarbeiten" className="hover:text-orange-400 transition-colors">Erdarbeiten</Link>
              </li>
              <li>
                <Link to="/leistung/schadstoffe" className="hover:text-orange-400 transition-colors">Schadstoffsanierung</Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-4">Kontakt</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <MapPin size={18} className="text-orange-500 flex-shrink-0 mt-1" />
                <span>Straußstraße 6<br />12307 Berlin</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone size={18} className="text-orange-500 flex-shrink-0" />
                <a href="tel:+493021802582" className="hover:text-orange-400 transition-colors">
                  +49 30 218 025 82
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail size={18} className="text-orange-500 flex-shrink-0" />
                <a href="mailto:info@abbruchberlin.de" className="hover:text-orange-400 transition-colors">
                  info@abbruchberlin.de
                </a>
              </li>
            </ul>
            <div className="mt-4 pt-4 border-t border-gray-800">
              <p className="text-sm">
                <span className="text-white font-medium">Öffnungszeiten:</span><br />
                Mo-Fr: 07:00 - 18:00 Uhr
              </p>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-gray-800 mt-12 pt-8 text-sm text-center">
          <p>&copy; {new Date().getFullYear()} MMG Facility Management GmbH. Alle Rechte vorbehalten.</p>
          <div className="flex justify-center gap-4 mt-2">
            <Link to="/impressum" className="hover:text-orange-400 transition-colors">Impressum</Link>
            <span>|</span>
            <Link to="/datenschutz" className="hover:text-orange-400 transition-colors">Datenschutz</Link>
            <span>|</span>
            <Link to="/agb" className="hover:text-orange-400 transition-colors">AGB</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;