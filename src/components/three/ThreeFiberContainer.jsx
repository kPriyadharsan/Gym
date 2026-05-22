import React, { Suspense } from 'react';
import { motion } from 'framer-motion';
import { Shield, Sparkles } from 'lucide-react';

const ThreeFiberContainer = ({ children, fallbackImage, className }) => {
  // Production-grade cinematic grid placeholder that visually mirrors a 3D canvas
  return (
    <div className={`relative overflow-hidden w-full h-full min-h-[400px] bg-black border border-border-dark rounded-lg flex items-center justify-center ${className}`}>
      {/* Cinematic Cyber Grid Backdrop */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,14,31,0.08)_0%,transparent_60%)] z-0" />
      
      {/* 3D Perspective Lines */}
      <div 
        className="absolute inset-0 opacity-20 pointer-events-none z-0"
        style={{
          backgroundImage: `
            linear-gradient(to right, #1a1a1a 1px, transparent 1px),
            linear-gradient(to bottom, #1a1a1a 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px',
          transform: 'perspective(500px) rotateX(60deg) translateY(-30px)',
          transformOrigin: 'top center',
        }}
      />
      
      {/* Glow highlight */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-[2px] bg-gradient-to-r from-transparent via-primary to-transparent opacity-50 shadow-[0_0_15px_#FF0E1F]" />

      <div className="relative z-10 flex flex-col items-center justify-center p-8 text-center max-w-md">
        {/* Futuristic Icon Ring */}
        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="w-16 h-16 rounded-full border border-dashed border-primary/40 flex items-center justify-center mb-4 relative"
        >
          <div className="absolute inset-2 rounded-full border border-primary/20 animate-pulse" />
          <Sparkles className="w-6 h-6 text-primary" />
        </motion.div>

        <h3 className="font-display font-bold text-lg text-white uppercase tracking-wider mb-2">
          R3F Canvas Sandbox
        </h3>
        <p className="text-sm text-text-muted mb-4 font-sans leading-relaxed">
          Isolated viewport initialized. Connect your React Three Fiber models (e.g. 3D Dumbbell or Athlete Mesh) directly into this mounting frame.
        </p>
        
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-xs font-semibold text-primary uppercase tracking-widest">
          <Shield className="w-3.5 h-3.5" />
          WebGL-ready container
        </div>
      </div>

      {/* Render R3F elements here if injected via children */}
      {children && (
        <div className="absolute inset-0 z-20">
          <Suspense fallback={<div className="text-white">Loading 3D Sandbox...</div>}>
            {children}
          </Suspense>
        </div>
      )}
    </div>
  );
};

export default ThreeFiberContainer;
