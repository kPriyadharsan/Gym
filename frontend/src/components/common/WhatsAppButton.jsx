import React from 'react';
import { motion } from 'framer-motion';

/**
 * Sticky floating WhatsApp icon designed with the premium dark-red-green aesthetic.
 */
const WhatsAppButton = () => {
  const phoneNumber = '18005558181'; // Placeholder support line
  const defaultMessage = encodeURIComponent(
    'Hello Gym V1 team, I am interested in coordinating a biological performance assessment tour.'
  );
  
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${defaultMessage}`;

  return (
    <motion.a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 1.5, duration: 0.5 }}
      whileHover={{ scale: 1.1, borderColor: '#25D366' }}
      className="fixed bottom-6 right-6 z-40 w-12 h-12 rounded-full bg-black border border-border-dark flex items-center justify-center text-text-muted hover:text-[#25D366] shadow-[0_4px_20px_rgba(0,0,0,0.8)] transition-colors duration-300 cursor-pointer"
      aria-label="Contact Gym V1 via WhatsApp"
    >
      {/* Pulse rings */}
      <span className="absolute inset-0 rounded-full border border-[#25D366]/20 animate-ping opacity-75 pointer-events-none" />

      {/* SVG WhatsApp Asset */}
      <svg
        className="w-6 h-6 fill-current"
        viewBox="0 0 24 24"
      >
        <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.513 2.262 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.457L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.37 9.864-9.799.002-2.63-1.023-5.101-2.885-6.968C16.63 1.97 14.155.946 11.527.945c-5.442 0-9.87 4.372-9.874 9.802-.001 1.73.463 3.42 1.345 4.927l-.997 3.641 3.75-.975zm11.067-7.738c-.3-.149-1.77-.875-2.043-.974-.275-.098-.475-.149-.674.149-.199.3-.77.974-.944 1.173-.175.198-.349.223-.649.074-.3-.149-1.268-.468-2.417-1.493-.893-.797-1.496-1.782-1.671-2.08-.175-.299-.019-.461.13-.61.135-.133.3-.349.45-.523.15-.174.2-.299.3-.498.1-.199.05-.374-.025-.523-.075-.149-.674-1.62-.924-2.224-.244-.589-.492-.51-.674-.519-.174-.007-.374-.008-.574-.008-.2 0-.525.075-.8.374-.275.299-1.05 1.026-1.05 2.502 0 1.478 1.075 2.906 1.225 3.105.15.199 2.115 3.23 5.124 4.529.715.309 1.274.494 1.71.633.72.228 1.375.196 1.892.119.577-.087 1.77-.724 2.02-.1427.25-.703.25-1.303.175-1.412-.075-.109-.275-.16-.575-.309z" />
      </svg>
    </motion.a>
  );
};

export default WhatsAppButton;
