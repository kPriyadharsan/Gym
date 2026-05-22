import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Trophy, Users, ShieldAlert, Sparkles, Flame, Check } from 'lucide-react';
import { fadeInUp, fadeInLeft, fadeInRight, staggerContainer, scaleIn } from '@/utils/animations';
import { useUI } from '@/context/UIContext';
import Button from '@/components/common/Button';
import ThreeFiberContainer from '@/components/three/ThreeFiberContainer';
import heroBg from '@/assets/hero_gym_dark.png';
import trainerImg from '@/assets/trainer_focus.png';

const Home = () => {
  const { openBookingModal } = useUI();

  const programs = [
    {
      id: 'strength',
      title: 'Strength & Conditioning',
      desc: 'Build structural muscle, improve absolute power, and build an unbreakable athletic frame.',
      tag: 'Hypertrophy & Power',
      icon: <Trophy className="w-6 h-6 text-primary" />,
    },
    {
      id: 'athletic',
      title: 'Athletic Performance',
      desc: 'Olympic lifting, plyometrics, and velocity training. Train like an elite pro athlete.',
      tag: 'Speed & Agility',
      icon: <Flame className="w-6 h-6 text-primary" />,
    },
    {
      id: 'recovery',
      title: 'Active Recovery & Spa',
      desc: 'Cryotherapy, hyperbaric chambers, infrared saunas, and mobility sessions to optimize recovery.',
      tag: 'Longevity & Health',
      icon: <Sparkles className="w-6 h-6 text-primary" />,
    },
  ];

  return (
    <div className="bg-bg-dark text-white overflow-hidden">
      {/* 1. Cinematic Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center pt-20 px-6 md:px-12 border-b border-border-dark">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src={heroBg} 
            alt="Gym V1 Cinematic Interior" 
            className="w-full h-full object-cover object-center opacity-45"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-bg-dark via-bg-dark/70 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-bg-dark via-transparent to-bg-dark/45" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-7xl w-full mx-auto text-center md:text-left flex flex-col md:flex-row items-center justify-between gap-12">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="max-w-2xl space-y-6"
          >
            <motion.div 
              variants={fadeInUp}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-xs font-semibold text-primary uppercase tracking-widest"
            >
              <Flame className="w-3.5 h-3.5 fill-primary" />
              THE NEW ERA OF ELITE ATHLETICS
            </motion.div>
            
            <motion.h1 
              variants={fadeInUp}
              className="font-display font-black text-5xl md:text-7xl lg:text-8xl leading-none uppercase tracking-tighter"
            >
              PRACTICE <br />
              <span className="text-primary italic">DISCIPLINE</span>
            </motion.h1>

            <motion.p 
              variants={fadeInUp}
              className="text-base md:text-lg text-text-muted max-w-lg leading-relaxed font-sans"
            >
              At GYM V1, we build high-performance athletes. No shortcuts, no fluff. Just pure scientific conditioning, elite luxury training equipment, and an environment designed for ultimate focus.
            </motion.p>

            <motion.div 
              variants={fadeInUp}
              className="flex flex-col sm:flex-row gap-4 pt-4 justify-center md:justify-start"
            >
              <Button 
                variant="primary" 
                size="lg"
                onClick={() => openBookingModal('elite')}
              >
                JOIN ELITE SQUAD
              </Button>
              <Link to="/memberships">
                <Button variant="secondary" size="lg" className="w-full sm:w-auto">
                  EXPLORE TIER PLANS
                </Button>
              </Link>
            </motion.div>
          </motion.div>

          {/* Quick Floating Stat Cards */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInRight}
            className="w-full md:w-auto flex flex-col gap-4 self-center max-w-sm"
          >
            <div className="glassmorphism p-5 border border-border-dark flex items-center gap-4">
              <div className="w-12 h-12 rounded-none bg-primary/10 border border-primary/20 flex items-center justify-center">
                <Users className="w-6 h-6 text-primary" />
              </div>
              <div>
                <div className="font-display font-black text-2xl text-white">50+</div>
                <div className="text-xs uppercase tracking-wider text-text-muted">Pro Coaches</div>
              </div>
            </div>

            <div className="glassmorphism p-5 border border-border-dark flex items-center gap-4">
              <div className="w-12 h-12 rounded-none bg-primary/10 border border-primary/20 flex items-center justify-center">
                <Trophy className="w-6 h-6 text-primary" />
              </div>
              <div>
                <div className="font-display font-black text-2xl text-white">10k SQ FT</div>
                <div className="text-xs uppercase tracking-wider text-text-muted">Cinematic Playground</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. Athletic Philosophy Section */}
      <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto border-b border-border-dark">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Image side */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInLeft}
            className="relative"
          >
            <div className="absolute inset-0 bg-primary/10 translate-x-3 translate-y-3 -z-10 border border-primary" />
            <img 
              src={trainerImg} 
              alt="Elite training coach at Gym V1" 
              className="w-full object-cover object-center grayscale hover:grayscale-0 transition-all duration-700 aspect-[4/3] border border-border-dark"
            />
          </motion.div>

          {/* Copy side */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="space-y-6"
          >
            <motion.div variants={fadeInUp} className="text-primary font-display font-extrabold text-sm uppercase tracking-widest pl-3 border-l-2 border-primary">
              THE PHILOSOPHY
            </motion.div>
            <motion.h2 
              variants={fadeInUp}
              className="font-display font-black text-4xl md:text-5xl uppercase tracking-tight text-white"
            >
              WE BUILD THE ATHLETES OF <span className="text-primary italic">TOMORROW</span>
            </motion.h2>
            <motion.p 
              variants={fadeInUp}
              className="text-text-muted text-sm md:text-base leading-relaxed font-sans"
            >
              True strength is forged under physical duress. Gym V1 is more than a gym; it is an elite performance laboratory. Our space combines absolute aesthetic silence, premium dark materials, and custom-tuned machines to put you in a flow state.
            </motion.p>
            
            <motion.div variants={fadeInUp} className="space-y-3 font-sans text-sm">
              <div className="flex items-center gap-3">
                <Check className="w-5 h-5 text-primary shrink-0" />
                <span>Biomechanical assessment before onboarding</span>
              </div>
              <div className="flex items-center gap-3">
                <Check className="w-5 h-5 text-primary shrink-0" />
                <span>Personalized nutrition and blood panel tracking</span>
              </div>
              <div className="flex items-center gap-3">
                <Check className="w-5 h-5 text-primary shrink-0" />
                <span>Premium locker rooms with cryogenic cold plunges</span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* 3. Core High-Performance Programs */}
      <section className="py-24 px-6 md:px-12 bg-black border-b border-border-dark">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center max-w-xl mx-auto mb-16 space-y-4">
            <span className="text-primary font-display font-semibold uppercase tracking-widest text-xs">
              DEVELOPMENT TRACKS
            </span>
            <h2 className="font-display font-black text-4xl uppercase tracking-tight text-white">
              CHOOSE YOUR <span className="text-primary italic">WEAPON</span>
            </h2>
            <p className="text-sm text-text-muted font-sans leading-relaxed">
              Select one of our specialized performance tracks. Each is curated by head coach specialists to guarantee measurable physical changes.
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
                className="bg-bg-card border border-border-dark p-8 relative group hover:border-primary transition-all duration-500 overflow-hidden"
              >
                {/* Accent line */}
                <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-primary group-hover:w-full transition-all duration-500" />
                
                <div className="mb-6 w-12 h-12 bg-black flex items-center justify-center border border-border-dark group-hover:border-primary transition-colors">
                  {program.icon}
                </div>
                <span className="text-[10px] tracking-widest text-primary uppercase font-display font-bold block mb-2">
                  {program.tag}
                </span>
                <h3 className="font-display font-black text-xl uppercase tracking-wider text-white mb-3 group-hover:text-primary transition-colors">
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

      {/* 4. Future-Ready 3D Section */}
      <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeInLeft}
            className="lg:col-span-5 space-y-6"
          >
            <span className="text-primary font-display font-semibold uppercase tracking-widest text-xs">
              IMMERSIVE TRAINING
            </span>
            <h2 className="font-display font-black text-4xl uppercase tracking-tight text-white leading-none">
              EXPERIENCE VIRTUAL <span className="text-primary italic">3D LABS</span>
            </h2>
            <p className="text-sm text-text-muted font-sans leading-relaxed">
              Explore custom 3D equipment setups and biomechanical simulations from your screen. Our upcoming React Three Fiber interactive tool puts you inside the sanctuary.
            </p>
            <div className="flex gap-4">
              <Button 
                variant="outlineRed" 
                size="md"
                onClick={() => openBookingModal()}
              >
                REQUEST EARLY ACCESS
              </Button>
            </div>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={scaleIn}
            className="lg:col-span-7 w-full h-[400px]"
          >
            {/* mounting framework isolated for R3F integration */}
            <ThreeFiberContainer />
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;
