import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from './Navbar';
import Footer from './Footer';
import BookingModal from '../common/BookingModal';
import InquiryModal from '../common/InquiryModal';
import WhatsAppButton from '../common/WhatsAppButton';
import ScrollProgress from '../common/ScrollProgress';

const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

const MainLayout = ({ children }) => {
  const location = useLocation();

  return (
    <div className="flex flex-col min-h-screen bg-bg-dark text-white relative transition-colors duration-400">
      {/* Scroll depth progress bar */}
      <ScrollProgress />

      {/* Scroll restoration helper */}
      <ScrollToTop />

      {/* Global Navigation bar */}
      <Navbar />

      {/* Main Page Area with Route Page Transitions */}
      <main className="flex-grow pt-[73px] md:pt-[88px] relative overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          >
            {children}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Global Footer */}
      <Footer />

      {/* Floating WhatsApp Action Button */}
      <WhatsAppButton />

      {/* Global Interactive Booking Modal Overlay */}
      <BookingModal />

      {/* Global Inquiry Modal Overlay */}
      <InquiryModal />
    </div>
  );
};

export default MainLayout;
