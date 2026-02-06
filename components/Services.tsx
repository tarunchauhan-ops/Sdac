import React from 'react';
import { SERVICES } from '../constants';
import { Icon } from './Icon';

export const Services: React.FC = () => {
  return (
    <section id="services" className="py-20 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-terracotta-700 font-bold uppercase tracking-widest text-sm mb-2 block">Our Expertise</span>
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-charcoal mb-6">Comprehensive Building Solutions</h2>
          <p className="text-gray-500">From the first sketch to the final coat of paint, we handle every aspect of your project with professional diligence.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((service) => (
            <div 
              key={service.id} 
              className="group p-8 border border-gray-100 bg-stone-50 hover:bg-white hover:shadow-xl hover:shadow-gray-200/50 transition-all duration-300 rounded-sm relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-1 h-0 bg-terracotta-600 group-hover:h-full transition-all duration-300"></div>
              
              <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center mb-6 text-terracotta-600 shadow-sm group-hover:bg-terracotta-600 group-hover:text-white transition-colors">
                <Icon name={service.iconName} size={28} />
              </div>
              
              <h3 className="text-xl font-bold text-charcoal mb-3 group-hover:text-terracotta-700 transition-colors">{service.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed mb-6">
                {service.description}
              </p>
              
              <div className="flex items-center text-sm font-semibold text-charcoal opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                <span>Learn More</span>
                <Icon name="arrow-right" size={16} className="ml-2" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};