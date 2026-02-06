import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { PROJECTS } from '../constants';
import { Icon } from '../components/Icon';

export const ProjectDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const project = PROJECTS.find(p => p.id === id);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-stone-50">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-charcoal mb-4">Project Not Found</h2>
          <Link to="/" className="text-terracotta-600 hover:underline">Return Home</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-20 min-h-screen bg-stone-50">
      
      {/* Hero Banner for Project */}
      <div className="h-[50vh] md:h-[60vh] relative w-full overflow-hidden">
        <img 
          src={project.image} 
          alt={project.title} 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
          <div className="text-center text-white px-4 animate-fade-in-up">
            <span className="bg-terracotta-600 text-xs font-bold px-3 py-1 rounded-sm uppercase tracking-wider mb-4 inline-block">
              {project.category}
            </span>
            <h1 className="text-4xl md:text-6xl font-serif font-bold mb-2">{project.title}</h1>
            <p className="text-lg text-gray-200 flex items-center justify-center">
              <Icon name="map-pin" size={18} className="mr-2" /> {project.location}
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          {/* Main Content */}
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-bold text-charcoal mb-6">Project Overview</h2>
            <p className="text-gray-600 leading-relaxed text-lg mb-8">
              {project.description} 
              {/* Adding simulated extra text for detail feel */}
              This project exemplifies our commitment to quality and functional design. We focused on maximizing natural light and ensuring efficient flow throughout the space. The materials were selected for both durability and aesthetic appeal, creating a timeless look that stands out in the neighborhood.
            </p>
            
            <h3 className="text-xl font-bold text-charcoal mb-4">Key Features</h3>
            <ul className="list-disc list-inside text-gray-600 space-y-2 mb-10">
              <li>Modern architectural style with sustainable elements.</li>
              <li>High-grade RCC structure designed for earthquake resistance.</li>
              <li>Premium interior finishes with custom joinery work.</li>
              <li>Integrated smart lighting and ventilation systems.</li>
            </ul>

            <div className="grid grid-cols-2 gap-4">
               <img src={`https://picsum.photos/id/${parseInt(project.id.replace('p', '')) + 10}/800/600`} alt="Detail 1" className="rounded-sm w-full h-48 object-cover" />
               <img src={`https://picsum.photos/id/${parseInt(project.id.replace('p', '')) + 20}/800/600`} alt="Detail 2" className="rounded-sm w-full h-48 object-cover" />
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
             <div className="bg-white p-8 shadow-lg border-t-4 border-terracotta-600">
               <h3 className="text-xl font-bold text-charcoal mb-6">Project Details</h3>
               
               <div className="space-y-4">
                 <div className="border-b border-gray-100 pb-3">
                   <span className="block text-xs font-bold text-gray-400 uppercase tracking-wide">Client</span>
                   <span className="text-charcoal font-medium">Private Client</span>
                 </div>
                 <div className="border-b border-gray-100 pb-3">
                   <span className="block text-xs font-bold text-gray-400 uppercase tracking-wide">Location</span>
                   <span className="text-charcoal font-medium">{project.location}</span>
                 </div>
                 <div className="border-b border-gray-100 pb-3">
                   <span className="block text-xs font-bold text-gray-400 uppercase tracking-wide">Area</span>
                   <span className="text-charcoal font-medium">{project.area || 'N/A'}</span>
                 </div>
                 <div className="border-b border-gray-100 pb-3">
                   <span className="block text-xs font-bold text-gray-400 uppercase tracking-wide">Year Completed</span>
                   <span className="text-charcoal font-medium">{project.year || '2023'}</span>
                 </div>
                 <div className="pt-2">
                   <span className="block text-xs font-bold text-gray-400 uppercase tracking-wide">Scope</span>
                   <span className="text-charcoal font-medium">Architecture, Interior, Construction</span>
                 </div>
               </div>

               <Link 
                 to="/#contact" 
                 className="block w-full bg-charcoal text-white text-center py-3 mt-8 font-bold text-sm uppercase hover:bg-terracotta-600 transition-colors"
               >
                 Inquire About Similar
               </Link>
             </div>
          </div>

        </div>
      </div>
      
      {/* Navigation Back */}
      <div className="max-w-7xl mx-auto px-4 pb-20">
         <Link to="/#projects" className="inline-flex items-center text-terracotta-600 font-bold hover:underline">
           <Icon name="arrow-right" className="transform rotate-180 mr-2" /> Back to Projects
         </Link>
      </div>
    </div>
  );
};