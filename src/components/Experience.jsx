import React from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';
import { Briefcase } from 'lucide-react';

const Experience = () => {
  const experiences = portfolioData.experience;

  return (
    <section id="experience" className="section-padding relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold font-poppins mb-4">Professional <span className="text-gold">Experience</span></h2>
          <div className="w-20 h-1 bg-gradient-to-r from-royal to-gold rounded-full mx-auto" />
        </div>

        <div className="relative border-l-2 border-white/10 ml-4 md:ml-12 pl-8 md:pl-12 space-y-12">
          {experiences.map((exp, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              {/* Timeline dot */}
              <div className="absolute -left-[41px] md:-left-[57px] top-1 w-6 h-6 rounded-full bg-primary border-2 border-gold flex items-center justify-center shadow-[0_0_15px_rgba(212,175,55,0.4)]">
                <Briefcase size={12} className="text-gold" />
              </div>

              <div className="glass-card max-w-3xl border border-white/5 hover:border-gold/20 group">
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-4 gap-2">
                  <div>
                    <h3 className="text-xl font-bold text-white group-hover:text-gold transition-colors">{exp.role}</h3>
                    <p className="text-gold font-medium">{exp.company}</p>
                  </div>
                  <span className="text-xs font-semibold px-3 py-1 bg-white/5 border border-white/10 rounded-full text-slate-400">
                    {exp.duration}
                  </span>
                </div>
                <p className="text-slate-400 leading-relaxed">
                  {exp.description}
                </p>
                <div className="mt-6 flex flex-wrap gap-2 opacity-50 group-hover:opacity-100 transition-opacity">
                  <span className="px-2 py-1 bg-gold/10 text-[10px] uppercase tracking-wider rounded border border-gold/20 text-gold">Learning</span>
                  <span className="px-2 py-1 bg-royal/10 text-[10px] uppercase tracking-wider rounded border border-royal/20 text-royal">Development</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
