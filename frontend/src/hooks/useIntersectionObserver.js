import { useEffect, useState, useRef } from 'react';

/**
 * Standard hook wrapping IntersectionObserver.
 * @param {object} options - Threshold, margins, triggerOnce flag.
 */
export const useIntersectionObserver = (options = {}) => {
  const [isIntersecting, setIsIntersecting] = useState(false);
  const elementRef = useRef(null);

  useEffect(() => {
    const current = elementRef.current;
    if (!current) return;

    const observer = new IntersectionObserver(([entry]) => {
      setIsIntersecting(entry.isIntersecting);
      if (entry.isIntersecting && options.triggerOnce) {
        observer.unobserve(current);
      }
    }, options);

    observer.observe(current);

    return () => {
      if (current && !options.triggerOnce) {
        observer.unobserve(current);
      }
    };
  }, [options.root, options.rootMargin, options.threshold, options.triggerOnce]);

  return [elementRef, isIntersecting];
};
