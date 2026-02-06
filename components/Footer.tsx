import React from 'react';
import { Link } from 'react-router-dom';
import { COMPANY_NAME, COMPANY_FULL_NAME, CONTACT_ADDRESS, CONTACT_EMAIL, CONTACT_PHONE } from '../constants';
import { Icon } from './Icon';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-charcoal text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          
          {/* Brand Info */}
          <div>
            <h3 className="text-2xl font-serif font-bold mb-4">{COMPANY_NAME}</h3>
            <p className="text-gray-400 text-sm leading-relaxed mb-6 max-w-sm">
              {COMPANY_FULL_NAME}. Bringing visions to life with precision engineering and timeless architectural design.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Icon name="instagram" size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Icon name="facebook" size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Icon name="linkedin" size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-medium mb-6 border-l-2 border-terracotta-600 pl-3">Explore</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li><Link to="/#about" className="hover:text-terracotta-500 transition-colors">About Us</Link></li>
              <li><Link to="/#services" className="hover:text-terracotta-500 transition-colors">Our Services</Link></li>
              <li><Link to="/#projects" className="hover:text-terracotta-500 transition-colors">Portfolio</Link></li>
              <li><Link to="/#contact" className="hover:text-terracotta-500 transition-colors">Contact</Link></li>
              <li><a href="#" className="hover:text-terracotta-500 transition-colors">Careers</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-medium mb-6 border-l-2 border-terracotta-600 pl-3">Contact Us</h4>
            <div className="space-y-4 text-sm text-gray-400">
              <div className="flex items-start">
                <Icon name="map-pin" size={18} className="mr-3 mt-1 flex-shrink-0 text-terracotta-500" />
                <span>{CONTACT_ADDRESS}</span>
              </div>
              <div className="flex items-center">
                <Icon name="phone" size={18} className="mr-3 flex-shrink-0 text-terracotta-500" />
                <a href={`tel:${CONTACT_PHONE.replace(/\s/g, '')}`}>{CONTACT_PHONE}</a>
              </div>
              <div className="flex items-center">
                <Icon name="mail" size={18} className="mr-3 flex-shrink-0 text-terracotta-500" />
                <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-16 pt-8 text-center text-xs text-gray-500">
          <p>&copy; {new Date().getFullYear()} {COMPANY_FULL_NAME}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};