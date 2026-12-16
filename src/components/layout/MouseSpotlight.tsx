import { useEffect, useState } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'framer-motion';

/**
 * Subtle cursor-following crimson ambient glow in the page background.
 * Uses Framer Motion motion values + spring physics (zero React re-renders per mousemove)
 * and disables itself when reduced motion is preferred or on coarse-pointer devices.
 */
export function MouseSpotlight() {
  const prefersReducedMotion = useReducedMotion();
  const [isPointerFine, setIsPointerFine] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  const mouseX = useMotionValue(-1000);
  const mouseY = useMotionValue(-1000);

  const smoothX = useSpring(mouseX, { stiffness: 180, damping: 28, mass: 0.4 });
  const smoothY = useSpring(mouseY, { stiffness: 180, damping: 28, mass: 0.4 });

  const background = useMotionTemplate`radial-gradient(540px circle at ${smoothX}px ${smoothY}px, rgba(216, 26, 55, 0.11), rgba(216, 26, 55, 0.035) 42%, transparent 72%)`;

  useEffect(() => {
    const media = window.matchMedia('(pointer: fine)');
    const updatePointer = () => setIsPointerFine(media.matches);
    updatePointer();
    media.addEventListener('change', updatePointer);
    return () => media.removeEventListener('change', updatePointer);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion || !isPointerFine) return;

    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [prefersReducedMotion, isPointerFine, isVisible, mouseX, mouseY]);

  if (prefersReducedMotion || !isPointerFine) {
    return null;
  }

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 transition-opacity duration-500"
      style={{
        background,
        opacity: isVisible ? 1 : 0,
      }}
    />
  );
}
