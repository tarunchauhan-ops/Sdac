import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { PROJECTS } from '../constants';
import { ProjectCategory } from '../types';
import { Icon } from './Icon';

export const Projects: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const categories = ['All', ...Object.values(ProjectCategory)];
  
  const filteredProjects = activeCategory === 'All' 
    ? PROJECTS 
    : PROJECTS.filter(p => p.category === activeCategory);

  return (
    <section id="projects" className="py-20 md:py-32 bg-charcoal text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16">
          <div className="max-w-2xl">
            <span className="text-terracotta-500 font-bold uppercase tracking-widest text-sm mb-2 block">Our Portfolio</span>
            <h2 className="text-3xl md:text-5xl font-serif font-bold text-white mb-6">Featured Projects</h2>
            <p className="text-gray-400">Explore a selection of our finest work across residential and commercial sectors.</p>
          </div>
          
          {/* Filter Buttons */}
          <div className="flex flex-wrap gap-2 mt-8 md:mt-0">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2 text-sm font-medium rounded-sm transition-all ${
                  activeCategory === cat 
                    ? 'bg-terracotta-600 text-white' 
                    : 'bg-white/10 text-gray-300 hover:bg-white/20'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <Link 
              to={`/project/${project.id}`} 
              key={project.id}
              className="group block bg-stone-900 rounded-sm overflow-hidden hover:transform hover:-translate-y-2 transition-all duration-500"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 opacity-90 group-hover:opacity-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
                
                <div className="absolute top-4 right-4 bg-terracotta-600 text-white text-xs font-bold px-3 py-1 rounded-sm uppercase tracking-wider">
                  {project.category}
                </div>
              </div>
              
              <div className="p-6 relative">
                 <h3 className="text-xl font-bold text-white mb-2 group-hover:text-terracotta-500 transition-colors">
                   {project.title}
                 </h3>
                 <div className="flex items-center text-gray-400 text-sm mb-4">
                   <Icon name="map-pin" size={14} className="mr-2" />
                   {project.location}
                 </div>
                 
                 <div className="flex items-center text-sm font-medium text-terracotta-500 mt-4">
                   View Details <Icon name="arrow-right" size={16} className="ml-2 transform group-hover:translate-x-1 transition-transform" />
                 </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};