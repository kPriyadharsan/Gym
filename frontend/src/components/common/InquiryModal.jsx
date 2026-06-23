import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, CheckCircle2, Shield } from 'lucide-react';
import { useUI } from '@/context/UIContext';
import Button from './Button';

const InquiryModal = () => {
  const { inquiryModalOpen, closeInquiryModal, selectedPlan } = useUI();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    tier: 'elite',
    tourDate: '',
    tourTime: '10:00',
    notes: '',
  });
  const [submitted, setSubmitted] = useState(false);

  // Sync selected plan from context if available
  useEffect(() => {
    if (selectedPlan) {
      setFormData((prev) => ({ ...prev, tier: selectedPlan }));
    }
  }, [selectedPlan, inquiryModalOpen]);

  // Escape key handler for accessibility
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') closeInquiryModal();
    };
    if (inquiryModalOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [inquiryModalOpen, closeInquiryModal]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.phone) return;
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        name: '',
        email: '',
        phone: '',
        tier: 'elite',
        tourDate: '',
        tourTime: '10:00',
        notes: '',
      });
      closeInquiryModal();
    }, 4000);
  };

  return (
    <AnimatePresence>
      {inquiryModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Blur Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeInquiryModal}
            className="absolute inset-0 bg-black/85 backdrop-blur-md cursor-pointer"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
            className="bg-bg-card border border-border-dark w-full max-w-xl p-8 relative z-10 shadow-[0_20px_50px_rgba(0,0,0,0.8)] overflow-hidden"
            role="dialog"
            aria-modal="true"
          >
            {/* Top red header indicator */}
            <div className="absolute top-0 left-0 w-full h-[2px] bg-primary" />

            {/* Close Trigger */}
            <button
              onClick={closeInquiryModal}
              className="absolute top-6 right-6 text-text-muted hover:text-white transition-colors cursor-pointer"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            {!submitted ? (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <span className="text-primary font-display font-semibold uppercase tracking-widest text-xs flex items-center gap-1.5 mb-1.5">
                    <Shield className="w-4 h-4" />
                    TIER ENROLLMENT
                  </span>
                  <h2 className="font-display font-black text-2xl uppercase tracking-wider text-white">
                    MEMBERSHIP INQUIRY
                  </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Name */}
                  <div className="space-y-1.5">
                    <label className="text-[9px] font-display font-bold uppercase tracking-widest text-text-muted">Name</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="E.G. JOHN CONNOR"
                      className="w-full bg-black border border-border-dark px-4 py-2.5 text-xs font-semibold text-white tracking-widest uppercase focus:border-primary focus:outline-none transition-colors"
                    />
                  </div>

                  {/* Email */}
                  <div className="space-y-1.5">
                    <label className="text-[9px] font-display font-bold uppercase tracking-widest text-text-muted">Email</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="JOHN@EXAMPLE.COM"
                      className="w-full bg-black border border-border-dark px-4 py-2.5 text-xs font-semibold text-white tracking-widest uppercase focus:border-primary focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Phone */}
                  <div className="space-y-1.5">
                    <label className="text-[9px] font-display font-bold uppercase tracking-widest text-text-muted">Phone Number</label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+1 (555) 000-0000"
                      className="w-full bg-black border border-border-dark px-4 py-2.5 text-xs font-semibold text-white tracking-widest uppercase focus:border-primary focus:outline-none transition-colors"
                    />
                  </div>

                  {/* Pre-Selected Tier */}
                  <div className="space-y-1.5">
                    <label className="text-[9px] font-display font-bold uppercase tracking-widest text-text-muted">Inquiry Tier</label>
                    <select
                      value={formData.tier}
                      onChange={(e) => setFormData({ ...formData, tier: e.target.value })}
                      className="w-full bg-black border border-border-dark px-4 py-2.5 text-xs font-semibold text-white tracking-widest uppercase focus:border-primary focus:outline-none transition-colors cursor-pointer"
                    >
                      <option value="standard">Standard Club Plan</option>
                      <option value="elite">Elite Club Plan</option>
                      <option value="vip">VIP Platinum Plan</option>
                    </select>
                  </div>
                </div>

                {/* Tour Date & Time */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-1.5">
                    <label className="text-[9px] font-display font-bold uppercase tracking-widest text-text-muted">Schedule Tour Date</label>
                    <input
                      type="date"
                      required
                      value={formData.tourDate}
                      onChange={(e) => setFormData({ ...formData, tourDate: e.target.value })}
                      className="w-full bg-black border border-border-dark px-4 py-2.5 text-xs font-semibold text-white tracking-widest uppercase focus:border-primary focus:outline-none transition-colors cursor-pointer"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[9px] font-display font-bold uppercase tracking-widest text-text-muted">Schedule Tour Time</label>
                    <select
                      value={formData.tourTime}
                      onChange={(e) => setFormData({ ...formData, tourTime: e.target.value })}
                      className="w-full bg-black border border-border-dark px-4 py-2.5 text-xs font-semibold text-white tracking-widest uppercase focus:border-primary focus:outline-none transition-colors cursor-pointer"
                    >
                      <option value="08:00">08:00 AM</option>
                      <option value="10:00">10:00 AM</option>
                      <option value="12:00">12:00 PM</option>
                      <option value="14:00">02:00 PM</option>
                      <option value="16:00">04:00 PM</option>
                      <option value="18:00">06:00 PM</option>
                    </select>
                  </div>
                </div>

                {/* Additional Notes */}
                <div className="space-y-1.5">
                  <label className="text-[9px] font-display font-bold uppercase tracking-widest text-text-muted">Specific Questions / Health Goals</label>
                  <textarea
                    rows={3}
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    placeholder="DESCRIBE ANY SPECIFIC QUESTIONS ABOUT ACCESS PRICING OR EQUIPMENT..."
                    className="w-full bg-black border border-border-dark px-4 py-2.5 text-xs font-semibold text-white tracking-widest uppercase focus:border-primary focus:outline-none transition-colors resize-none"
                  />
                </div>

                {/* Submit Action */}
                <Button
                  variant="primary"
                  size="full"
                  type="submit"
                  iconRight={<Send className="w-4 h-4 ml-1" />}
                >
                  TRANSMIT INQUIRY
                </Button>
              </form>
            ) : (
              <div className="py-16 text-center space-y-6">
                <div className="w-16 h-16 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center mx-auto text-primary animate-bounce">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="font-display font-black text-2xl uppercase tracking-wider text-white">
                  TRANSMISSION RECEIVED
                </h3>
                <p className="text-xs text-text-muted max-w-sm mx-auto font-sans leading-relaxed">
                  Thank you, <span className="text-white font-bold">{formData.name}</span>. A luxury assessment manager has registered your tour for <span className="text-white font-bold">{formData.tourDate}</span> at <span className="text-white font-bold">{formData.tourTime}</span>. We will call you shortly.
                </p>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default InquiryModal;
