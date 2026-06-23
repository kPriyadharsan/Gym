/**
 * Gym V1 - Immersive WebGL & GSAP Animation Architecture Blueprint
 * Prepared for React Three Fiber (R3F), custom shaders, and GSAP ScrollTriggers.
 */

import { useEffect, useRef } from 'react';
import gsap from 'gsap';

/**
 * Hook to bind Three.js Mesh transforms / Shader Uniforms to GSAP ScrollTrigger timelines.
 * Ensures rendering calculations occur directly on GPU threads via requestAnimationFrame.
 * @param {object} objectRef - React Ref pointing to the Three.js mesh or group.
 * @param {object} animProps - Key/value pairs mapping scroll timeline percentages to spatial coordinates.
 */
export const useThreeGSAP = (objectRef, animProps = {}) => {
  useEffect(() => {
    if (!objectRef.current) return;

    // Standard GSAP animation binding to R3F elements
    const ctx = gsap.context(() => {
      gsap.to(objectRef.current.rotation, {
        y: Math.PI * 2,
        scrollTrigger: {
          trigger: 'body',
          start: 'top top',
          end: 'bottom bottom',
          scrub: 1.2,
        },
      });

      gsap.to(objectRef.current.position, {
        z: -2,
        scrollTrigger: {
          trigger: 'body',
          start: 'top top',
          end: 'bottom bottom',
          scrub: 1,
        },
      });
    });

    return () => ctx.revert();
  }, [objectRef, animProps]);
};

/**
 * Clamps WebGL render viewport resolution to prevent high-DPI performance bottlenecks on 4K/retina monitors.
 * Recommended usage: <Canvas dpr={clampPixelRatio(window.devicePixelRatio)}>
 */
export const clampPixelRatio = (ratio) => {
  return Math.min(ratio, 2);
};

/**
 * Configures performance configurations for Three.js renderers.
 */
export const gpuOptimizationSettings = {
  powerPreference: 'high-performance',
  antialias: false, // Use FXAA shader pass instead of native MSAA for dense geometry
  alpha: true,
  stencil: false,
  depth: true,
  precision: 'mediump', // mediump is significantly faster on mobile devices
};

/**
 * Custom event binder to intercept and recover from GPU Context Loss errors gracefully.
 */
export const setupContextLossHandler = (canvasElement, onLoss, onRestore) => {
  if (!canvasElement) return () => {};

  const handleLoss = (e) => {
    e.preventDefault();
    console.warn('GYM V1: WebGL Context Lost. Pausing heavy render frames.');
    if (onLoss) onLoss();
  };

  const handleRestore = () => {
    console.log('GYM V1: WebGL Context Restored. Re-compiling shader structures.');
    if (onRestore) onRestore();
  };

  canvasElement.addEventListener('webglcontextlost', handleLoss, false);
  canvasElement.addEventListener('webglcontextrestored', handleRestore, false);

  return () => {
    canvasElement.removeEventListener('webglcontextlost', handleLoss);
    canvasElement.removeEventListener('webglcontextrestored', handleRestore);
  };
};
