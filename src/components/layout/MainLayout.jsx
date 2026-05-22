import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import BookingModal from '../common/BookingModal';

const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

const MainLayout = ({ children }) => {
  return (
    <div className="flex flex-col min-h-screen bg-bg-dark text-white relative">
      {/* Scroll restoration helper */}
      <ScrollToTop />

      {/* Global Navigation bar */}
      <Navbar />

      {/* Main Page Area */}
      <main className="flex-grow pt-[73px] md:pt-[88px] relative overflow-hidden">
        {children}
      </main>

      {/* Global Footer */}
      <Footer />

      {/* Global Interactive Booking Modal Overlay */}
      <BookingModal />
    </div>
  );
};

export default MainLayout;
