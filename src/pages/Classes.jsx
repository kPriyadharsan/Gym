import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Clock, Dumbbell, Flame, Sparkles, Trophy, ShieldAlert, ArrowRight } from 'lucide-react';
import { fadeInUp, staggerContainer } from '@/utils/animations';
import { useUI } from '@/context/UIContext';
import Button from '@/components/common/Button';

const Classes = () => {
  const { openBookingModal } = useUI();
  const [activeFilter, setActiveFilter] = useState('all');

  const categories = [
    { id: 'all', name: 'All Classes' },
    { id: 'strength', name: 'Strength' },
    { id: 'conditioning', name: 'Conditioning' },
    { id: 'combat', name: 'Combat' },
    { id: 'recovery', name: 'Recovery' },
  ];

  const classList = [
    {
      id: 1,
      title: 'IRON FORGE',
      category: 'strength',
      desc: 'Absolute strength training focused on squat, bench press, deadlift, and auxiliary hypertrophic lifts.',
      trainer: 'Marcus Steele',
      time: '06:00 AM - 07:30 AM',
      duration: '90 Min',
      intensity: 'Elite',
      icon: <Dumbbell className="w-5 h-5 text-primary" />,
    },
    {
      id: 2,
      title: 'SAVAGE CONDITIONING',
      category: 'conditioning',
      desc: 'High-intensity interval conditioning using kettlebells, prowler sleds, rowers, and sandbags.',
      trainer: 'Sarah Jenkins',
      time: '08:00 AM - 09:00 AM',
      duration: '60 Min',
      intensity: 'High',
      icon: <Flame className="w-5 h-5 text-primary" />,
    },
    {
      id: 3,
      title: 'COMBAT STRICKING',
      category: 'combat',
      desc: 'Technical Muay Thai and Boxing drill sessions designed to build explosive reflexes and cardiorespiratory endurance.',
      trainer: 'Viktor Romanov',
      time: '12:00 PM - 01:30 PM',
      duration: '90 Min',
      intensity: 'Extreme',
      icon: <Trophy className="w-5 h-5 text-primary" />,
    },
    {
      id: 4,
      title: 'MOBILITY & MYOFASCIAL FLOW',
      category: 'recovery',
      desc: 'Active decompression, joint flossing, and dynamic stretching to speed up neural recovery.',
      trainer: 'Elena Rostova',
      time: '04:00 PM - 05:00 PM',
      duration: '60 Min',
      intensity: 'Low',
      icon: <Sparkles className="w-5 h-5 text-primary" />,
    },
    {
      id: 5,
      title: 'OLYMPIC SPEED LIFTING',
      category: 'strength',
      desc: 'Learn clean, jerk, and snatch dynamics to increase power outputs and triple extension speed.',
      trainer: 'Marcus Steele',
      time: '05:30 PM - 07:00 PM',
      duration: '90 Min',
      intensity: 'Elite',
      icon: <Dumbbell className="w-5 h-5 text-primary" />,
    },
    {
      id: 6,
      title: 'METABOLIC ACCELERATOR',
      category: 'conditioning',
      desc: 'Anaerobic threshold threshold intervals on air bikes and ski-ergs designed for maximum caloric burn.',
      trainer: 'Sarah Jenkins',
      time: '07:30 PM - 08:30 PM',
      duration: '60 Min',
      intensity: 'High',
      icon: <Flame className="w-5 h-5 text-primary" />,
    },
  ];

  const filteredClasses = activeFilter === 'all' 
    ? classList 
    : classList.filter(item => item.category === activeFilter);

  return (
    <div className="bg-bg-dark text-white py-16 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center max-w-xl mx-auto mb-16 space-y-4">
          <span className="text-primary font-display font-semibold uppercase tracking-widest text-xs">
            TRAINING SCHEDULE
          </span>
          <h1 className="font-display font-black text-5xl md:text-6xl uppercase tracking-tight text-white">
            THE WEEKLY <span className="text-primary italic">GRIND</span>
          </h1>
          <p className="text-sm text-text-muted font-sans leading-relaxed">
            Filter the schedules below to customize your routine. Our programs are engineered for high-performance recovery and peak muscular velocity.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveFilter(category.id)}
              className={`font-display font-bold text-xs uppercase tracking-widest px-6 py-3 skew-x-[-6deg] border transition-all duration-300 cursor-pointer ${
                activeFilter === category.id
                  ? 'bg-primary border-primary text-white glow-red'
                  : 'bg-transparent border-border-dark text-text-light hover:border-white hover:text-white'
              }`}
            >
              {/* Unskew text */}
              <span className="block skew-x-[6deg]">{category.name}</span>
            </button>
          ))}
        </div>

        {/* Classes Grid */}
        <motion.div 
          layout
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {filteredClasses.map((item) => (
            <motion.div
              layout
              key={item.id}
              variants={fadeInUp}
              className="bg-bg-card border border-border-dark p-6 relative hover:border-primary transition-all duration-300 flex flex-col justify-between"
            >
              {/* Intensity Pill */}
              <div className="absolute top-6 right-6 px-2.5 py-1 text-[9px] font-black uppercase tracking-wider bg-primary/10 border border-primary/20 text-primary">
                {item.intensity} Intensity
              </div>

              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-black flex items-center justify-center border border-border-dark">
                    {item.icon}
                  </div>
                  <span className="text-[10px] tracking-widest text-primary uppercase font-display font-bold">
                    {item.category}
                  </span>
                </div>

                <h3 className="font-display font-black text-xl uppercase tracking-wider text-white mb-2">
                  {item.title}
                </h3>
                <p className="text-xs text-text-muted leading-relaxed font-sans mb-6">
                  {item.desc}
                </p>
              </div>

              <div className="space-y-4">
                <div className="h-[1px] bg-border-dark" />
                
                <div className="flex items-center justify-between text-xs text-text-light font-sans">
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-primary" />
                    <span>{item.duration} @ {item.time}</span>
                  </div>
                </div>
                
                <div className="flex items-center justify-between text-xs text-text-muted font-sans">
                  <span>Coach: <strong className="text-white">{item.trainer}</strong></span>
                </div>

                <Button 
                  variant="secondary" 
                  size="sm" 
                  className="w-full text-center mt-2"
                  onClick={() => openBookingModal(item.title)}
                >
                  RESERVE SLOT
                </Button>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default Classes;
