import React from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';

/**
 * Signature Jitter-inspired motion detail:
 * A subtle curved path + morphing pastel geometric emblem driven smoothly by page scroll.
 * Non-intrusive, pointer-events-none, hidden on narrow screens & reduced-motion mode.
 */
const MORPH_PATHS = [
  // Circle
  'M 24 4 C 35 4 44 13 44 24 C 44 35 35 44 24 44 C 13 44 4 35 4 24 C 4 13 13 4 24 4 Z',
  // Rounded Squircle
  'M 24 4 C 39 4 44 9 44 24 C 44 39 39 44 24 44 C 9 44 4 39 4 24 C 4 9 9 4 24 4 Z',
  // Soft Organic Petal
  'M 24 5 C 34 3 45 12 43 24 C 41 36 33 45 22 43 C 11 41 3 33 5 22 C 7 11 14 7 24 5 Z',
  // Back to Circle
  'M 24 4 C 35 4 44 13 44 24 C 44 35 35 44 24 44 C 13 44 4 35 4 24 C 4 13 13 4 24 4 Z',
];

const SignatureMotif = () => {
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const rotation = useTransform(scrollYProgress, [0, 1], [0, 180]);
  const dotY = useTransform(scrollYProgress, [0, 1], [6, 58]);
  const dotX = useTransform(scrollYProgress, [0, 0.5, 1], [10, 22, 10]);

  if (shouldReduceMotion) {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      className="hidden lg:flex fixed right-6 bottom-6 z-30 pointer-events-none flex-col items-center gap-2 opacity-85"
    >
      {/* Curved scroll-track path with traveling pastel node */}
      <svg width="32" height="64" viewBox="0 0 32 64" fill="none" className="overflow-visible">
        <path
          d="M 10 6 Q 26 32 10 58"
          stroke="rgba(30,30,30,0.14)"
          strokeWidth="1.25"
          strokeDasharray="3 3"
          fill="none"
        />
        <motion.circle
          cx={dotX}
          cy={dotY}
          r="4"
          fill="#EAE4FA"
          stroke="#5A4896"
          strokeWidth="1.25"
        />
      </svg>

      {/* Morphing Pastel Emblem */}
      <motion.div style={{ rotate: rotation }}>
        <svg width="38" height="38" viewBox="0 0 48 48" fill="none">
          <motion.path
            d={MORPH_PATHS[0]}
            animate={{ d: MORPH_PATHS }}
            transition={{
              duration: 12,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            fill="#F9E6DC"
            fillOpacity="0.85"
            stroke="rgba(30,30,30,0.18)"
            strokeWidth="1.4"
          />
          <circle cx="24" cy="24" r="4.5" fill="#EAE4FA" stroke="#5A4896" strokeWidth="1.2" />
        </svg>
      </motion.div>
    </div>
  );
};

export default SignatureMotif;
