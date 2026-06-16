import React from 'react';
import { motion } from 'framer-motion';
import { portfolioData } from '../data/portfolioData';
import { Mail, Phone, MapPin } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import { FiGithub, FiLinkedin } from 'react-icons/fi';

const Contact = () => {
  const { contact, location, socialLinks } = portfolioData.personalInfo;

  return (
    <section id="contact" className="section-padding relative">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold font-poppins mb-4">Get In <span className="text-gold">Touch</span></h2>
          <div className="w-20 h-1 bg-gradient-to-r from-royal to-gold rounded-full mx-auto" />
          <p className="mt-6 text-slate-400 max-w-2xl mx-auto">
            I'm currently looking for new opportunities. Whether you have a question, a project proposal, or just want to say hi, I'll try my best to get back to you!
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {/* Contact Information Cards */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="glass-card flex flex-col items-center text-center p-8 group hover:-translate-y-2 border border-white/5 hover:border-gold/30 transition-all duration-300"
          >
            <div className="w-16 h-16 rounded-full bg-gold/15 flex items-center justify-center group-hover:bg-gold/25 transition-colors mb-6 border border-gold/20">
              <Mail className="text-gold" size={32} />
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">Email Me</h3>
            <a href={`mailto:${contact.email}`} className="text-slate-400 hover:text-gold transition-colors font-medium break-all">
              {contact.email}
            </a>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
            className="glass-card flex flex-col items-center text-center p-8 group hover:-translate-y-2 border border-white/5 hover:border-gold/30 transition-all duration-300"
          >
            <div className="w-16 h-16 rounded-full bg-royal/15 flex items-center justify-center group-hover:bg-royal/25 transition-colors mb-6 border border-royal/20">
              <Phone className="text-royal-light" size={32} />
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">Call Me</h3>
            <a href={`tel:${contact.phone}`} className="text-slate-400 hover:text-royal transition-colors font-medium">
              +91 {contact.phone}
            </a>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="glass-card flex flex-col items-center text-center p-8 group hover:-translate-y-2 border border-white/5 hover:border-gold/30 transition-all duration-300"
          >
            <div className="w-16 h-16 rounded-full bg-[#25D366]/15 flex items-center justify-center group-hover:bg-[#25D366]/25 transition-colors mb-6 border border-[#25D366]/20">
              <FaWhatsapp className="text-[#25D366]" size={32} />
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">WhatsApp Me</h3>
            <a href="https://wa.me/916382761225" target="_blank" rel="noreferrer" className="text-slate-400 hover:text-[#25D366] transition-colors font-medium">
              Chat on WhatsApp
            </a>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.25 }}
            className="glass-card flex flex-col items-center text-center p-8 group hover:-translate-y-2 border border-white/5 hover:border-gold/30 transition-all duration-300"
          >
            <div className="w-16 h-16 rounded-full bg-gold/15 flex items-center justify-center group-hover:bg-gold/25 transition-colors mb-6 border border-gold/20">
              <MapPin className="text-gold" size={32} />
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">Location</h3>
            <p className="text-slate-400 font-medium">
              {location}
            </p>
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-16 glass-card p-10 md:p-14 text-center relative overflow-hidden group border border-white/5 hover:border-gold/20"
        >
          {/* Background glow for the CTA */}
          <div className="absolute inset-0 bg-gradient-to-r from-royal/10 via-transparent to-gold/10 opacity-50 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
          
          <h3 className="text-3xl md:text-4xl font-bold font-poppins mb-6 relative z-10">Let's build something <span className="text-gradient-gold">amazing</span> together.</h3>
          <p className="text-slate-400 max-w-2xl mx-auto mb-10 relative z-10 font-medium">
            Feel free to reach out for collaborations, full-time opportunities, or just to connect. I'm always open to discussing new ideas and exciting projects!
          </p>
          
          <div className="flex flex-wrap justify-center gap-6 relative z-10">
            <a href={socialLinks.linkedin} target="_blank" rel="noreferrer" className="btn-primary flex items-center gap-2">
              <FiLinkedin size={20} /> LinkedIn Network
            </a>
            <a href="https://wa.me/916382761225" target="_blank" rel="noreferrer" className="btn-outline flex items-center gap-2 border-[#25D366] text-[#25D366] hover:bg-[#25D366]/10">
              <FaWhatsapp size={20} /> WhatsApp Chat
            </a>
            <a href={socialLinks.github} target="_blank" rel="noreferrer" className="btn-outline flex items-center gap-2 border-slate-500 text-slate-300 hover:bg-slate-500/10">
              <FiGithub size={20} /> GitHub Profile
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
