import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { staggerContainer, fadeInUp, scaleIn } from '@/utils/animations';
import { Calendar, Percent, ShieldCheck } from 'lucide-react';

const Transformations = () => {
  const [sliderPosition, setSliderPosition] = useState(50);

  const handleSliderChange = (e) => {
    setSliderPosition(Number(e.target.value));
  };

  const metrics = [
    {
      id: 'fat',
      value: '-12%',
      label: 'Body Fat Reduction',
      desc: 'Average reduction over 12 weeks of training.',
      icon: <Percent className="w-5 h-5 text-primary" />,
    },
    {
      id: 'mass',
      value: '+6.4 KG',
      label: 'Lean Muscle Gained',
      desc: 'Increased athletic skeletal muscle density.',
      icon: <ShieldCheck className="w-5 h-5 text-primary" />,
    },
    {
      id: 'timeline',
      value: '90 DAYS',
      label: 'Average Cycle',
      desc: 'Complete metabolic conditioning transformation.',
      icon: <Calendar className="w-5 h-5 text-primary" />,
    },
  ];

  return (
    <section className="py-24 px-6 md:px-12 bg-bg-dark border-b border-border-dark relative overflow-hidden">
      {/* Glow lights */}
      <div className="absolute top-1/4 left-1/4 w-[350px] h-[350px] bg-primary/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-xl mx-auto mb-20 space-y-4">
          <span className="text-primary font-display font-semibold uppercase tracking-widest text-xs">
            EVOLUTION AUDITS
          </span>
          <h2 className="font-display font-black text-4xl sm:text-5xl uppercase tracking-tight text-white">
            MEASURABLE <span className="text-primary italic">METAMORPHOSIS</span>
          </h2>
          <p className="text-sm text-text-muted font-sans leading-relaxed">
            Drag the slider to view the transformation from baseline conditioning to high-performance athletic state.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          {/* Left Column: Interactive Before/After Slider */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={scaleIn}
            className="lg:col-span-6 relative aspect-square sm:aspect-[4/3] w-full max-w-xl mx-auto select-none border border-border-dark overflow-hidden bg-black"
          >
            {/* Background Image: AFTER State */}
            <div className="absolute inset-0 z-0">
              <img 
                src="https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=800&auto=format&fit=crop" 
                alt="After state training" 
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute bottom-4 right-4 z-20 px-3 py-1 bg-primary text-black font-display font-black text-xs uppercase tracking-widest">
                AFTER
              </div>
            </div>

            {/* Foreground Image: BEFORE State (Clipped) */}
            <div 
              className="absolute inset-0 z-10 overflow-hidden"
              style={{ clipPath: `polygon(0 0, ${sliderPosition}% 0, ${sliderPosition}% 100%, 0 100%)` }}
            >
              <img 
                src="https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=800&auto=format&fit=crop" 
                alt="Before state training" 
                className="w-full h-full object-cover object-center grayscale brightness-75"
              />
              <div className="absolute bottom-4 left-4 z-20 px-3 py-1 bg-black/80 text-white border border-border-dark font-display font-black text-xs uppercase tracking-widest">
                BEFORE
              </div>
            </div>

            {/* Drag Divider Line */}
            <div 
              className="absolute top-0 bottom-0 w-[2px] bg-primary z-20 pointer-events-none"
              style={{ left: `${sliderPosition}%` }}
            >
              {/* Handle */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black border border-primary flex items-center justify-center shadow-[0_0_15px_#FF0E1F] z-20">
                <svg className="w-4 h-4 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="m9 18-6-6 6-6M15 6l6 6-6 6"/></svg>
              </div>
            </div>

            {/* Hidden Input Slider Overlay */}
            <input 
              type="range" 
              min="0" 
              max="100" 
              value={sliderPosition} 
              onChange={handleSliderChange} 
              className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-30" 
            />
          </motion.div>

          {/* Right Column: Statistics Grid */}
          <div className="lg:col-span-6 space-y-8">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerContainer}
              className="space-y-6"
            >
              <h3 className="font-display font-black text-2xl sm:text-3xl uppercase tracking-wider text-white">
                THE DATA <span className="text-primary italic">SPEAKS</span>
              </h3>
              <p className="text-xs sm:text-sm text-text-muted font-sans leading-relaxed">
                Physical changes are tracked via 3D scanner mapping and metabolic profiling, providing real-time data on skeletal density, power output, and hydration ratios.
              </p>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={staggerContainer}
              className="grid grid-cols-1 gap-6"
            >
              {metrics.map((metric) => (
                <motion.div
                  key={metric.id}
                  variants={fadeInUp}
                  className="p-5 border border-border-dark bg-bg-card flex items-center gap-5 group hover:border-primary/50 transition-colors duration-300"
                >
                  <div className="w-12 h-12 bg-black border border-border-dark flex items-center justify-center group-hover:border-primary/30 transition-colors shrink-0">
                    {metric.icon}
                  </div>
                  <div>
                    <div className="flex items-baseline gap-2">
                      <span className="font-display font-black text-2xl text-white group-hover:text-primary transition-colors">
                        {metric.value}
                      </span>
                      <span className="text-[10px] uppercase tracking-widest text-primary font-display font-bold">
                        {metric.label}
                      </span>
                    </div>
                    <p className="text-[11px] text-text-muted font-sans">
                      {metric.desc}
                    </p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Transformations;
