import React from 'react';
import { WHY_CHOOSE_US } from '../constants';
import { Icon } from './Icon';

export const WhyChooseUs: React.FC = () => {
  return (
    <section className="py-20 md:py-32 bg-stone-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          <div className="w-full lg:w-1/2">
             <span className="text-terracotta-700 font-bold uppercase tracking-widest text-sm mb-2 block">Why SDAC</span>
             <h2 className="text-3xl md:text-5xl font-serif font-bold text-charcoal mb-8">
               Building with Integrity & Expertise
             </h2>
             <p className="text-gray-600 mb-10 leading-relaxed">
               Construction is a complex process. We simplify it for you by bringing professional architectural oversight to every phase of building. Here is why clients trust us with their dream projects.
             </p>

             <div className="space-y-8">
               {WHY_CHOOSE_US.map((item, index) => (
                 <div key={index} className="flex">
                   <div className="flex-shrink-0 mr-4">
                     <div className="w-10 h-10 rounded-full bg-terracotta-100 text-terracotta-700 flex items-center justify-center font-bold">
                       {index + 1}
                     </div>
                   </div>
                   <div>
                     <h4 className="text-lg font-bold text-charcoal mb-2">{item.title}</h4>
                     <p className="text-gray-500 text-sm">{item.description}</p>
                   </div>
                 </div>
               ))}
             </div>
          </div>

          <div className="w-full lg:w-1/2 relative h-full min-h-[500px]">
            <div className="absolute top-0 right-0 w-4/5 h-4/5">
              <img 
                src="https://picsum.photos/id/192/800/800" 
                alt="Construction Site Meeting" 
                className="w-full h-full object-cover rounded-sm shadow-2xl"
              />
            </div>
            <div className="absolute bottom-0 left-0 w-3/5 h-3/5 border-8 border-stone-100">
              <img 
                src="https://picsum.photos/id/449/600/600" 
                alt="Architectural Blueprint" 
                className="w-full h-full object-cover rounded-sm shadow-xl"
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};