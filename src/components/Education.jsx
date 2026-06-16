import React from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';
import { GraduationCap, Calendar, Award } from 'lucide-react';

const Education = () => {
  const education = portfolioData.education;

  return (
    <section id="education" className="section-padding relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold font-poppins mb-4">Academic <span className="text-gold">Journey</span></h2>
          <div className="w-20 h-1 bg-gradient-to-r from-royal to-gold rounded-full mx-auto" />
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {education.map((edu, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="glass-card flex flex-col items-center text-center group border border-white/5 hover:border-gold/30"
            >
              <div className="w-16 h-16 rounded-2xl bg-gold/10 border border-gold/20 flex items-center justify-center mb-6 group-hover:bg-gold/20 transition-colors">
                <GraduationCap className="text-gold" size={32} />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">{edu.degree}</h3>
              <p className="text-gold text-sm font-medium mb-4">{edu.institution}</p>
              
              <div className="w-full space-y-4 mt-auto border-t border-white/5 pt-6">
                <div className="flex items-center justify-center gap-2 text-slate-400 text-sm">
                  <Calendar size={14} className="text-gold" />
                  <span>{edu.year}</span>
                </div>
                <div className="flex items-center justify-center gap-2">
                  <div className="px-4 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 flex items-center gap-2">
                    <Award size={14} className="text-cyan-400" />
                    <span className="text-cyan-400 font-bold">{edu.score}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
