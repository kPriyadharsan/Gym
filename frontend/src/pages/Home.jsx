import React from 'react';
import { motion } from 'framer-motion';
import { fadeInLeft } from '@/utils/animations';
import Button from '@/components/common/Button';
import ThreeFiberContainer from '@/components/three/ThreeFiberContainer';
import { useUI } from '@/context/UIContext';

// Import Modular Sections
import Hero from '@/components/home/Hero';
import WhyChooseUs from '@/components/home/WhyChooseUs';
import Programs from '@/components/home/Programs';
import Trainers from '@/components/home/Trainers';
import Transformations from '@/components/home/Transformations';
import Memberships from '@/components/home/Memberships';
import Testimonials from '@/components/home/Testimonials';
import Gallery from '@/components/home/Gallery';
import BMICalculator from '@/components/home/BMICalculator';
import CTABanner from '@/components/home/CTABanner';
import FAQ from '@/components/home/FAQ';
import ContactSection from '@/components/home/ContactSection';

// Lazy wrapper components
import LazySection from '@/components/common/LazySection';

const Home = () => {
  const { openBookingModal } = useUI();

  return (
    <div className="bg-bg-dark text-white overflow-hidden">
      {/* 1. Cinematic Hero Section */}
      <Hero />

      {/* 2. Why Choose Us */}
      <WhyChooseUs />

      {/* 3. Programs Section */}
      <Programs />

      {/* 4. Trainers Section (Lazy loaded) */}
      <LazySection>
        <Trainers />
      </LazySection>

      {/* 5. Transformation Results (Lazy loaded) */}
      <LazySection>
        <Transformations />
      </LazySection>

      {/* 6. BMI Calculator (New Premium Feature - Lazy loaded) */}
      <LazySection>
        <BMICalculator />
      </LazySection>

      {/* 7. Membership Plans (Lazy loaded) */}
      <LazySection>
        <Memberships />
      </LazySection>

      {/* 8. Testimonials (Lazy loaded) */}
      <LazySection>
        <Testimonials />
      </LazySection>

      {/* 9. Gym Gallery (Lazy loaded) */}
      <LazySection>
        <Gallery />
      </LazySection>

      {/* R3F WebGL Simulator Frame (Lazy loaded) */}
      <LazySection>
        <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto border-b border-border-dark">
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

            <div className="lg:col-span-7 w-full h-[400px]">
              {/* Mounting framework isolated for R3F integration */}
              <ThreeFiberContainer />
            </div>
          </div>
        </section>
      </LazySection>

      {/* 10. CTA Banner (Lazy loaded) */}
      <LazySection>
        <CTABanner />
      </LazySection>

      {/* 11. FAQ Accordions (Lazy loaded) */}
      <LazySection>
        <FAQ />
      </LazySection>

      {/* 12. Contact Section (Lazy loaded) */}
      <LazySection>
        <ContactSection />
      </LazySection>
    </div>
  );
};

export default Home;
