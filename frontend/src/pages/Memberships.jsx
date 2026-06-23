import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, ShieldCheck, HelpCircle, Star, Zap } from 'lucide-react';
import { fadeInUp, staggerContainer } from '@/utils/animations';
import { useUI } from '@/context/UIContext';
import Button from '@/components/common/Button';

const Memberships = () => {
  const { openBookingModal } = useUI();
  const [billingPeriod, setBillingPeriod] = useState('monthly'); // monthly or annual

  const plans = [
    {
      id: 'standard',
      name: 'Standard Club',
      tagline: 'Essential high-performance training.',
      price: billingPeriod === 'monthly' ? 79 : 65,
      features: [
        'Full access to all Gym V1 locations',
        '24/7 keycard entry privileges',
        'High-performance lockers & showers',
        'Access to group conditioning classes',
        'Initial biometric evaluation',
      ],
      popular: false,
      ctaText: 'START STANDARD ACCESS',
    },
    {
      id: 'elite',
      name: 'Elite Club',
      tagline: 'The ultimate training standard.',
      price: billingPeriod === 'monthly' ? 149 : 125,
      features: [
        'All Standard Club features',
        'Priority booking for classes & sessions',
        'Unlimited access to Recovery Spa & Cryo',
        '2 Personal coaching sessions per month',
        'Full biometric blood panel tracking',
        'Complimentary guest pass monthly',
      ],
      popular: true,
      ctaText: 'START ELITE ACCESS',
    },
    {
      id: 'vip',
      name: 'VIP Platinum',
      tagline: 'Unrestricted premium luxury.',
      price: billingPeriod === 'monthly' ? 299 : 249,
      features: [
        'All Elite Club features',
        '1-on-1 dedicated head coach pairing',
        'Custom supplement & meal prep delivery',
        'Private locker room and laundry service',
        'Unlimited guest passes',
        'Early invitations to brand launch events',
      ],
      popular: false,
      ctaText: 'START PLATINUM ACCESS',
    },
  ];

  return (
    <div className="bg-bg-dark text-white py-16 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center max-w-xl mx-auto mb-12 space-y-4">
          <span className="text-primary font-display font-semibold uppercase tracking-widest text-xs">
            SELECT ACCESS LEVEL
          </span>
          <h1 className="font-display font-black text-5xl md:text-6xl uppercase tracking-tight text-white">
            CHOOSE YOUR <span className="text-primary italic">TIER</span>
          </h1>
          <p className="text-sm text-text-muted font-sans leading-relaxed">
            All memberships include state-of-the-art strength zones and standard locker access. Upgrade for recovery spas, cryo plunges, and private coaching.
          </p>
        </div>

        {/* Annual/Monthly Toggle */}
        <div className="flex items-center justify-center gap-4 mb-16">
          <span className={`text-sm uppercase tracking-wider font-semibold ${billingPeriod === 'monthly' ? 'text-white' : 'text-text-muted'}`}>
            Monthly
          </span>
          
          <button
            onClick={() => setBillingPeriod(billingPeriod === 'monthly' ? 'annual' : 'monthly')}
            className="w-14 h-8 rounded-full bg-bg-card border border-border-dark p-1 transition-colors duration-300 relative focus:outline-none cursor-pointer"
          >
            <div 
              className={`w-6 h-6 rounded-full bg-primary absolute top-1 transition-all duration-300 ${
                billingPeriod === 'annual' ? 'left-7' : 'left-1'
              }`}
            />
          </button>
          
          <span className={`text-sm uppercase tracking-wider font-semibold flex items-center gap-2 ${billingPeriod === 'annual' ? 'text-white' : 'text-text-muted'}`}>
            Annual <span className="text-[10px] bg-primary/20 border border-primary/30 text-primary px-2 py-0.5 font-black uppercase">Save 15%</span>
          </span>
        </div>

        {/* Plans Grid */}
        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch mb-20"
        >
          {plans.map((plan) => (
            <motion.div
              key={plan.id}
              variants={fadeInUp}
              className={`relative bg-bg-card border flex flex-col justify-between p-8 md:p-10 transition-all duration-500 overflow-hidden ${
                plan.popular 
                  ? 'border-primary shadow-[0_0_30px_rgba(255,14,31,0.15)] z-10 lg:-translate-y-4' 
                  : 'border-border-dark hover:border-border-hover'
              }`}
            >
              {/* Popular Tag */}
              {plan.popular && (
                <div className="absolute top-0 right-0 bg-primary text-white font-display font-black text-[10px] tracking-widest uppercase py-1.5 px-6 rotate-45 translate-x-7 translate-y-4">
                  MOST POPULAR
                </div>
              )}

              <div>
                <div className="flex items-center gap-2 text-primary font-display font-bold text-xs uppercase tracking-widest mb-2">
                  <Zap className="w-3.5 h-3.5 fill-primary" />
                  {plan.popular ? 'High Performance' : 'Standard'}
                </div>

                <h3 className="font-display font-black text-2xl uppercase tracking-wider text-white">
                  {plan.name}
                </h3>
                <p className="text-xs text-text-muted font-sans mt-1 mb-6">
                  {plan.tagline}
                </p>

                <div className="flex items-baseline gap-1 mb-8">
                  <span className="font-display font-black text-5xl text-white">
                    ${plan.price}
                  </span>
                  <span className="text-xs text-text-muted uppercase tracking-wider font-semibold">
                    / month
                  </span>
                </div>

                <div className="h-[1px] bg-border-dark mb-8" />

                <ul className="space-y-4 mb-10 font-sans text-sm text-text-light">
                  {plan.features.map((feature, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <Check className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Button
                variant={plan.popular ? 'primary' : 'secondary'}
                size="full"
                onClick={() => openBookingModal(plan.name)}
              >
                {plan.ctaText}
              </Button>
            </motion.div>
          ))}
        </motion.div>

        {/* Guarantee Banner */}
        <div className="glassmorphism border border-border-dark p-8 md:p-10 flex flex-col md:flex-row items-center justify-between gap-6 max-w-4xl mx-auto text-center md:text-left">
          <div className="flex items-center gap-4 flex-col md:flex-row">
            <div className="w-12 h-12 bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h4 className="font-display font-bold uppercase tracking-wider text-white">
                30-DAY HASSLE-FREE REFUND GUARANTEE
              </h4>
              <p className="text-xs text-text-muted font-sans mt-0.5 leading-relaxed">
                If you are not fully satisfied with your training experience, cancel within your first month for a full refund. No questions asked.
              </p>
            </div>
          </div>
          <Button variant="outlineRed" size="sm" onClick={() => openBookingModal()}>
            GET COMPLIMENTARY PASS
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Memberships;
