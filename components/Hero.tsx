import React from 'react';
import { Link } from 'react-router-dom';
import { TAGLINE, COMPANY_FULL_NAME } from '../constants';
import { Icon } from './Icon';

export const Hero: React.FC = () => {
  return (
    <div className="relative h-screen min-h-[600px] flex items-center bg-charcoal">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://picsum.photos/id/191/1920/1080" 
          alt="Modern Architecture" 
          className="w-full h-full object-cover opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal/90 via-charcoal/60 to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-20">
        <div className="max-w-3xl animate-fade-in-up">
          <h2 className="text-terracotta-500 font-bold tracking-widest uppercase text-sm mb-4">
            Since 2012
          </h2>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold text-white leading-tight mb-6">
            {TAGLINE.split('.').map((part, i) => (
               <span key={i} className="block">{part}.</span>
            ))}
          </h1>
          <p className="text-gray-300 text-lg md:text-xl mb-10 max-w-2xl leading-relaxed border-l-4 border-terracotta-600 pl-4">
            {COMPANY_FULL_NAME}. Transforming visions into enduring structures with precision and passion.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <Link 
              to="/#projects" 
              className="bg-terracotta-600 hover:bg-terracotta-700 text-white px-8 py-4 text-center rounded-sm font-semibold tracking-wide transition-all duration-300 shadow-lg hover:shadow-terracotta-900/20"
            >
              View Projects
            </Link>
            <Link 
              to="/#contact" 
              className="border-2 border-white hover:bg-white hover:text-charcoal text-white px-8 py-4 text-center rounded-sm font-semibold tracking-wide transition-all duration-300"
            >
              Get Consultation
            </Link>
          </div>

          <div className="mt-16 flex items-center space-x-8 text-white/80 text-sm font-medium">
             <div className="flex items-center">
                <Icon name="check-circle" size={18} className="text-terracotta-500 mr-2" />
                <span>50+ Projects Delivered</span>
             </div>
             <div className="flex items-center">
                <Icon name="check-circle" size={18} className="text-terracotta-500 mr-2" />
                <span>12+ Years Experience</span>
             </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce hidden md:block">
        <Icon name="arrow-right" className="transform rotate-90 text-white/50" size={32} />
      </div>
    </div>
  );
};