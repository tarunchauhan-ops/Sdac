import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Icon } from './Icon';
import { COMPANY_NAME } from '../constants';

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/#about' },
    { name: 'Services', path: '/#services' },
    { name: 'Projects', path: '/#projects' },
    { name: 'Contact', path: '/#contact' },
  ];

  return (
    <nav 
      className={`fixed w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white shadow-md py-3' : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link to="/" className="flex items-center group">
             <div className="bg-charcoal text-white font-bold text-xl p-2 mr-2 group-hover:bg-terracotta-600 transition-colors">
               SD
             </div>
             <span className={`font-serif font-bold text-2xl tracking-tight ${isScrolled ? 'text-charcoal' : 'text-charcoal md:text-white'}`}>
               {COMPANY_NAME}
             </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex space-x-8 items-center">
            {navLinks.map((link) => (
              <Link 
                key={link.name} 
                to={link.path}
                className={`text-sm font-medium uppercase tracking-wide hover:text-terracotta-600 transition-colors ${
                  isScrolled ? 'text-charcoal' : 'text-white/90 hover:text-white'
                }`}
              >
                {link.name}
              </Link>
            ))}
            <Link 
              to="#contact"
              className="bg-terracotta-600 hover:bg-terracotta-700 text-white px-5 py-2.5 rounded-sm font-medium text-sm transition-colors"
            >
              Get Quote
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button 
              onClick={() => setIsOpen(!isOpen)}
              className={`p-2 focus:outline-none ${isScrolled ? 'text-charcoal' : 'text-charcoal'}`} // Always dark on mobile for visibility against white menu or handle transparent better? Actually mobile button should likely be visible.
              aria-label="Toggle menu"
            >
               {/* Force color adjustment for contrast if transparent header on mobile */}
               <div className={`p-1 rounded ${!isScrolled && 'bg-white/80 backdrop-blur-sm'}`}>
                 <Icon name={isOpen ? 'x' : 'menu'} className="text-charcoal" />
               </div>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav Overlay */}
      <div 
        className={`md:hidden fixed inset-0 bg-white z-40 transform transition-transform duration-300 ease-in-out ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
        style={{ top: '0', paddingTop: '80px' }}
      >
        <div className="flex flex-col px-6 space-y-6">
           {navLinks.map((link) => (
              <Link 
                key={link.name} 
                to={link.path}
                className="text-2xl font-serif font-medium text-charcoal border-b border-gray-100 pb-4"
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            <Link 
              to="#contact"
              className="bg-terracotta-600 text-white text-center py-4 text-lg font-medium mt-4"
              onClick={() => setIsOpen(false)}
            >
              Get a Free Consultation
            </Link>
        </div>
      </div>
    </nav>
  );
};