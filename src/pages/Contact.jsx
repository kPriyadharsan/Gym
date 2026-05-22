import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle, ArrowRight } from 'lucide-react';
import { fadeInUp, staggerContainer } from '@/utils/animations';
import Button from '@/components/common/Button';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'general',
    message: '',
  });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    // Simulate contact submission
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1500);
  };

  const handleReset = () => {
    setSubmitted(false);
    setFormData({ name: '', email: '', subject: 'general', message: '' });
  };

  return (
    <div className="bg-bg-dark text-white py-16 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center max-w-xl mx-auto mb-16 space-y-4">
          <span className="text-primary font-display font-semibold uppercase tracking-widest text-xs">
            GET IN TOUCH
          </span>
          <h1 className="font-display font-black text-5xl md:text-6xl uppercase tracking-tight text-white">
            CONTACT THE <span className="text-primary italic">CLUB</span>
          </h1>
          <p className="text-sm text-text-muted font-sans leading-relaxed">
            Have questions about private coaching, corporate plans, or membership upgrades? Reach out directly. Our elite team is ready to respond.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Coordinates Info (5 Columns) */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 space-y-8"
          >
            <div className="bg-bg-card border border-border-dark p-8 space-y-6">
              <h3 className="font-display font-black text-2xl uppercase tracking-wider text-white">
                THE HQ COORDINATES
              </h3>
              
              <div className="h-[1px] bg-border-dark" />

              <div className="space-y-6 font-sans text-sm text-text-light">
                <div className="flex gap-4 items-start">
                  <div className="w-10 h-10 bg-black border border-border-dark flex items-center justify-center text-primary shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-white uppercase text-xs tracking-wider mb-1">Sanctuary Address</h4>
                    <p className="text-text-muted">100 Cinematic Parkway, Suite 500<br />Los Angeles, CA 90028</p>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <div className="w-10 h-10 bg-black border border-border-dark flex items-center justify-center text-primary shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-white uppercase text-xs tracking-wider mb-1">Direct Line</h4>
                    <p className="text-text-muted">+1 (310) 555-0199</p>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <div className="w-10 h-10 bg-black border border-border-dark flex items-center justify-center text-primary shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-white uppercase text-xs tracking-wider mb-1">Coaching Inquiries</h4>
                    <p className="text-text-muted">coaching@gymv1.com</p>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <div className="w-10 h-10 bg-black border border-border-dark flex items-center justify-center text-primary shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-white uppercase text-xs tracking-wider mb-1">Club Schedule</h4>
                    <p className="text-text-muted">Mon - Fri: 5 AM - 11 PM<br />Sat - Sun: 7 AM - 9 PM</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Map Frame Placeholder */}
            <div className="relative w-full h-[200px] border border-border-dark bg-black overflow-hidden flex items-center justify-center text-center p-6">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,14,31,0.05)_0%,transparent_60%)]" />
              <div className="relative space-y-2 z-10">
                <MapPin className="w-8 h-8 text-primary mx-auto animate-bounce" />
                <span className="font-display font-bold text-xs uppercase tracking-widest block text-white">MAP SAT-NAV INBOUND</span>
                <span className="text-[10px] text-text-muted block font-sans">Active coordinates: 34.0522° N, 118.2437° W</span>
              </div>
            </div>
          </motion.div>

          {/* Contact Form (7 Columns) */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 bg-bg-card border border-border-dark p-8 md:p-10 relative"
          >
            {/* Border Accent */}
            <div className="absolute bottom-0 right-0 w-[4px] h-[30px] bg-primary" />
            <div className="absolute bottom-0 right-0 w-[30px] h-[4px] bg-primary" />

            {!submitted ? (
              <form onSubmit={handleSubmit} className="space-y-6">
                <h3 className="font-display font-black text-2xl uppercase tracking-wider text-white mb-6">
                  TRANSMIT ENQUIRY
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs uppercase tracking-widest font-semibold text-text-light mb-1">
                      Your Name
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
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-widest font-semibold text-text-light mb-1">
                    Subject Matter
                  </label>
                  <select
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full bg-black border border-border-dark px-4 py-3 text-white text-sm focus:border-primary focus:outline-none transition-colors duration-300 uppercase font-semibold tracking-wider cursor-pointer"
                  >
                    <option value="general">General Inquiries</option>
                    <option value="coaching">Personal Coaching Options</option>
                    <option value="corporate">Corporate Elite Tiers</option>
                    <option value="press">Press & Brand PR</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-widest font-semibold text-text-light mb-1">
                    Your Message
                  </label>
                  <textarea
                    rows="5"
                    required
                    placeholder="Enter details of your transformation goals or inquiry..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-black border border-border-dark px-4 py-3 text-white text-sm focus:border-primary focus:outline-none transition-colors duration-300 resize-none"
                  />
                </div>

                <Button
                  type="submit"
                  variant="primary"
                  size="md"
                  isLoading={loading}
                  iconRight={<Send className="w-4 h-4" />}
                >
                  TRANSMIT NOW
                </Button>
              </form>
            ) : (
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="flex flex-col items-center justify-center text-center py-12"
              >
                <CheckCircle className="w-16 h-16 text-primary mb-4" />
                <h3 className="font-display font-extrabold text-2xl uppercase tracking-wider text-white mb-2">
                  TRANSMISSION COMPLETED
                </h3>
                <p className="text-sm text-text-muted max-w-md mb-8">
                  Thank you, <span className="text-white font-semibold">{formData.name}</span>. Your data packet has been routed to our staff inbox. We will contact you at <span className="text-white font-semibold">{formData.email}</span> shortly.
                </p>
                <Button variant="secondary" onClick={handleReset} iconRight={<ArrowRight className="w-4 h-4" />}>
                  NEW MESSAGE
                </Button>
              </motion.div>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
