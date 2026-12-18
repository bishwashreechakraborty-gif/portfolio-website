import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { JITTER_EASE, VIEWPORT_CONFIG } from '../../motion/presets';

/**
 * Letter-by-letter staggered reveal with blur-to-sharp entrance.
 * Preserves full screen-reader accessibility via aria-label.
 */
export const LetterReveal = ({
  text,
  className = '',
  delay = 0,
  stagger = 0.022,
  immediate = false,
}) => {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <span className={className}>{text}</span>;
  }

  const chars = Array.from(text);

  return (
    <span className={className} aria-label={text}>
      {chars.map((char, idx) => {
        const content = char === ' ' ? '\u00A0' : char;
        const motionProps = immediate
          ? {
              initial: { opacity: 0, y: 10, filter: 'blur(4px)' },
              animate: { opacity: 1, y: 0, filter: 'blur(0px)' },
            }
          : {
              initial: { opacity: 0, y: 10, filter: 'blur(4px)' },
              whileInView: { opacity: 1, y: 0, filter: 'blur(0px)' },
              viewport: VIEWPORT_CONFIG,
            };

        return (
          <motion.span
            key={`${char}-${idx}`}
            aria-hidden="true"
            {...motionProps}
            transition={{
              duration: 0.38,
              delay: delay + idx * stagger,
              ease: JITTER_EASE,
            }}
            className="inline-block"
          >
            {content}
          </motion.span>
        );
      })}
    </span>
  );
};

/**
 * Word-by-word masked upward + blur reveal with optional animated underline on highlighted words.
 */
export const WordReveal = ({
  words,
  highlightWords = [],
  underlineWord = '',
  delay = 0.1,
  stagger = 0.045,
}) => {
  const shouldReduceMotion = useReducedMotion();
  const highlightSet = new Set(highlightWords.map((w) => w.toLowerCase()));

  return (
    <>
      {words.map((word, index) => {
        const cleanLower = word.toLowerCase();
        const isHighlighted = highlightSet.has(cleanLower);
        const hasUnderline = underlineWord && cleanLower === underlineWord.toLowerCase();

        if (shouldReduceMotion) {
          return (
            <span
              key={`${word}-${index}`}
              className={`relative inline-block mr-[0.23em] ${
                isHighlighted ? 'italic text-[#5A4896]' : ''
              }`}
            >
              {word}
              {hasUnderline && (
                <span
                  aria-hidden="true"
                  className="absolute left-0 right-0 bottom-0.5 h-[2px] bg-[#B9A7E8]"
                />
              )}
            </span>
          );
        }

        return (
          <span
            key={`${word}-${index}`}
            className="inline-block overflow-hidden align-bottom mr-[0.23em] pb-1"
          >
            <motion.span
              initial={{ opacity: 0, y: '65%', filter: 'blur(4px)' }}
              animate={{ opacity: 1, y: '0%', filter: 'blur(0px)' }}
              transition={{
                duration: 0.48,
                delay: delay + index * stagger,
                ease: JITTER_EASE,
              }}
              className={`relative inline-block ${
                isHighlighted ? 'italic text-[#5A4896]' : ''
              }`}
            >
              {word}
              {hasUnderline && (
                <motion.span
                  aria-hidden="true"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{
                    duration: 0.55,
                    delay: delay + words.length * stagger + 0.12,
                    ease: JITTER_EASE,
                  }}
                  className="origin-left absolute left-0 right-0 bottom-0.5 h-[2px] bg-[#B9A7E8]"
                />
              )}
            </motion.span>
          </span>
        );
      })}
    </>
  );
};
