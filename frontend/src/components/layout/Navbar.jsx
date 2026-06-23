import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Dumbbell, ArrowRight, Sun, Moon } from 'lucide-react';
import { useUI } from '@/context/UIContext';
import Button from '../common/Button';

const Navbar = () => {
  const { mobileMenuOpen, setMobileMenuOpen, openBookingModal, isScrolled, theme, toggleTheme } = useUI();
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Classes', path: '/classes' },
    { name: 'Memberships', path: '/memberships' },
    { name: 'Contact', path: '/contact' },
  ];

  const menuVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { 
        duration: 0.4,
        ease: [0.16, 1, 0.3, 1] 
      }
    },
    exit: { 
      opacity: 0, 
      y: -20,
      transition: { 
        duration: 0.3 
      }
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
      }
    }
  };

  const linkVariants = {
    hidden: { opacity: 0, x: -30 },
    visible: { 
      opacity: 1, 
      x: 0,
      transition: { type: 'spring', stiffness: 300, damping: 25 } 
    }
  };

  return (
    <header 
      className={`fixed top-0 left-0 w-full z-40 transition-all duration-500 ${
        isScrolled 
          ? 'glassmorphism border-b border-border-dark py-4' 
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group cursor-pointer">
          <div className="relative">
            <div className="absolute inset-0 bg-primary/20 blur-md rounded-full scale-0 group-hover:scale-150 transition-transform duration-500" />
            <Dumbbell className="w-8 h-8 text-primary relative z-10 transition-transform duration-500 group-hover:rotate-45" />
          </div>
          <span className="font-display font-black text-2xl uppercase tracking-widest text-white">
            GYM <span className="text-primary italic">V1</span>
          </span>
        </Link>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => {
            const isActive = location.pathname === link.path;
            return (
              <Link
                key={link.name}
                to={link.path}
                className="relative font-display font-bold text-xs uppercase tracking-widest text-text-light hover:text-white transition-colors duration-300 py-2 group cursor-pointer"
              >
                {link.name}
                {/* Underline Indicator */}
                <span className={`absolute bottom-0 left-0 h-[2px] bg-primary transition-all duration-300 ${
                  isActive ? 'w-full' : 'w-0 group-hover:w-full'
                }`} />
              </Link>
            );
          })}
        </nav>

        {/* Desktop CTA & Theme Switches */}
        <div className="hidden md:flex items-center gap-4">
          <button 
            onClick={toggleTheme}
            className="w-9 h-9 border border-border-dark flex items-center justify-center text-text-light hover:text-primary hover:border-primary transition-colors cursor-pointer"
            aria-label="Toggle theme mode"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
          
          <Button 
            variant="primary" 
            size="sm"
            onClick={() => openBookingModal()}
            iconRight={<ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />}
          >
            JOIN CLUB
          </Button>
        </div>

        {/* Mobile Buttons Area */}
        <div className="flex items-center gap-3 md:hidden">
          <button 
            onClick={toggleTheme}
            className="w-9 h-9 border border-border-dark flex items-center justify-center text-text-light hover:text-primary hover:border-primary transition-colors cursor-pointer"
            aria-label="Toggle theme mode"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          {/* Mobile Hamburger Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="text-white hover:text-primary transition-colors focus:outline-none cursor-pointer"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial="hidden"
            animate="visible"
            exit="exit"
            variants={menuVariants}
            className="fixed inset-x-0 top-[73px] h-screen bg-black border-t border-border-dark z-30 px-6 py-12 flex flex-col justify-between md:hidden"
          >
            <motion.nav 
              variants={containerVariants}
              className="flex flex-col gap-6"
            >
              {navLinks.map((link) => {
                const isActive = location.pathname === link.path;
                return (
                  <motion.div key={link.name} variants={linkVariants}>
                    <Link
                      to={link.path}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`font-display font-extrabold text-3xl uppercase tracking-widest block transition-colors duration-300 ${
                        isActive ? 'text-primary' : 'text-white hover:text-primary'
                      }`}
                    >
                      {link.name}
                    </Link>
                  </motion.div>
                );
              })}
            </motion.nav>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="space-y-6 pb-20"
            >
              <div className="h-[1px] bg-border-dark" />
              <Button 
                variant="primary" 
                size="full"
                onClick={() => {
                  setMobileMenuOpen(false);
                  openBookingModal();
                }}
              >
                JOIN THE CLUB NOW
              </Button>
              <p className="text-center text-xs text-text-muted font-sans uppercase tracking-wider">
                Luxury Club Slots Available: <span className="text-primary font-bold">12 Slots Left</span>
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
