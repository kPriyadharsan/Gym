import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Flame } from 'lucide-react';
import { staggerContainer, fadeInUp } from '@/utils/animations';
import { useUI } from '@/context/UIContext';
import Button from '../common/Button';

const Memberships = () => {
  const { openBookingModal } = useUI();
  const [billingCycle, setBillingCycle] = useState('monthly'); // 'monthly' or 'annual'

  const plans = [
    {
      id: 'standard',
      name: 'Standard Club',
      tagline: 'Essential high-performance training.',
      priceMonthly: 79,
      priceAnnual: 65,
      features: [
        'Full access to all Gym V1 locations',
        'State-of-the-art strength & weight zones',
        'Premium lockers and shower access',
        '1 complimentary biometric assessment',
      ],
      popular: false,
    },
    {
      id: 'elite',
      name: 'Elite Club',
      tagline: 'The ultimate training standard.',
      priceMonthly: 149,
      priceAnnual: 125,
      features: [
        'All Standard Club features',
        'Priority booking for classes & sessions',
        'Unlimited access to cryo recovery lab',
        'Monthly blood panel & biometric auditing',
        '1 guest pass per month',
      ],
      popular: true,
    },
    {
      id: 'vip',
      name: 'VIP Platinum',
      tagline: 'Unrestricted premium luxury.',
      priceMonthly: 299,
      priceAnnual: 249,
      features: [
        'All Elite Club features',
        'Dedicated 1-on-1 performance coach',
        'Bespoke nutritional meal plans',
        'Private locker room access',
        'Unlimited guest passes',
        'Early access to 3D virtual simulators',
      ],
      popular: false,
    },
  ];

  return (
    <section className="py-24 px-6 md:px-12 bg-black border-b border-border-dark relative overflow-hidden">
      {/* Decorative center halo */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-xl mx-auto mb-16 space-y-4">
          <span className="text-primary font-display font-semibold uppercase tracking-widest text-xs">
            SELECT ACCESS LEVEL
          </span>
          <h2 className="font-display font-black text-4xl sm:text-5xl uppercase tracking-tight text-white">
            CHOOSE YOUR <span className="text-primary italic">TIER</span>
          </h2>
          <p className="text-sm text-text-muted font-sans leading-relaxed">
            All memberships include absolute strength zones and lockers. Upgrade for advanced recovery spas, cryo chambers, and private coaching.
          </p>

          {/* Billing Cycle Toggle */}
          <div className="flex items-center justify-center gap-4 pt-6 font-sans text-xs uppercase tracking-widest">
            <span className={`transition-colors cursor-pointer ${billingCycle === 'monthly' ? 'text-white font-bold' : 'text-text-muted'}`} onClick={() => setBillingCycle('monthly')}>
              MONTHLY
            </span>
            <button 
              onClick={() => setBillingCycle(billingCycle === 'monthly' ? 'annual' : 'monthly')}
              className="w-12 h-6 rounded-full bg-bg-card border border-border-dark relative p-1 flex items-center transition-colors cursor-pointer"
            >
              <div className={`w-4 h-4 rounded-full bg-primary transition-all duration-300 ${billingCycle === 'annual' ? 'translate-x-6' : 'translate-x-0'}`} />
            </button>
            <span className={`transition-colors cursor-pointer flex items-center gap-2 ${billingCycle === 'annual' ? 'text-white font-bold' : 'text-text-muted'}`} onClick={() => setBillingCycle('annual')}>
              ANNUAL <span className="px-2 py-0.5 bg-primary/15 text-primary text-[9px] font-bold border border-primary/20">SAVE 15%</span>
            </span>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={staggerContainer}
          className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch"
        >
          {plans.map((plan) => {
            const isActivePrice = billingCycle === 'monthly' ? plan.priceMonthly : plan.priceAnnual;
            return (
              <motion.div
                key={plan.id}
                variants={fadeInUp}
                className={`bg-bg-card border relative flex flex-col p-8 transition-all duration-500 overflow-hidden ${
                  plan.popular 
                    ? 'border-primary shadow-[0_15px_40px_rgba(255,14,31,0.08)] lg:-translate-y-4' 
                    : 'border-border-dark hover:border-primary/50'
                }`}
              >
                {/* Popular Ribbon Accent */}
                {plan.popular && (
                  <div className="absolute top-0 right-0 z-20">
                    <div className="bg-primary text-black font-display font-black text-[9px] uppercase tracking-widest px-6 py-1.5 rotate-45 translate-x-4 translate-y-2 border border-primary">
                      MOST POPULAR
                    </div>
                  </div>
                )}

                {/* Plan Header */}
                <div className="mb-8">
                  <span className="text-[10px] tracking-widest text-primary uppercase font-display font-bold block mb-1">
                    {plan.popular ? 'HIGH PERFORMANCE' : 'STANDARD'}
                  </span>
                  <h3 className="font-display font-black text-2xl uppercase tracking-wider text-white mb-2">
                    {plan.name}
                  </h3>
                  <p className="text-xs text-text-muted font-sans leading-relaxed">
                    {plan.tagline}
                  </p>
                </div>

                {/* Pricing Area */}
                <div className="mb-8 flex items-baseline gap-2">
                  <span className="font-display font-black text-5xl text-white">
                    ${isActivePrice}
                  </span>
                  <span className="text-xs uppercase tracking-widest text-text-muted font-sans">
                    / MONTH
                  </span>
                </div>

                {/* Divider */}
                <div className="h-[1px] bg-border-dark mb-8" />

                {/* Features List */}
                <ul className="space-y-4 font-sans text-xs text-text-light mb-12 flex-grow">
                  {plan.features.map((feature, index) => (
                    <li key={index} className="flex items-start gap-3 leading-relaxed">
                      <Check className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* Action CTA */}
                <Button 
                  variant={plan.popular ? 'primary' : 'outlineRed'}
                  size="full"
                  onClick={() => openBookingModal(plan.id)}
                >
                  CLAIM YOUR SLOT
                </Button>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default Memberships;
