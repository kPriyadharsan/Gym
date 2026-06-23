import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Activity, Info } from 'lucide-react';
import { scaleIn } from '@/utils/animations';
import Button from '../common/Button';

const BMICalculator = () => {
  const [weight, setWeight] = useState(75);
  const [height, setHeight] = useState(175);
  const [bmi, setBmi] = useState(0);
  const [category, setCategory] = useState('');
  const [advice, setAdvice] = useState('');

  useEffect(() => {
    if (weight > 0 && height > 0) {
      const heightInMeters = height / 100;
      const bmiValue = (weight / (heightInMeters * heightInMeters)).toFixed(1);
      setBmi(Number(bmiValue));

      // Classifications
      if (bmiValue < 18.5) {
        setCategory('Underweight');
        setAdvice('Focus on caloric surplus and hypertrophy training in our Strength & Conditioning track.');
      } else if (bmiValue >= 18.5 && bmiValue < 25) {
        setCategory('Normal Weight');
        setAdvice('Perfect baseline. We suggest high-velocity training in our Athletic Performance track.');
      } else if (bmiValue >= 25 && bmiValue < 30) {
        setCategory('Overweight');
        setAdvice('Optimize metabolic outputs and lean composition in our Conditioning & Combat track.');
      } else {
        setCategory('Obese');
        setAdvice('Prioritize cardiovascular thresholds and recovery. Explore our Active Recovery track.');
      }
    }
  }, [weight, height]);

  // Pointer position on the BMI indicator bar (from 0 to 100%)
  // Min BMI represented = 15, Max BMI represented = 35
  const getPointerPosition = () => {
    if (bmi <= 15) return 0;
    if (bmi >= 35) return 100;
    return ((bmi - 15) / (35 - 15)) * 100;
  };

  return (
    <section className="py-24 px-6 md:px-12 bg-black border-b border-border-dark relative overflow-hidden">
      {/* Decorative center grid lines */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-primary/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center max-w-xl mx-auto mb-16 space-y-4">
          <span className="text-primary font-display font-semibold uppercase tracking-widest text-xs">
            BIOMETRICS ENGINE
          </span>
          <h2 className="font-display font-black text-4xl sm:text-5xl uppercase tracking-tight text-white">
            BMI <span className="text-primary italic">CALCULATOR</span>
          </h2>
          <p className="text-sm text-text-muted font-sans leading-relaxed">
            Get an instant structural metric audit. Enter your weight and height to identify your target performance track.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          {/* Left: Input sliders */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={scaleIn}
            className="lg:col-span-6 bg-bg-card border border-border-dark p-8 md:p-10 relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 w-full h-[2px] bg-primary" />
            <h3 className="font-display font-black text-xl uppercase tracking-wider text-white mb-8">
              INPUT METRICS
            </h3>

            <div className="space-y-8 font-sans">
              {/* Weight Slider */}
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs font-bold uppercase tracking-widest">
                  <span className="text-text-light">BODY WEIGHT</span>
                  <span className="text-primary text-sm">{weight} KG</span>
                </div>
                <input
                  type="range"
                  min="40"
                  max="150"
                  value={weight}
                  onChange={(e) => setWeight(Number(e.target.value))}
                  className="w-full h-1 bg-border-dark rounded-lg appearance-none cursor-pointer accent-primary"
                />
                <div className="flex justify-between text-[10px] text-text-muted">
                  <span>40 KG</span>
                  <span>150 KG</span>
                </div>
              </div>

              {/* Height Slider */}
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs font-bold uppercase tracking-widest">
                  <span className="text-text-light">HEIGHT</span>
                  <span className="text-primary text-sm">{height} CM</span>
                </div>
                <input
                  type="range"
                  min="120"
                  max="220"
                  value={height}
                  onChange={(e) => setHeight(Number(e.target.value))}
                  className="w-full h-1 bg-border-dark rounded-lg appearance-none cursor-pointer accent-primary"
                />
                <div className="flex justify-between text-[10px] text-text-muted">
                  <span>120 CM</span>
                  <span>220 CM</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Results Display */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={scaleIn}
            className="lg:col-span-6 glassmorphism p-8 md:p-10 border border-border-dark flex flex-col justify-between h-full relative"
          >
            <div className="space-y-6">
              <h3 className="font-display font-black text-xl uppercase tracking-wider text-white flex items-center gap-2">
                <Activity className="w-5 h-5 text-primary" />
                METRIC REPORT
              </h3>

              <div className="grid grid-cols-2 gap-6 bg-black/40 p-6 border border-border-dark">
                <div>
                  <span className="text-[10px] text-text-muted font-display font-bold uppercase tracking-wider block mb-1">
                    YOUR BMI INDEX
                  </span>
                  <span className="font-display font-black text-4xl sm:text-5xl text-white">
                    {bmi}
                  </span>
                </div>
                <div>
                  <span className="text-[10px] text-text-muted font-display font-bold uppercase tracking-wider block mb-1">
                    CLASSIFICATION
                  </span>
                  <span className="font-display font-black text-2xl uppercase tracking-wider text-primary block mt-2">
                    {category}
                  </span>
                </div>
              </div>

              {/* Graphical Scale bar */}
              <div className="space-y-2">
                <div className="relative w-full h-2.5 bg-border-dark rounded-none overflow-visible">
                  {/* Color bands */}
                  <div className="absolute inset-y-0 left-0 w-[17.5%] bg-blue-500/25" title="Underweight" />
                  <div className="absolute inset-y-0 left-[17.5%] w-[32.5%] bg-green-500/25" title="Normal" />
                  <div className="absolute inset-y-0 left-[50%] w-[25%] bg-yellow-500/25" title="Overweight" />
                  <div className="absolute inset-y-0 left-[75%] w-[25%] bg-red-500/25" title="Obese" />

                  {/* Indicator Pin */}
                  <div 
                    className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-primary border-2 border-white shadow-[0_0_8px_#FF0E1F] transition-all duration-300"
                    style={{ left: `${getPointerPosition()}%` }}
                  />
                </div>
                <div className="flex justify-between text-[8px] text-text-muted uppercase tracking-widest font-sans">
                  <span>Under (18.5)</span>
                  <span>Normal (25)</span>
                  <span>Over (30)</span>
                  <span>Obese (30+)</span>
                </div>
              </div>

              {/* Coaching Suggestion */}
              <div className="flex gap-3 bg-primary/5 border border-primary/10 p-4 text-xs font-sans leading-relaxed text-text-light">
                <Info className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-white uppercase block mb-1">COACH RECOMMENDATION</span>
                  {advice}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default BMICalculator;
