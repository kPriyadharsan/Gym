import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';
import { staggerContainer, fadeInUp } from '@/utils/animations';

const FAQ = () => {
  const faqs = [
    {
      id: 1,
      question: 'CAN I FREEZE OR SUSPEND MY MEMBERSHIP?',
      answer: 'Yes. Elite and VIP members can freeze their membership billing for up to 60 days per calendar year. Standard club members can freeze for up to 30 days. Contact client services at least 7 business days prior to freeze initiation.',
    },
    {
      id: 2,
      question: 'WHAT IS INCLUDED IN THE BIOMETRIC PERFORMANCE AUDITS?',
      answer: 'Our assessments include continuous motion-capture body mapping, active biomechanical load testing (assessing force output curves), body mass composition profiling (DEXA equivalent), and customized nutrition target auditing.',
    },
    {
      id: 3,
      question: 'ARE DAY PASSES OR GUEST VISITS AVAILABLE?',
      answer: 'Yes. A one-time trial session can be scheduled through our booking modal. Standard day passes are priced at $45, subject to facility occupancy limits on the day of the visit.',
    },
    {
      id: 4,
      question: 'DO I RECEIVE PERSONAL COACHING WITH THE ELITE CLUB PACKAGE?',
      answer: 'Elite Club members receive monthly coaching audits and program modifications. VIP Platinum members receive 1-on-1 personal training hours integrated directly into their weekly schedule.',
    },
  ];

  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="py-24 px-6 md:px-12 bg-black border-b border-border-dark relative">
      <div className="max-w-4xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-20 space-y-4">
          <span className="text-primary font-display font-semibold uppercase tracking-widest text-xs">
            COMMON QUESTIONS
          </span>
          <h2 className="font-display font-black text-4xl sm:text-5xl uppercase tracking-tight text-white">
            FAQ <span className="text-primary italic">DATABASE</span>
          </h2>
          <p className="text-sm text-text-muted font-sans max-w-lg mx-auto">
            Everything you need to know about access policies, biological audits, and membership details.
          </p>
        </div>

        {/* FAQ Accordions */}
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="space-y-4"
        >
          {faqs.map((faq, index) => {
            const isOpen = activeIndex === index;
            return (
              <motion.div
                key={faq.id}
                variants={fadeInUp}
                className="bg-bg-card border border-border-dark transition-colors duration-300"
                style={{ borderColor: isOpen ? 'var(--color-primary)' : 'var(--color-border-dark)' }}
              >
                {/* Trigger Question Header */}
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left font-display font-bold text-xs sm:text-sm uppercase tracking-widest text-white hover:text-primary transition-colors cursor-pointer"
                >
                  <span>{faq.question}</span>
                  <div className="ml-4 shrink-0 w-6 h-6 rounded-none border border-border-dark flex items-center justify-center text-text-muted hover:text-primary transition-colors">
                    {isOpen ? <Minus className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                  </div>
                </button>

                {/* Animated Accordion Panel */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-6 pt-2 text-xs sm:text-sm text-text-muted font-sans leading-relaxed border-t border-border-dark/30">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default FAQ;
