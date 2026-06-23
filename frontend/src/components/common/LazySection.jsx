import React from 'react';
import { useIntersectionObserver } from '@/hooks/useIntersectionObserver';

const SectionSkeleton = () => (
  <div className="py-24 px-6 md:px-12 w-full bg-black border-b border-border-dark animate-pulse min-h-[300px] flex items-center justify-center">
    <div className="max-w-7xl w-full mx-auto space-y-8">
      <div className="h-4 bg-bg-card w-24 mx-auto border border-border-dark" />
      <div className="h-10 bg-bg-card w-72 mx-auto border border-border-dark" />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-8">
        <div className="h-48 bg-bg-card border border-border-dark" />
        <div className="h-48 bg-bg-card border border-border-dark" />
        <div className="h-48 bg-bg-card border border-border-dark" />
      </div>
    </div>
  </div>
);

/**
 * Lazy reveal wrapper component using the IntersectionObserver hook.
 */
const LazySection = ({ children, skeleton }) => {
  const [elementRef, isIntersecting] = useIntersectionObserver({
    threshold: 0.05,
    triggerOnce: true,
  });

  return (
    <div ref={elementRef} className="w-full min-h-[50px]">
      {isIntersecting ? children : skeleton || <SectionSkeleton />}
    </div>
  );
};

export default LazySection;
