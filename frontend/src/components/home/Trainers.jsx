import React from 'react';
import { motion } from 'framer-motion';
import { staggerContainer, fadeInUp } from '@/utils/animations';
import ImageLoader from '@/components/common/ImageLoader';

const Trainers = () => {
  const trainers = [
    {
      id: 'marcus',
      name: 'Marcus Steele',
      specialty: 'Strength & Power',
      credentials: 'Olympic Weightlifting Coach / 12+ Yrs Exp',
      image: 'https://images.unsplash.com/photo-1567013127542-490d757e51fc?q=80&w=600&auto=format&fit=crop',
    },
    {
      id: 'elena',
      name: 'Elena Rostova',
      specialty: 'High-Velocity Athletics',
      credentials: 'Biomechanics PhD / Conditioning Specialist',
      image: 'https://images.unsplash.com/photo-1548690312-e3b507d8c110?q=80&w=600&auto=format&fit=crop',
    },
    {
      id: 'christian',
      name: 'Christian Vance',
      specialty: 'Recovery & Mobility',
      credentials: 'Physiotherapist / Recovery Expert',
      image: 'https://images.unsplash.com/photo-1605296867304-46d5465a25f1?q=80&w=600&auto=format&fit=crop',
    },
  ];

  return (
    <section className="py-24 px-6 md:px-12 bg-black border-b border-border-dark relative">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-xl mx-auto mb-20 space-y-4">
          <span className="text-primary font-display font-semibold uppercase tracking-widest text-xs">
            COACHING STAFF
          </span>
          <h2 className="font-display font-black text-4xl sm:text-5xl uppercase tracking-tight text-white">
            ARCHITECTS OF <span className="text-primary italic">EVOLUTION</span>
          </h2>
          <p className="text-sm text-text-muted font-sans leading-relaxed">
            Our master trainers are certified biomechanical and physical specialists. They structure bespoke physical paths built around your current limits.
          </p>
        </div>

        {/* Trainers Grid */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={staggerContainer}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {trainers.map((trainer) => (
            <motion.div
              key={trainer.id}
              variants={fadeInUp}
              className="group bg-bg-card border border-border-dark overflow-hidden relative"
            >
              {/* Trainer Image Container with Hover zoom */}
              <div className="relative aspect-[4/5] overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/35 to-transparent z-20 opacity-70 group-hover:opacity-80 transition-opacity duration-300 pointer-events-none" />
                <ImageLoader 
                  src={trainer.image} 
                  alt={trainer.name} 
                  aspect="aspect-[4/5]"
                  className="w-full grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-[700ms]"
                />
                
                {/* Floating Social Icons */}
                <div className="absolute top-4 right-4 z-20 flex flex-col gap-2 opacity-0 translate-x-3 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">
                  <a href="#" className="w-8 h-8 rounded-full bg-black/80 border border-border-dark flex items-center justify-center text-white hover:text-primary hover:border-primary transition-colors">
                    <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
                  </a>
                  <a href="#" className="w-8 h-8 rounded-full bg-black/80 border border-border-dark flex items-center justify-center text-white hover:text-primary hover:border-primary transition-colors">
                    <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>
                  </a>
                </div>
              </div>

              {/* Trainer Details */}
              <div className="p-6 relative z-20">
                <span className="text-[10px] tracking-widest text-primary uppercase font-display font-bold block mb-1">
                  {trainer.specialty}
                </span>
                <h3 className="font-display font-black text-xl uppercase tracking-wider text-white mb-2 group-hover:text-primary transition-colors">
                  {trainer.name}
                </h3>
                <p className="text-xs text-text-muted font-sans">
                  {trainer.credentials}
                </p>
              </div>

              {/* Bottom accent glow bar */}
              <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-primary group-hover:w-full transition-all duration-500" />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Trainers;
