import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { JITTER_EASE, VIEWPORT_CONFIG } from '../motion/presets';
import { LetterReveal } from './motion/KineticText';

const SectionHeading = ({ title, italicAccent, subtitle, indexLabel, className = '' }) => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className={`mb-10 ${className}`}>
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={VIEWPORT_CONFIG}
        transition={{ duration: 0.4, ease: JITTER_EASE }}
        className="flex items-center gap-3 mb-2.5"
      >
        {indexLabel && (
          <span className="font-mono text-[11px] font-medium text-[#1E1E1E] px-2 py-0.5 rounded-sm bg-[#EAE4FA] border border-black/10">
            {indexLabel}
          </span>
        )}
        <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#6E6E6E]">
          {subtitle}
        </span>
      </motion.div>

      <h2 className="font-editorial text-4xl sm:text-5xl font-normal leading-[1.08] tracking-tight text-[#1E1E1E]">
        <LetterReveal text={title} stagger={0.02} />
        {italicAccent && (
          <>
            {' '}
            <motion.span
              initial={
                shouldReduceMotion
                  ? false
                  : { opacity: 0, letterSpacing: '0.06em', filter: 'blur(3px)' }
              }
              whileInView={{ opacity: 1, letterSpacing: '0em', filter: 'blur(0px)' }}
              viewport={VIEWPORT_CONFIG}
              transition={{ duration: 0.55, delay: 0.14, ease: JITTER_EASE }}
              className="italic text-[#5A4896] inline-block"
            >
              {italicAccent}
            </motion.span>
          </>
        )}
      </h2>
    </div>
  );
};

export default SectionHeading;
