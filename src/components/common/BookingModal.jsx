import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle, ChevronRight, Zap } from 'lucide-react';
import { useUI } from '@/context/UIContext';
import Button from './Button';

const BookingModal = () => {
  const { bookingModalOpen, closeBookingModal, selectedPlan } = useUI();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    plan: selectedPlan || 'standard',
    terms: false,
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  // Sync selected plan from context
  React.useEffect(() => {
    if (selectedPlan) {
      setFormData((prev) => ({ ...prev, plan: selectedPlan }));
    }
  }, [selectedPlan]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    // Simulate API request using Axios or simple timeout
    setTimeout(() => {
      setLoading(false);
      setIsSubmitted(true);
    }, 1500);
  };

  const handleReset = () => {
    setIsSubmitted(false);
    setFormData({ name: '', email: '', phone: '', plan: 'standard', terms: false });
    closeBookingModal();
  };

  return (
    <AnimatePresence>
      {bookingModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeBookingModal}
            className="absolute inset-0 bg-black/90 backdrop-blur-sm"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 350 }}
            className="relative w-full max-w-lg overflow-hidden rounded-none border border-border-dark bg-bg-card p-6 md:p-8 shadow-2xl z-10"
          >
            {/* Border glow */}
            <div className="absolute top-0 left-0 w-full h-[3px] bg-gradient-to-r from-transparent via-primary to-transparent" />

            {/* Close Button */}
            <button
              onClick={closeBookingModal}
              className="absolute top-4 right-4 text-text-muted hover:text-white transition-colors duration-200 cursor-pointer"
            >
              <X className="w-6 h-6" />
            </button>

            {!isSubmitted ? (
              <div>
                {/* Header */}
                <div className="mb-6">
                  <div className="flex items-center gap-2 text-primary font-display font-semibold uppercase tracking-widest text-xs mb-1">
                    <Zap className="w-4 h-4 fill-primary" />
                    Transform Today
                  </div>
                  <h3 className="font-display font-extrabold text-2xl md:text-3xl text-white uppercase tracking-wider">
                    CLAIM YOUR PASS
                  </h3>
                  <p className="text-sm text-text-muted mt-1">
                    Complete the secure application form below. Our high-performance coaches will contact you within 2 hours.
                  </p>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs uppercase tracking-widest font-semibold text-text-light mb-1">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g., John Connor"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-black border border-border-dark px-4 py-3 text-white text-sm focus:border-primary focus:outline-none transition-colors duration-300"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs uppercase tracking-widest font-semibold text-text-light mb-1">
                        Email Address
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="john@example.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full bg-black border border-border-dark px-4 py-3 text-white text-sm focus:border-primary focus:outline-none transition-colors duration-300"
                      />
                    </div>
                    <div>
                      <label className="block text-xs uppercase tracking-widest font-semibold text-text-light mb-1">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="+1 (555) 000-0000"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full bg-black border border-border-dark px-4 py-3 text-white text-sm focus:border-primary focus:outline-none transition-colors duration-300"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-widest font-semibold text-text-light mb-1">
                      Tier Plan
                    </label>
                    <select
                      value={formData.plan}
                      onChange={(e) => setFormData({ ...formData, plan: e.target.value })}
                      className="w-full bg-black border border-border-dark px-4 py-3 text-white text-sm focus:border-primary focus:outline-none transition-colors duration-300 appearance-none uppercase font-semibold tracking-wider cursor-pointer"
                    >
                      <option value="elite">Elite Club - $149/mo</option>
                      <option value="standard">Standard Club - $79/mo</option>
                      <option value="vip">VIP Platinum - $299/mo</option>
                    </select>
                  </div>

                  <div className="flex items-start gap-3 pt-2">
                    <input
                      id="terms"
                      type="checkbox"
                      required
                      checked={formData.terms}
                      onChange={(e) => setFormData({ ...formData, terms: e.target.checked })}
                      className="mt-1 cursor-pointer accent-primary"
                    />
                    <label htmlFor="terms" className="text-xs text-text-muted leading-relaxed select-none cursor-pointer">
                      I agree to the terms of service and authorize GYM V1 to deliver marketing or operational communications.
                    </label>
                  </div>

                  <Button
                    type="submit"
                    variant="primary"
                    size="full"
                    isLoading={loading}
                    className="mt-4"
                  >
                    SUBMIT APPLICATION
                  </Button>
                </form>
              </div>
            ) : (
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="flex flex-col items-center justify-center text-center py-6"
              >
                <CheckCircle className="w-16 h-16 text-primary mb-4 animate-bounce" />
                <h3 className="font-display font-extrabold text-2xl uppercase tracking-wider text-white mb-2">
                  APPLICATION RECEIVED
                </h3>
                <p className="text-sm text-text-muted max-w-sm mb-6">
                  Welcome to the inner circle, <span className="text-white font-semibold">{formData.name}</span>. A luxury club advisor is verifying your access slot. Expect a call shortly.
                </p>
                <Button variant="secondary" onClick={handleReset} iconRight={<ChevronRight className="w-4 h-4" />}>
                  RETURN TO CLUB
                </Button>
              </motion.div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default BookingModal;
