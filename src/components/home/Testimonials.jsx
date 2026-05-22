import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
import { staggerContainer, fadeInUp } from '@/utils/animations';

const Testimonials = () => {
  const reviews = [
    {
      id: 1,
      name: 'Sarah Jenkins',
      tier: 'Elite Member',
      duration: 'Active 8 Months',
      text: 'Gym V1 is in a league of its own. The bio-metric testing identified structural imbalances that other personal trainers completely missed. My performance output has skyrocketed.',
      rating: 5,
    },
    {
      id: 2,
      name: 'Derek Vance',
      tier: 'VIP Platinum Member',
      duration: 'Active 2 Years',
      text: 'Having absolute luxury training space combined with the cryo plunges and saunas makes all the difference in my recovery cycle. I literally training here 5 days a week.',
      rating: 5,
    },
    {
      id: 3,
      name: 'Katarina Alves',
      tier: 'Elite Member',
      duration: 'Active 1.5 Years',
      text: 'The equipment is always immaculately clean, the coach staff is extremely skilled, and the dark cinematic styling removes all surrounding distractions. Zero compromises.',
      rating: 5,
    },
  ];

  return (
    <section className="py-24 px-6 md:px-12 bg-bg-dark border-b border-border-dark relative overflow-hidden">
      {/* Decorative red glow halo */}
      <div className="absolute top-1/4 right-1/4 w-[400px] h-[400px] bg-primary/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-xl mx-auto mb-20 space-y-4">
          <span className="text-primary font-display font-semibold uppercase tracking-widest text-xs">
            VOICES OF EVOLUTION
          </span>
          <h2 className="font-display font-black text-4xl sm:text-5xl uppercase tracking-tight text-white">
            TESTIMONIAL <span className="text-primary italic">LOGS</span>
          </h2>
          <p className="text-sm text-text-muted font-sans leading-relaxed">
            Real performance statements from athletes who have transformed their structural conditioning and endurance levels inside our sanctuary.
          </p>
        </div>

        {/* Reviews Grid */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={staggerContainer}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {reviews.map((review) => (
            <motion.div
              key={review.id}
              variants={fadeInUp}
              whileHover={{ y: -4, borderColor: 'var(--color-primary)' }}
              className="glassmorphism p-8 border border-border-dark relative group transition-all duration-300 flex flex-col justify-between"
            >
              {/* Top quotes icon and rating */}
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="flex gap-1">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-primary text-primary" />
                    ))}
                  </div>
                  <Quote className="w-8 h-8 text-primary/10 group-hover:text-primary/20 transition-colors" />
                </div>
                
                <p className="text-xs sm:text-sm text-text-light font-sans leading-relaxed mb-8 italic">
                  "{review.text}"
                </p>
              </div>

              {/* User Bio Details */}
              <div className="flex items-center gap-4 border-t border-border-dark pt-6 mt-4">
                <div className="w-10 h-10 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center font-display font-black text-sm text-primary uppercase shrink-0">
                  {review.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <h4 className="font-display font-bold text-xs uppercase tracking-wider text-white">
                    {review.name}
                  </h4>
                  <div className="flex items-center gap-2 text-[10px] text-text-muted font-sans mt-0.5">
                    <span className="text-primary font-semibold">{review.tier}</span>
                    <span>•</span>
                    <span>{review.duration}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;
