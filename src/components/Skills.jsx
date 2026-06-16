import React from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';
import { 
  SiHtml5, SiCss, SiJavascript, SiTypescript, SiBootstrap, SiReact, 
  SiNodedotjs, SiExpress, SiNestjs, SiMongodb, SiPostgresql, 
  SiPython, SiCanva, SiFigma, SiInkscape 
} from 'react-icons/si';
import { FaBrain, FaCode } from 'react-icons/fa';

const iconMap = {
  "HTML": <SiHtml5 className="text-[#E34F26]" size={40} />,
  "CSS": <SiCss className="text-[#1572B6]" size={40} />,
  "JavaScript": <SiJavascript className="text-[#F7DF1E]" size={40} />,
  "TypeScript": <SiTypescript className="text-[#3178C6]" size={40} />,
  "Bootstrap 5": <SiBootstrap className="text-[#7952B3]" size={40} />,
  "React.js": <SiReact className="text-[#61DAFB]" size={40} />,
  "Node.js": <SiNodedotjs className="text-[#339933]" size={40} />,
  "Express.js": <SiExpress className="text-white" size={40} />,
  "NestJS": <SiNestjs className="text-[#E0234E]" size={40} />,
  "MongoDB": <SiMongodb className="text-[#47A248]" size={40} />,
  "PostgreSQL": <SiPostgresql className="text-[#4169E1]" size={40} />,
  "Python Basics": <SiPython className="text-[#3776AB]" size={40} />,
  "Machine Learning Fundamentals": <FaBrain className="text-[#FF9900]" size={40} />,
  "Canva": <SiCanva className="text-[#00C4CC]" size={40} />,
  "Figma": <SiFigma className="text-[#F24E1E]" size={40} />,
  "Inkscape": <SiInkscape className="text-white" size={40} />,
};

const getIcon = (name) => {
  return iconMap[name] || <FaCode className="text-gold" size={40} />;
};

const Skills = () => {
  const skills = portfolioData.skills;

  return (
    <section id="skills" className="section-padding">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold font-poppins mb-4">Technical <span className="text-gold">Skills</span></h2>
          <div className="w-20 h-1 bg-gradient-to-r from-royal to-gold rounded-full mx-auto" />
        </div>

        <div className="grid md:grid-cols-2 gap-10">
          {skills.map((category, catIndex) => (
            <motion.div 
              key={catIndex}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: catIndex * 0.1 }}
              className="glass-card border border-white/5"
            >
              <h3 className="text-xl font-bold font-poppins text-white mb-8 border-b border-gold/20 pb-2 inline-block">
                {category.category}
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {category.items.map((skill, skillIndex) => (
                  <motion.div 
                    key={skillIndex} 
                    whileHover={{ scale: 1.05, y: -5 }}
                    className="flex flex-col items-center justify-center p-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all duration-300 gap-3 group cursor-default"
                  >
                    <div className="group-hover:scale-110 transition-transform duration-300 drop-shadow-lg">
                      {getIcon(skill.name)}
                    </div>
                    <span className="text-xs sm:text-sm font-medium text-slate-300 text-center group-hover:text-white transition-colors">
                      {skill.name === "Machine Learning Fundamentals" ? "Machine Learning" : skill.name}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
