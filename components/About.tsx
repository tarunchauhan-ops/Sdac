import React from 'react';
import { Link } from 'react-router-dom';
import { Icon } from './Icon';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-20 md:py-32 bg-stone-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row gap-16 items-center">
          
          {/* Image Side */}
          <div className="w-full md:w-1/2 relative">
            <div className="aspect-[4/5] bg-gray-200 rounded-sm overflow-hidden relative z-10">
              <img 
                src="https://picsum.photos/id/1074/800/1000" 
                alt="Shivam Dixit working on blueprints" 
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
            {/* Decorative element */}
            <div className="absolute -bottom-6 -right-6 w-3/4 h-3/4 border-2 border-terracotta-600/30 z-0" />
            
            <div className="absolute -bottom-10 -left-4 bg-white p-6 shadow-xl max-w-xs z-20 border-l-4 border-terracotta-600">
              <p className="font-serif italic text-charcoal text-lg">
                "Architecture is not just about building walls, but about sculpting light and space."
              </p>
              <p className="mt-2 text-sm font-bold text-gray-500">— Shivam Dixit</p>
            </div>
          </div>

          {/* Content Side */}
          <div className="w-full md:w-1/2">
            <div className="flex items-center space-x-2 mb-6">
              <span className="h-0.5 w-12 bg-terracotta-600"></span>
              <span className="text-terracotta-700 font-bold uppercase tracking-widest text-sm">About SDAC</span>
            </div>
            
            <h2 className="text-3xl md:text-5xl font-serif font-bold text-charcoal mb-8 leading-tight">
              A Decade of Excellence in Design & Construction
            </h2>
            
            <p className="text-gray-600 leading-relaxed mb-6">
              Founded by Shivam Dixit, SDAC has established itself as a premier firm bridging the gap between imaginative architectural design and grounded construction reality. We believe that a great design is only as good as its execution.
            </p>
            
            <p className="text-gray-600 leading-relaxed mb-10">
              Our studio operates on a philosophy of transparency and collaboration. Whether it's a luxury residence or a commercial complex, we bring the same level of rigorous planning, structural integrity, and aesthetic refinement to every project.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {[
                { title: "Design Philosophy", desc: "Form follows function, with a touch of elegance." },
                { title: "Construction Quality", desc: "Zero compromise on materials and engineering standards." },
                { title: "Client Centric", desc: "Your vision is our blueprint. We listen, then we build." },
                { title: "Sustainability", desc: "Eco-friendly practices and energy-efficient designs." }
              ].map((item, idx) => (
                <div key={idx} className="flex flex-col">
                  <h4 className="font-bold text-charcoal mb-2 flex items-center">
                    <Icon name="check-circle" size={16} className="text-terracotta-600 mr-2" />
                    {item.title}
                  </h4>
                  <p className="text-sm text-gray-500 pl-6">{item.desc}</p>
                </div>
              ))}
            </div>

            <div className="mt-10">
              <Link to="#contact" className="text-charcoal font-bold border-b-2 border-terracotta-600 pb-1 hover:text-terracotta-700 transition-colors">
                Meet the Team &rarr;
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};