import React from 'react';
import { motion } from 'framer-motion';
import { useUI } from '@/context/UIContext';
import Button from '../common/Button';
import { ArrowRight, Flame } from 'lucide-react';
import { scaleIn } from '@/utils/animations';

const CTABanner = () => {
  const { openBookingModal } = useUI();

  return (
    <section className="py-20 px-6 md:px-12 bg-bg-dark border-b border-border-dark relative overflow-hidden">
      {/* Background neon light grid overlay */}
      <div 
        className="absolute inset-0 opacity-5 pointer-events-none z-0"
        style={{
          backgroundImage: `
            linear-gradient(to right, #FF0E1F 1px, transparent 1px),
            linear-gradient(to bottom, #FF0E1F 1px, transparent 1px)
          `,
          backgroundSize: '80px 80px',
        }}
      />
      {/* Dark vignette */}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black pointer-events-none z-0" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[450px] h-[300px] bg-primary/10 rounded-full blur-[100px] pointer-events-none z-0 animate-[pulse_6s_infinite_alternate]" />

      <div className="max-w-5xl mx-auto relative z-10">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={scaleIn}
          className="glassmorphism p-10 md:p-16 border border-border-dark text-center space-y-8 relative overflow-hidden group"
        >
          {/* Top border red line */}
          <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-primary to-transparent" />
          
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/15 border border-primary/25 text-[10px] font-bold text-primary uppercase tracking-widest mx-auto animate-pulse">
            <Flame className="w-3.5 h-3.5 fill-primary" />
            LIMITED CAPACITY AVAILABILITY
          </div>

          <h2 className="font-display font-black text-4xl sm:text-6xl uppercase tracking-tighter text-white leading-none">
            REWRITE YOUR <span className="text-primary italic">LIMITS</span>
          </h2>

          <p className="text-xs sm:text-sm text-text-muted max-w-xl mx-auto font-sans leading-relaxed">
            Only 12 elite club slots remain for this calendar month to preserve facility space and bio-metric coach ratios. Claim your guest pass audit today.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
            <Button 
              variant="primary" 
              size="lg"
              onClick={() => openBookingModal('trial')}
              iconRight={<ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />}
            >
              SECURE FREE PASS
            </Button>
            <span className="text-[10px] tracking-widest text-text-muted uppercase font-display font-bold">
              OR DIAL COACH STAFF: <span className="text-white">+1 (800) 555-V1V1</span>
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTABanner;
