import React, { useState } from 'react';
import { motion } from 'framer-motion';

/**
 * High-performance image loader wrapping skeleton states and hardware transitions.
 */
const ImageLoader = ({ src, alt, className, aspect = 'aspect-video' }) => {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className={`relative overflow-hidden bg-bg-card border border-border-dark ${aspect} ${className}`}>
      {/* Pulse Skeleton Placeholder */}
      {!loaded && (
        <div className="absolute inset-0 bg-black/60 flex items-center justify-center animate-pulse z-10 border border-border-dark">
          <div className="w-6 h-6 rounded-full border border-primary/20 border-t-primary animate-spin" />
        </div>
      )}

      {/* Actual Rendering Node */}
      <motion.img
        src={src}
        alt={alt}
        initial={{ opacity: 0 }}
        animate={{ opacity: loaded ? 1 : 0 }}
        transition={{ duration: 0.4 }}
        onLoad={() => setLoaded(true)}
        className="w-full h-full object-cover object-center transition-all duration-700"
      />
    </div>
  );
};

export default ImageLoader;
