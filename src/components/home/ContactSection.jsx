import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Clock, Send, CheckCircle2 } from 'lucide-react';
import { staggerContainer, fadeInUp, fadeInLeft, fadeInRight } from '@/utils/animations';
import Button from '../common/Button';

const ContactSection = () => {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    goal: 'strength',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formState.name || !formState.email) return;
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormState({ name: '', email: '', goal: 'strength', message: '' });
    }, 4000);
  };

  return (
    <section className="py-24 px-6 md:px-12 bg-bg-dark relative overflow-hidden">
      {/* Decorative background grid */}
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-xl mx-auto mb-20 space-y-4">
          <span className="text-primary font-display font-semibold uppercase tracking-widest text-xs">
            SECURE YOUR AUDIT
          </span>
          <h2 className="font-display font-black text-4xl sm:text-5xl uppercase tracking-tight text-white">
            CONTACT <span className="text-primary italic">HEADQUARTERS</span>
          </h2>
          <p className="text-sm text-text-muted font-sans leading-relaxed">
            Ready to rewrite your limits? Connect with our coaching staff to coordinate your biological assessment.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          {/* Left Column: HQ details & Map */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInLeft}
            className="lg:col-span-5 space-y-8"
          >
            <div className="space-y-6">
              <h3 className="font-display font-black text-xl uppercase tracking-wider text-white">
                THE SANCTUARY
              </h3>
              <p className="text-xs text-text-muted font-sans leading-relaxed">
                Our main headquarters is a 10,000 sq ft custom-built luxury compound featuring clinical assessment zones, hot/cold recovery pools, and dedicated strength decks.
              </p>
            </div>

            <div className="space-y-4 font-sans text-xs">
              <div className="flex items-center gap-4 p-4 bg-black border border-border-dark">
                <MapPin className="w-5 h-5 text-primary shrink-0" />
                <div>
                  <span className="text-white block font-bold uppercase tracking-wider">Address</span>
                  <span className="text-text-muted">100 Cinematic Parkway, Los Angeles, CA 90028</span>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 bg-black border border-border-dark">
                <Phone className="w-5 h-5 text-primary shrink-0" />
                <div>
                  <span className="text-white block font-bold uppercase tracking-wider">Phone</span>
                  <span className="text-text-muted">+1 (800) 555-8181</span>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 bg-black border border-border-dark">
                <Clock className="w-5 h-5 text-primary shrink-0" />
                <div>
                  <span className="text-white block font-bold uppercase tracking-wider">Hours of Operation</span>
                  <span className="text-text-muted">Mon - Fri: 5 AM - 11 PM / Sat - Sun: 7 AM - 9 PM</span>
                </div>
              </div>
            </div>

            {/* Map Placeholder Graphic */}
            <div className="relative aspect-video w-full border border-border-dark overflow-hidden bg-black select-none">
              {/* Fake coordinate radar lines */}
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,14,31,0.08)_0%,transparent_60%)]" />
              <div className="absolute inset-0 opacity-15" style={{
                backgroundImage: 'linear-gradient(to right, #1a1a1a 1px, transparent 1px), linear-gradient(to bottom, #1a1a1a 1px, transparent 1px)',
                backgroundSize: '20px 20px',
              }} />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
                <div className="w-4 h-4 rounded-full bg-primary animate-ping absolute" />
                <div className="w-3.5 h-3.5 rounded-full bg-primary border border-white z-10" />
                <span className="text-[9px] text-white font-display font-bold tracking-widest mt-2 uppercase bg-black/80 px-2 py-0.5 border border-border-dark">
                  GYM V1 HQ
                </span>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Contact form */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInRight}
            className="lg:col-span-7 bg-bg-card border border-border-dark p-8 md:p-10 relative overflow-hidden"
          >
            {/* Top border red line */}
            <div className="absolute top-0 left-0 w-full h-[2px] bg-primary" />

            {!submitted ? (
              <form onSubmit={handleSubmit} className="space-y-6">
                <h3 className="font-display font-black text-xl uppercase tracking-wider text-white mb-6">
                  SUBMIT ASSESSMENT REQUEST
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-display font-bold uppercase tracking-widest text-text-muted">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      placeholder="E.G. JOHN CONNOR"
                      className="w-full bg-black border border-border-dark px-4 py-3 text-xs font-semibold text-white tracking-widest uppercase focus:border-primary focus:outline-none transition-colors"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-[10px] font-display font-bold uppercase tracking-widest text-text-muted">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      value={formState.email}
                      onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                      placeholder="JOHN@EXAMPLE.COM"
                      className="w-full bg-black border border-border-dark px-4 py-3 text-xs font-semibold text-white tracking-widest uppercase focus:border-primary focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-display font-bold uppercase tracking-widest text-text-muted">
                    Primary Performance Goal
                  </label>
                  <select
                    value={formState.goal}
                    onChange={(e) => setFormState({ ...formState, goal: e.target.value })}
                    className="w-full bg-black border border-border-dark px-4 py-3 text-xs font-semibold text-white tracking-widest uppercase focus:border-primary focus:outline-none transition-colors cursor-pointer"
                  >
                    <option value="strength">Hypertrophy & Strength</option>
                    <option value="conditioning">Metabolic Conditioning</option>
                    <option value="combat">Combat & Tactical</option>
                    <option value="recovery">Active Recovery & Spa</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-display font-bold uppercase tracking-widest text-text-muted">
                    Additional Message (Optional)
                  </label>
                  <textarea
                    rows={4}
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    placeholder="DESCRIBE YOUR CURRENT PERFORMANCE TARGETS OR HEALTH BACKGROUND..."
                    className="w-full bg-black border border-border-dark px-4 py-3 text-xs font-semibold text-white tracking-widest uppercase focus:border-primary focus:outline-none transition-colors resize-none"
                  />
                </div>

                <Button 
                  variant="primary" 
                  size="full"
                  type="submit"
                  iconRight={<Send className="w-4 h-4 ml-1" />}
                >
                  SUBMIT SECURE MESSAGE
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
                  Thank you, <span className="text-white font-bold">{formState.name}</span>. Our clinic assessment coordinators will contact you via email inside the next 2 hours.
                </p>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
