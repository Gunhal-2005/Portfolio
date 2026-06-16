import React from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';
import { User, Target, Zap, Layout } from 'lucide-react';
import { SiMongodb, SiExpress, SiReact, SiNodedotjs } from 'react-icons/si';

const About = () => {
  const { text, highlights } = portfolioData.about;

  const icons = [Target, Zap, User, Layout];

  return (
    <section id="about" className="section-padding relative">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row gap-16 items-start">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="md:w-1/2 space-y-6"
          >
            <h2 className="text-4xl font-bold font-poppins">
              About <span className="text-gold">Me</span>
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-royal to-gold rounded-full" />
            <p className="text-lg text-slate-400 leading-relaxed">
              {text}
            </p>
            <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {highlights.map((highlight, index) => {
                const Icon = icons[index % icons.length];
                return (
                  <motion.div 
                    key={index}
                    whileHover={{ scale: 1.03, y: -2 }}
                    className="p-4 glass-card flex items-start gap-3 border border-white/5 hover:border-gold/30"
                  >
                    <Icon className="text-gold shrink-0" size={20} />
                    <span className="text-sm font-medium text-slate-300">{highlight}</span>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="md:w-1/2"
          >
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-royal to-gold rounded-2xl blur opacity-20 group-hover:opacity-45 transition duration-1000 group-hover:duration-200"></div>
              <div className="relative glass-card aspect-video flex items-center justify-center overflow-hidden border border-white/5 group-hover:border-gold/20">
                <div className="text-center p-8">
                  <h3 className="text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-royal via-indigo-400 to-gold mb-4 font-poppins tracking-tight drop-shadow-lg">MERN</h3>
                  <p className="text-slate-300 max-w-sm mx-auto font-medium">
                    Transforming ideas into robust full-stack applications with modern architecture and seamless performance.
                  </p>
                </div>
                
                {/* Floating Animated Icons */}
                <motion.div animate={{ y: [-10, 10, -10], rotate: [0, 10, 0] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }} className="absolute top-10 left-10 opacity-30 group-hover:opacity-100 group-hover:scale-110 transition-all duration-500">
                  <SiReact className="text-[#61DAFB]" size={48} />
                </motion.div>
                <motion.div animate={{ y: [10, -10, 10], rotate: [0, -10, 0] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }} className="absolute bottom-10 right-10 opacity-30 group-hover:opacity-100 group-hover:scale-110 transition-all duration-500">
                  <SiNodedotjs className="text-[#339933]" size={48} />
                </motion.div>
                <motion.div animate={{ y: [-8, 8, -8], rotate: [0, 5, 0] }} transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }} className="absolute top-10 right-10 opacity-30 group-hover:opacity-100 group-hover:scale-110 transition-all duration-500">
                  <SiMongodb className="text-[#47A248]" size={40} />
                </motion.div>
                <motion.div animate={{ y: [8, -8, 8], rotate: [0, -5, 0] }} transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }} className="absolute bottom-10 left-10 opacity-30 group-hover:opacity-100 group-hover:scale-110 transition-all duration-500">
                  <SiExpress className="text-white" size={40} />
                </motion.div>
                {/* Decorative dots */}
                <div className="absolute top-4 left-4 flex gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-red-500/50" />
                  <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/50" />
                  <div className="w-2.5 h-2.5 rounded-full bg-green-500/50" />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
