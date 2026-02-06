import React, { useState } from 'react';
import { CONTACT_ADDRESS, CONTACT_EMAIL, CONTACT_PHONE } from '../constants';
import { Icon } from './Icon';

export const Contact: React.FC = () => {
  const [formState, setFormState] = useState({ name: '', email: '', phone: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate form submission
    alert(`Thank you ${formState.name}! We will contact you soon.`);
    setFormState({ name: '', email: '', phone: '', message: '' });
  };

  return (
    <section id="contact" className="py-20 md:py-32 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-terracotta-700 font-bold uppercase tracking-widest text-sm mb-2 block">Get In Touch</span>
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-charcoal">Let's Build Something Great</h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 bg-stone-50 rounded-lg overflow-hidden shadow-2xl">
          
          {/* Contact Info */}
          <div className="bg-charcoal text-white p-10 md:p-16 flex flex-col justify-between">
            <div>
              <h3 className="text-2xl font-bold font-serif mb-8">Contact Information</h3>
              <p className="text-gray-400 mb-10 leading-relaxed">
                Ready to start your project? Fill out the form or reach us directly. We are always ready to discuss new ideas.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-start">
                  <Icon name="map-pin" className="text-terracotta-500 mr-4 mt-1" />
                  <div>
                    <h4 className="font-bold text-sm text-gray-200">Our Office</h4>
                    <p className="text-gray-400 text-sm mt-1">{CONTACT_ADDRESS}</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <Icon name="phone" className="text-terracotta-500 mr-4 mt-1" />
                  <div>
                    <h4 className="font-bold text-sm text-gray-200">Phone</h4>
                    <p className="text-gray-400 text-sm mt-1">{CONTACT_PHONE}</p>
                    <p className="text-gray-500 text-xs mt-1">Mon-Sat, 9am - 7pm</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <Icon name="mail" className="text-terracotta-500 mr-4 mt-1" />
                  <div>
                    <h4 className="font-bold text-sm text-gray-200">Email</h4>
                    <p className="text-gray-400 text-sm mt-1">{CONTACT_EMAIL}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-12">
               {/* Embed Map Placeholder */}
               <div className="w-full h-48 bg-gray-800 rounded-sm flex items-center justify-center text-gray-500 text-sm uppercase tracking-wider">
                 <Icon name="map-pin" className="mr-2" /> Google Map Embed
               </div>
            </div>
          </div>

          {/* Form */}
          <div className="p-10 md:p-16 bg-white">
            <h3 className="text-2xl font-bold font-serif text-charcoal mb-6">Send us a message</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">Your Name</label>
                  <input 
                    type="text" 
                    id="name"
                    required
                    className="w-full border-b border-gray-300 py-2 focus:outline-none focus:border-terracotta-600 transition-colors bg-transparent"
                    placeholder="John Doe"
                    value={formState.name}
                    onChange={(e) => setFormState({...formState, name: e.target.value})}
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                  <input 
                    type="tel" 
                    id="phone"
                    required
                    className="w-full border-b border-gray-300 py-2 focus:outline-none focus:border-terracotta-600 transition-colors bg-transparent"
                    placeholder="+91 98765 43210"
                    value={formState.phone}
                    onChange={(e) => setFormState({...formState, phone: e.target.value})}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                <input 
                  type="email" 
                  id="email"
                  required
                  className="w-full border-b border-gray-300 py-2 focus:outline-none focus:border-terracotta-600 transition-colors bg-transparent"
                  placeholder="john@example.com"
                  value={formState.email}
                  onChange={(e) => setFormState({...formState, email: e.target.value})}
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">Project Details</label>
                <textarea 
                  id="message"
                  rows={4}
                  required
                  className="w-full border-b border-gray-300 py-2 focus:outline-none focus:border-terracotta-600 transition-colors bg-transparent resize-none"
                  placeholder="Tell us about your project requirements..."
                  value={formState.message}
                  onChange={(e) => setFormState({...formState, message: e.target.value})}
                ></textarea>
              </div>

              <button 
                type="submit"
                className="bg-charcoal text-white px-8 py-4 w-full md:w-auto font-semibold uppercase tracking-wide hover:bg-terracotta-600 transition-colors shadow-lg"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};