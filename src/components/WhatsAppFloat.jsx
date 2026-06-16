import React from 'react';
import { motion } from 'framer-motion';
import { FaWhatsapp } from 'react-icons/fa';

const WhatsAppFloat = () => {
  return (
    <motion.a
      href="https://wa.me/916382761225"
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, scale: 0.5, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay: 1 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      className="fixed bottom-6 left-6 z-50 p-4 rounded-full bg-[#25D366] hover:bg-[#20ba5a] text-white shadow-lg shadow-green-500/30 flex items-center justify-center group"
      aria-label="Chat on WhatsApp"
    >
      <FaWhatsapp size={28} className="transition-transform duration-300 group-hover:rotate-12" />
      <span className="max-w-0 overflow-hidden group-hover:max-w-xs group-hover:ml-2 text-white font-medium text-sm transition-all duration-300 ease-out whitespace-nowrap">
        Chat with me
      </span>
    </motion.a>
  );
};

export default WhatsAppFloat;
