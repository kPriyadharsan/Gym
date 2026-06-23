import { useEffect, useState } from 'react';
import { animate } from 'framer-motion';

/**
 * Animated counter hook using requestAnimationFrame loops via framer-motion.
 * @param {number} target - The final number value.
 * @param {number} duration - Animation cycle duration in seconds.
 * @param {boolean} trigger - Starts transition when true.
 */
export const useAnimateCounter = (target, duration = 1.5, trigger = true) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!trigger) return;
    
    const controls = animate(0, target, {
      duration: duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (value) => setCount(Math.floor(value)),
    });

    return () => controls.stop();
  }, [target, duration, trigger]);

  return count;
};
