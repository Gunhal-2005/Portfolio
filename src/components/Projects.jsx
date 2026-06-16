import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';
import { ExternalLink, X, Info } from 'lucide-react';
import { FiGithub } from 'react-icons/fi';

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null);
  const projects = portfolioData.projects;

  return (
    <section id="projects" className="section-padding">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold font-poppins mb-4">Featured <span className="text-gold">Projects</span></h2>
          <div className="w-20 h-1 bg-gradient-to-r from-royal to-gold rounded-full mx-auto" />
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative"
            >
              <div className="glass-card h-full flex flex-col overflow-hidden p-0 border border-white/5 hover:border-gold/30 transition-all duration-500">
                {/* Project Image Placeholder */}
                <div className="aspect-video bg-slate-800 relative overflow-hidden group-hover:scale-105 transition-transform duration-700">
                  <div className="absolute inset-0 bg-gradient-to-t from-primary to-transparent opacity-60" />
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                  />
                  {/* Overlay on hover */}
                  <div className="absolute inset-0 bg-royal/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                    <button 
                      onClick={() => setSelectedProject(project)}
                      className="p-3 bg-white text-primary rounded-full hover:scale-110 transition-transform"
                    >
                      <Info size={20} />
                    </button>
                    <a href={project.github} target="_blank" rel="noreferrer" className="p-3 bg-white text-primary rounded-full hover:scale-110 transition-transform">
                      <FiGithub size={20} />
                    </a>
                  </div>
                </div>

                <div className="p-6 flex flex-col flex-grow">
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tech.slice(0, 3).map((t, i) => (
                      <span key={i} className="text-[10px] font-bold uppercase tracking-widest text-gold bg-gold/10 px-2 py-0.5 rounded border border-gold/20">
                        {t}
                      </span>
                    ))}
                    {project.tech.length > 3 && <span className="text-[10px] text-slate-500">+{project.tech.length - 3}</span>}
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-gold transition-colors">{project.title}</h3>
                  <p className="text-slate-400 text-sm line-clamp-2 mb-6">
                    {project.description}
                  </p>
                  
                  <div className="mt-auto flex items-center justify-between">
                    <button 
                      onClick={() => setSelectedProject(project)}
                      className="text-sm font-semibold text-gold hover:underline underline-offset-4 flex items-center gap-1"
                    >
                      Learn More <Info size={14} />
                    </button>
                    <div className="flex gap-3">
                      <a href={project.github} className="text-slate-400 hover:text-white transition-colors">
                        <FiGithub size={18} />
                      </a>
                      <a href={project.demo} className="text-slate-400 hover:text-white transition-colors">
                        <ExternalLink size={18} />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Project Modal */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="absolute inset-0 bg-primary/80 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative glass-card max-w-2xl w-full p-8 overflow-y-auto max-h-[90vh] border border-gold/30"
            >
              <button 
                onClick={() => setSelectedProject(null)}
                className="absolute top-4 right-4 text-slate-400 hover:text-white"
              >
                <X size={24} />
              </button>
              
              <div className="aspect-video w-full rounded-xl overflow-hidden mb-6 bg-slate-800">
                 <img 
                  src={selectedProject.image} 
                  alt={selectedProject.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="space-y-4">
                <div className="flex flex-wrap gap-2">
                  {selectedProject.tech.map((t, i) => (
                    <span key={i} className="text-xs font-bold uppercase tracking-widest text-gold bg-gold/10 px-3 py-1 rounded-full border border-gold/20">
                      {t}
                    </span>
                  ))}
                </div>
                <h3 className="text-3xl font-bold font-poppins text-white">{selectedProject.title}</h3>
                <p className="text-slate-400 leading-relaxed">
                  {selectedProject.description}
                </p>
                <div className="flex flex-wrap gap-4 pt-4">
                  <a href={selectedProject.github} target="_blank" rel="noreferrer" className="btn-primary flex items-center gap-2">
                    <FiGithub size={18} /> View Source
                  </a>
                  <a href={selectedProject.demo} target="_blank" rel="noreferrer" className="btn-outline flex items-center gap-2">
                    <ExternalLink size={18} /> Live Demo
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Projects;
