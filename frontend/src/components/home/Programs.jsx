import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, Flame, Sparkles } from 'lucide-react';
import { staggerContainer, fadeInUp } from '@/utils/animations';

const Programs = () => {
  const programs = [
    {
      id: 'strength',
      title: 'Strength & Conditioning',
      desc: 'Build structural muscle, improve absolute power, and build an unbreakable athletic frame with custom programs.',
      tag: 'Hypertrophy & Power',
      icon: <Trophy className="w-6 h-6 text-primary" />,
    },
    {
      id: 'athletic',
      title: 'Athletic Performance',
      desc: 'Olympic lifting, plyometrics, and velocity training. Train with elite mechanics and push past human boundaries.',
      tag: 'Speed & Agility',
      icon: <Flame className="w-6 h-6 text-primary" />,
    },
    {
      id: 'recovery',
      title: 'Active Recovery & Spa',
      desc: 'Cryotherapy, hyperbaric chambers, infrared saunas, and guided mobility sessions to maximize muscle recovery.',
      tag: 'Longevity & Health',
      icon: <Sparkles className="w-6 h-6 text-primary" />,
    },
  ];

  return (
    <section className="py-24 px-6 md:px-12 bg-bg-dark border-b border-border-dark relative">
      {/* Red gradient light halo */}
      <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-primary/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-xl mx-auto mb-20 space-y-4">
          <span className="text-primary font-display font-semibold uppercase tracking-widest text-xs">
            DEVELOPMENT TRACKS
          </span>
          <h2 className="font-display font-black text-4xl sm:text-5xl uppercase tracking-tight text-white">
            CHOOSE YOUR <span className="text-primary italic text-shadow-red">WEAPON</span>
          </h2>
          <p className="text-sm text-text-muted font-sans leading-relaxed">
            Select one of our specialized high-performance training tracks. Each is engineered by master coach specialists to guarantee physical progression.
          </p>
        </div>

        {/* Cards Grid */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={staggerContainer}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {programs.map((program) => (
            <motion.div
              key={program.id}
              variants={fadeInUp}
              whileHover={{ y: -6, borderColor: 'var(--color-primary)' }}
              className="bg-bg-card border border-border-dark p-8 relative group transition-all duration-500 overflow-hidden"
            >
              {/* Animated Accent glow hover background */}
              <div className="absolute inset-0 bg-gradient-to-t from-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
              
              {/* Bottom Accent line */}
              <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-primary group-hover:w-full transition-all duration-500" />
              
              <div className="mb-6 w-12 h-12 bg-black flex items-center justify-center border border-border-dark group-hover:border-primary group-hover:bg-primary/5 transition-all duration-500">
                {program.icon}
              </div>
              
              <span className="text-[10px] tracking-widest text-primary uppercase font-display font-bold block mb-2">
                {program.tag}
              </span>
              
              <h3 className="font-display font-black text-xl uppercase tracking-wider text-white mb-3 group-hover:text-primary transition-colors duration-300">
                {program.title}
              </h3>
              
              <p className="text-xs text-text-muted leading-relaxed font-sans">
                {program.desc}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Programs;
