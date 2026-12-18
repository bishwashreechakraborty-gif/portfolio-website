/**
 * Centralized Jitter-inspired motion presets for consistent, lightweight editorial motion.
 */

export const JITTER_EASE = [0.22, 1, 0.36, 1];
export const JITTER_SOFT_EASE = [0.4, 0, 0.2, 1];

export const JITTER_SPRING = {
  type: 'spring',
  stiffness: 280,
  damping: 30,
  mass: 0.85,
};

export const VIEWPORT_CONFIG = {
  once: true,
  amount: 0.15,
};

export const fadeUpPreset = (delay = 0, distance = 16) => ({
  initial: { opacity: 0, y: distance },
  whileInView: { opacity: 1, y: 0 },
  viewport: VIEWPORT_CONFIG,
  transition: { duration: 0.48, delay, ease: JITTER_EASE },
});

export const blurRevealPreset = (delay = 0, distance = 14) => ({
  initial: { opacity: 0, y: distance, filter: 'blur(5px)' },
  whileInView: { opacity: 1, y: 0, filter: 'blur(0px)' },
  viewport: VIEWPORT_CONFIG,
  transition: { duration: 0.52, delay, ease: JITTER_EASE },
});

export const scaleRevealPreset = (delay = 0) => ({
  initial: { opacity: 0, scale: 0.96, y: 12 },
  whileInView: { opacity: 1, scale: 1, y: 0 },
  viewport: VIEWPORT_CONFIG,
  transition: { duration: 0.48, delay, ease: JITTER_EASE },
});

export const staggerContainerPreset = (staggerChildren = 0.05, delayChildren = 0) => ({
  initial: 'hidden',
  whileInView: 'visible',
  viewport: VIEWPORT_CONFIG,
  variants: {
    hidden: {},
    visible: {
      transition: {
        staggerChildren,
        delayChildren,
      },
    },
  },
});

export const staggerItemPreset = {
  hidden: { opacity: 0, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.36, ease: JITTER_EASE },
  },
};
