import React from 'react';
import { portfolioData } from '../data/portfolioData';
import { Mail, Heart } from 'lucide-react';
import { FiGithub, FiLinkedin } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';

const Footer = () => {
  const { name, socialLinks, contact } = portfolioData.personalInfo;
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative border-t border-white/10 bg-primary/80 backdrop-blur-md pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-12">
          {/* Brand */}
          <div className="text-2xl font-bold font-poppins tracking-tighter">
            <span className="text-white">Gunhal</span>
            <span className="text-gold">.B</span>
          </div>

          {/* Social Links */}
          <div className="flex gap-6">
            <a 
              href={socialLinks.github} 
              target="_blank" 
              rel="noreferrer"
              className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-slate-400 hover:bg-gold hover:text-primary transition-all duration-300"
              aria-label="GitHub Profile"
            >
              <FiGithub size={20} />
            </a>
            <a 
              href={socialLinks.linkedin} 
              target="_blank" 
              rel="noreferrer"
              className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-slate-400 hover:bg-gold hover:text-primary transition-all duration-300"
              aria-label="LinkedIn Profile"
            >
              <FiLinkedin size={20} />
            </a>
            <a 
              href="https://wa.me/916382761225" 
              target="_blank" 
              rel="noreferrer"
              className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-slate-400 hover:bg-[#25D366] hover:text-white transition-all duration-300"
              title="Chat on WhatsApp"
            >
              <FaWhatsapp size={20} />
            </a>
            <a 
              href={`mailto:${contact.email}`} 
              className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-slate-400 hover:bg-royal hover:text-white transition-all duration-300"
              aria-label="Email Address"
            >
              <Mail size={20} />
            </a>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent mb-8" />

        {/* Copyright */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-500 font-medium">
          <p>© {currentYear} {name}. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Built with <Heart size={14} className="text-red-500 fill-red-500 animate-pulse" /> using React.js & Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
