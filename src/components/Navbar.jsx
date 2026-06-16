import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { FiGithub, FiLinkedin } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Experience', href: '#experience' },
    { name: 'Projects', href: '#projects' },
    { name: 'Education', href: '#education' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'glass py-3' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-2xl font-bold font-poppins tracking-tighter"
        >
          <span className="text-white">Gunhal</span>
          <span className="text-gold"> B</span>
        </motion.div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-8">
          <ul className="flex space-x-6 text-sm font-medium">
            {navLinks.map((link) => (
              <li key={link.name}>
                <a 
                  href={link.href} 
                  className="hover:text-gold transition-colors text-slate-300 font-semibold"
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
          <div className="flex items-center space-x-4 border-l border-white/10 pl-6">
            <a href="https://github.com/Gunhal-2005" target="_blank" rel="noreferrer" className="text-slate-400 hover:text-white transition-colors">
              <FiGithub size={20} />
            </a>
            <a href="https://www.linkedin.com/in/gunhal2005" target="_blank" rel="noreferrer" className="text-slate-400 hover:text-white transition-colors">
              <FiLinkedin size={20} />
            </a>
            <a href="https://wa.me/916382761225" target="_blank" rel="noreferrer" className="text-slate-400 hover:text-[#25D366] transition-colors" title="Chat on WhatsApp">
              <FaWhatsapp size={20} />
            </a>
          </div>
        </div>

        {/* Mobile Toggle */}
        <div className="md:hidden">
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="flex flex-col justify-center items-end w-8 h-8 gap-1.5 focus:outline-none group relative z-50"
            aria-label="Toggle menu"
          >
            <motion.span
              animate={isMobileMenuOpen ? { rotate: 45, y: 8, width: "24px" } : { rotate: 0, y: 0, width: "18px" }}
              transition={{ duration: 0.3 }}
              className="h-[1.5px] bg-white rounded-full group-hover:bg-gold transition-colors"
            />
            <motion.span
              animate={isMobileMenuOpen ? { opacity: 0, x: -10 } : { opacity: 1, x: 0 }}
              transition={{ duration: 0.2 }}
              className="w-6 h-[1.5px] bg-white rounded-full group-hover:bg-gold transition-colors"
            />
            <motion.span
              animate={isMobileMenuOpen ? { rotate: -45, y: -8, width: "24px" } : { rotate: 0, y: 0, width: "12px" }}
              transition={{ duration: 0.3 }}
              className="h-[1.5px] bg-white rounded-full group-hover:bg-gold transition-colors"
            />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="absolute top-[calc(100%+12px)] left-6 right-6 md:hidden glass rounded-2xl border border-white/10 overflow-hidden shadow-2xl z-50"
          >
            <motion.ul 
              initial="closed"
              animate="open"
              variants={{
                open: {
                  transition: { staggerChildren: 0.08, delayChildren: 0.1 }
                },
                closed: {
                  transition: { staggerChildren: 0.05, staggerDirection: -1 }
                }
              }}
              className="flex flex-col p-6 space-y-5"
            >
              {navLinks.map((link) => (
                <motion.li 
                  key={link.name}
                  variants={{
                    open: { opacity: 1, x: 0 },
                    closed: { opacity: 0, x: -20 }
                  }}
                >
                  <a 
                    href={link.href} 
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="block text-lg font-medium text-slate-300 hover:text-gold transition-all duration-300 transform hover:translate-x-2"
                  >
                    {link.name}
                  </a>
                </motion.li>
              ))}
              <motion.li 
                variants={{
                  open: { opacity: 1, y: 0 },
                  closed: { opacity: 0, y: 10 }
                }}
                className="flex gap-4 pt-5 border-t border-white/5"
              >
                <a href="https://github.com/Gunhal-2005" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 hover:bg-gold hover:text-primary transition-all duration-300">
                  <FiGithub size={18} />
                </a>
                <a href="https://www.linkedin.com/in/gunhal2005" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 hover:bg-gold hover:text-primary transition-all duration-300">
                  <FiLinkedin size={18} />
                </a>
                <a href="https://wa.me/916382761225" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 hover:bg-[#25D366] hover:text-white transition-all duration-300">
                  <FaWhatsapp size={18} />
                </a>
              </motion.li>
            </motion.ul>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
