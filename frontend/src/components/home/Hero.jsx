import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useInView } from 'framer-motion';
import { Flame, Trophy, Users, Shield, ArrowRight } from 'lucide-react';
import { staggerContainer, fadeInUp, fadeInRight } from '@/utils/animations';
import { useUI } from '@/context/UIContext';
import { useAnimateCounter } from '@/hooks/useAnimateCounter';
import Button from '../common/Button';
import heroBg from '@/assets/hero_gym_dark.png';

const AnimatedStat = ({ value, label, icon }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  
  // Extract digits for the counter trigger and preserve suffix
  const numericPart = parseInt(value.replace(/[^0-9]/g, ''), 10) || 0;
  const suffix = value.replace(/[0-9]/g, '');

  const animatedValue = useAnimateCounter(numericPart, 1.8, isInView);

  return (
    <motion.div 
      ref={ref}
      whileHover={{ x: 6, borderColor: 'var(--color-primary)' }}
      transition={{ duration: 0.3 }}
      className="glassmorphism p-5 border border-border-dark flex items-center gap-4 group transition-colors duration-300"
    >
      <div className="w-12 h-12 rounded-none bg-primary/10 border border-primary/20 flex items-center justify-center group-hover:bg-primary/20 group-hover:border-primary transition-all duration-300">
        {icon}
      </div>
      <div>
        <div className="font-display font-black text-2xl text-white group-hover:text-primary transition-colors">
          {animatedValue}{suffix}
        </div>
        <div className="text-[10px] uppercase tracking-wider text-text-muted">
          {label}
        </div>
      </div>
    </motion.div>
  );
};

const Hero = () => {
  const { openBookingModal } = useUI();

  const stats = [
    {
      id: 'coaches',
      value: '50+',
      label: 'Pro Coaches',
      icon: <Users className="w-5 h-5 text-primary" />,
    },
    {
      id: 'area',
      value: '10k SQ FT',
      label: 'Cinematic Sanctuary',
      icon: <Trophy className="w-5 h-5 text-primary" />,
    },
    {
      id: 'access',
      value: '24/7',
      label: 'Elite Access',
      icon: <Shield className="w-5 h-5 text-primary" />,
    },
  ];

  return (
    <section className="relative min-h-[95vh] flex items-center justify-center pt-20 px-6 md:px-12 border-b border-border-dark overflow-hidden bg-black">
      {/* Background Image with Cinematic Overlay */}
      <div className="absolute inset-0 z-0 select-none pointer-events-none">
        <img 
          src={heroBg} 
          alt="Gym V1 Cinematic Interior" 
          className="w-full h-full object-cover object-center opacity-45 scale-105 animate-[pulse_10s_infinite_alternate]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/75 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-transparent to-black/50" />
        {/* Subtle red glow in the center */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />
      </div>

      {/* Hero Content Wrapper */}
      <div className="relative z-10 max-w-7xl w-full mx-auto flex flex-col lg:flex-row items-center justify-between gap-16">
        {/* Left Column: Heading & CTAs */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="max-w-3xl space-y-6 text-center lg:text-left"
        >
          <motion.div 
            variants={fadeInUp}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-[10px] font-bold text-primary uppercase tracking-widest"
          >
            <Flame className="w-3.5 h-3.5 fill-primary" />
            THE NEW ERA OF ELITE ATHLETICS
          </motion.div>
          
          <motion.h1 
            variants={fadeInUp}
            className="font-display font-black text-5xl sm:text-7xl lg:text-8xl leading-[0.9] uppercase tracking-tighter text-white"
          >
            PRACTICE <br />
            <span className="text-primary italic relative">
              DISCIPLINE
              <span className="absolute bottom-1 left-0 w-full h-[6px] bg-primary/20 -skew-x-12" />
            </span>
          </motion.h1>

          <motion.p 
            variants={fadeInUp}
            className="text-base sm:text-lg text-text-muted max-w-xl leading-relaxed font-sans mx-auto lg:mx-0"
          >
            At GYM V1, we build high-performance athletes. No shortcuts, no compromises. Just raw scientific conditioning, elite luxury training equipment, and an environment designed for absolute visual focus.
          </motion.p>

          <motion.div 
            variants={fadeInUp}
            className="flex flex-col sm:flex-row gap-4 pt-4 justify-center lg:justify-start"
          >
            <Button 
              variant="primary" 
              size="lg"
              onClick={() => openBookingModal('elite')}
              iconRight={<ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />}
            >
              JOIN ELITE SQUAD
            </Button>
            <Link to="/memberships">
              <Button variant="secondary" size="lg" className="w-full sm:w-auto">
                EXPLORE PLANS
              </Button>
            </Link>
          </motion.div>
        </motion.div>

        {/* Right Column: Floating Stat Cards with animated counters */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInRight}
          className="w-full lg:w-auto flex flex-col gap-4 max-w-sm mx-auto lg:mx-0"
        >
          {stats.map((stat) => (
            <AnimatedStat
              key={stat.id}
              value={stat.value}
              label={stat.label}
              icon={stat.icon}
            />
          ))}
        </motion.div>
      </div>

      {/* Decorative glass bottom gradient line */}
      <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-border-dark to-transparent" />
    </section>
  );
};

export default Hero;
