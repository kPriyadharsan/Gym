import React from 'react';
import { motion } from 'react-router-dom';
import { motion as motionElement } from 'framer-motion';
import { Check, Shield, Activity, Zap, Layers } from 'lucide-react';
import { staggerContainer, fadeInUp, fadeInLeft } from '@/utils/animations';
import trainerImg from '@/assets/trainer_focus.png';

const WhyChooseUs = () => {
  const cards = [
    {
      id: 'equipment',
      title: 'ELITE EQUIPMENT',
      desc: 'Train with Eleiko, Keiser, and custom Hammer Strength biomechanical weight stacks.',
      icon: <Layers className="w-5 h-5 text-primary" />,
    },
    {
      id: 'biomechanics',
      title: 'BIOMETRIC AUDITS',
      desc: 'Continuous motion-capture profiling and joint tracking to optimize load curves.',
      icon: <Activity className="w-5 h-5 text-primary" />,
    },
    {
      id: 'recovery',
      title: 'CRYO RECOVERY LAB',
      desc: 'Infrared saunas, hyperbaric oxygen chambers, and professional cold plunge pools.',
      icon: <Zap className="w-5 h-5 text-primary" />,
    },
    {
      id: 'standards',
      title: 'ISOLATED HYGIENE',
      desc: 'Ultra-pure ambient air filtration and absolute spatial sanitation controls.',
      icon: <Shield className="w-5 h-5 text-primary" />,
    },
  ];

  return (
    <section className="py-24 px-6 md:px-12 bg-black border-b border-border-dark relative overflow-hidden">
      {/* Decorative vertical coordinates tag */}
      <div className="absolute right-6 top-1/4 writing-mode-vertical text-[10px] tracking-[0.2em] uppercase text-text-muted select-none pointer-events-none hidden md:block opacity-35 font-sans">
        LAT. 34.0928° N / LONG. 118.3287° W
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
        {/* Left Column: Stylized Profile Image */}
        <motionElement.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeInLeft}
          className="lg:col-span-5 relative group"
        >
          <div className="absolute inset-0 bg-primary/10 translate-x-3 translate-y-3 -z-10 border border-primary transition-transform duration-500 group-hover:translate-x-1.5 group-hover:translate-y-1.5" />
          <div className="overflow-hidden border border-border-dark relative">
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent z-10 opacity-60" />
            <img 
              src={trainerImg} 
              alt="Elite training coach at Gym V1" 
              className="w-full object-cover object-center grayscale hover:grayscale-0 transition-all duration-[800ms] aspect-[4/5] scale-100 group-hover:scale-105"
            />
          </div>
          
          {/* Subtle floating quote block */}
          <div className="absolute -bottom-6 -right-6 bg-bg-card border border-border-dark p-5 max-w-[240px] shadow-[0_10px_30px_rgba(0,0,0,0.8)] hidden sm:block z-20">
            <span className="text-primary font-display font-bold text-[10px] tracking-widest uppercase block mb-1">MEMBER STATEMENT</span>
            <p className="text-[11px] text-text-light italic font-sans leading-relaxed">
              "The dark aesthetics and high-performance equipment instantly push you into a focused flow state."
            </p>
          </div>
        </motionElement.div>

        {/* Right Column: Copy & Grid Features */}
        <div className="lg:col-span-7 space-y-12">
          <motionElement.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="space-y-6"
          >
            <motionElement.div variants={fadeInUp} className="text-primary font-display font-extrabold text-sm uppercase tracking-widest pl-3 border-l-2 border-primary">
              THE PLATFORM
            </motionElement.div>
            <motionElement.h2 
              variants={fadeInUp}
              className="font-display font-black text-4xl md:text-5xl uppercase tracking-tight text-white"
            >
              WE BUILD THE ATHLETES OF <span className="text-primary italic">TOMORROW</span>
            </motionElement.h2>
            <motionElement.p 
              variants={fadeInUp}
              className="text-text-muted text-sm md:text-base leading-relaxed font-sans"
            >
              Gym V1 is a high-performance ecosystem designed for physical evolution, luxury training aesthetics, and state-of-the-art conditioning. We combine raw discipline with scientific biomechanical support.
            </motionElement.p>
          </motionElement.div>

          {/* Feature Cards Grid */}
          <motionElement.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid grid-cols-1 sm:grid-cols-2 gap-6"
          >
            {cards.map((card) => (
              <motionElement.div
                key={card.id}
                variants={fadeInUp}
                whileHover={{ y: -4, borderColor: 'var(--color-primary)' }}
                className="bg-bg-card border border-border-dark p-6 transition-all duration-300 relative group"
              >
                <div className="absolute top-0 left-0 w-[2px] h-0 bg-primary group-hover:h-full transition-all duration-300" />
                <div className="w-10 h-10 bg-black flex items-center justify-center border border-border-dark mb-4 group-hover:border-primary/50 transition-colors">
                  {card.icon}
                </div>
                <h3 className="font-display font-bold text-sm tracking-widest text-white uppercase mb-2">
                  {card.title}
                </h3>
                <p className="text-[11px] text-text-muted leading-relaxed font-sans">
                  {card.desc}
                </p>
              </motionElement.div>
            ))}
          </motionElement.div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
