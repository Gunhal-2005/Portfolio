import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';
import { ArrowRight, Download, Terminal, Code2, Database, Cpu } from 'lucide-react';

const Hero = () => {
  const { name, titles, heroText } = portfolioData.personalInfo;
  const [titleIndex, setTitleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setTitleIndex((prev) => (prev + 1) % titles.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [titles.length]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <section className="min-h-screen flex items-center justify-center pt-20 overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="space-y-6"
        >
          <motion.div variants={itemVariants} className="inline-block px-4 py-1 rounded-full bg-gold/10 border border-gold/20 text-gold text-sm font-medium">
            Welcome to my portfolio
          </motion.div>
          
          <motion.h1 variants={itemVariants} className="text-5xl md:text-7xl font-bold font-poppins leading-tight">
            Hi, I'm <br />
            <span className="text-gradient-gold">{name}</span>
          </motion.h1>

          <motion.div variants={itemVariants} className="flex items-center h-10 gap-2">
            <div className="relative flex items-center">
              <AnimatePresence mode="wait">
                <motion.span
                  key={titleIndex}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                  className="text-xl md:text-2xl font-medium text-slate-300"
                >
                  {titles[titleIndex]}
                </motion.span>
              </AnimatePresence>
              <motion.span 
                animate={{ opacity: [1, 0, 1] }}
                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                className="inline-block w-[3px] h-6 bg-gold ml-2 align-middle"
              />
            </div>
          </motion.div>

          <motion.p variants={itemVariants} className="text-lg text-slate-400 max-w-lg leading-relaxed">
            {heroText}
          </motion.p>

          <motion.div variants={itemVariants} className="flex flex-wrap gap-4 pt-4">
            <a href="#projects" className="btn-primary flex items-center gap-2 group">
              View Projects <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a href="/Gunhal_Resume.pdf?v=1" download="Gunhal_Resume.pdf" className="btn-outline flex items-center gap-2">
              Download Resume <Download size={18} />
            </a>
          </motion.div>

          <motion.div variants={itemVariants} className="flex gap-6 pt-8 text-slate-500">
            <div className="flex flex-col items-center gap-1 hover:text-royal transition-colors duration-300 cursor-default">
              <Code2 size={24} />
              <span className="text-[10px] uppercase tracking-widest font-semibold">Frontend</span>
            </div>
            <div className="flex flex-col items-center gap-1 hover:text-gold transition-colors duration-300 cursor-default">
              <Terminal size={24} />
              <span className="text-[10px] uppercase tracking-widest font-semibold">Backend</span>
            </div>
            <div className="flex flex-col items-center gap-1 hover:text-royal transition-colors duration-300 cursor-default">
              <Database size={24} />
              <span className="text-[10px] uppercase tracking-widest font-semibold">Database</span>
            </div>
            <div className="flex flex-col items-center gap-1 hover:text-gold transition-colors duration-300 cursor-default">
              <Cpu size={24} />
              <span className="text-[10px] uppercase tracking-widest font-semibold">ML</span>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="relative flex justify-center items-center"
        >
          {/* Profile Image Border Ring */}
          <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full border-4 border-royal/30 hover:border-gold/40 p-2 group transition-colors duration-500">
            <div className="w-full h-full rounded-full bg-gradient-to-tr from-royal/20 via-indigo-900/10 to-gold/20 overflow-hidden relative">
              <div className="absolute inset-0 bg-[url('/Profile-Image.png')] bg-cover bg-center" />
              {/* Animated glow */}
              <div className="absolute inset-0 bg-gold/10 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
            </div>
            
            {/* Floating Badges */}
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute -top-4 -right-4 p-3 glass-card rounded-xl border border-gold/30"
            >
              <div className="w-8 h-8 bg-royal/10 rounded-lg flex items-center justify-center">
                <Code2 className="text-royal" size={20} />
              </div>
            </motion.div>
            <motion.div 
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 5, repeat: Infinity, delay: 1 }}
              className="absolute -bottom-4 -left-4 p-3 glass-card rounded-xl border border-royal/30"
            >
              <div className="w-8 h-8 bg-gold/10 rounded-lg flex items-center justify-center">
                <Database className="text-gold" size={20} />
              </div>
            </motion.div>
          </div>

          {/* Decorative rings */}
          <div className="absolute inset-0 -z-10 border border-white/5 rounded-full scale-125 animate-pulse" />
          <div className="absolute inset-0 -z-10 border border-gold/5 rounded-full scale-150 animate-pulse delay-700" />
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
