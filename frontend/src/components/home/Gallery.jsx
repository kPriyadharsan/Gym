import React from 'react';
import { motion } from 'framer-motion';
import { staggerContainer, fadeInUp } from '@/utils/animations';
import ImageLoader from '@/components/common/ImageLoader';

const Gallery = () => {
  const items = [
    {
      id: 'strength',
      title: 'Strength Zone',
      category: 'Hypertrophy Lab',
      image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=600&auto=format&fit=crop',
    },
    {
      id: 'cardio',
      title: 'Cardio Deck',
      category: 'Metabolic Conditioning',
      image: 'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?q=80&w=600&auto=format&fit=crop',
    },
    {
      id: 'recovery',
      title: 'Recovery Lab',
      category: 'Cryo & Compression',
      image: 'https://images.unsplash.com/photo-1579758629938-03607ccdbaba?q=80&w=600&auto=format&fit=crop',
    },
    {
      id: 'combat',
      title: 'Combat Arena',
      category: 'Striking & Tactics',
      image: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=600&auto=format&fit=crop',
    },
  ];

  return (
    <section className="py-24 px-6 md:px-12 bg-black border-b border-border-dark relative">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-xl mx-auto mb-20 space-y-4">
          <span className="text-primary font-display font-semibold uppercase tracking-widest text-xs">
            THE FACILITY
          </span>
          <h2 className="font-display font-black text-4xl sm:text-5xl uppercase tracking-tight text-white">
            VISUAL <span className="text-primary italic">SANCTUARY</span>
          </h2>
          <p className="text-sm text-text-muted font-sans leading-relaxed">
            Take a visual tour of our cinematic training facilities, customized equipment layouts, and recovery chambers.
          </p>
        </div>

        {/* Gallery Grid */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={staggerContainer}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {items.map((item) => (
            <motion.div
              key={item.id}
              variants={fadeInUp}
              className="group relative overflow-hidden border border-border-dark bg-bg-card aspect-[3/4] cursor-pointer"
            >
              {/* Overlay with red glow and text */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent z-10 opacity-70 group-hover:opacity-90 group-hover:bg-primary/10 transition-all duration-500" />
              
              {/* Image */}
              <ImageLoader 
                src={item.image} 
                alt={item.title} 
                aspect="aspect-[3/4]"
                className="w-full grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-[800ms]"
              />

              {/* Card Text Content */}
              <div className="absolute bottom-6 left-6 right-6 z-20 translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                <span className="text-[9px] font-display font-bold uppercase tracking-widest text-primary block mb-1">
                  {item.category}
                </span>
                <h3 className="font-display font-black text-xl uppercase tracking-wider text-white">
                  {item.title}
                </h3>
              </div>

              {/* Hover Top border glow line */}
              <div className="absolute top-0 left-0 w-0 h-[2px] bg-primary group-hover:w-full transition-all duration-500 z-20" />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Gallery;
