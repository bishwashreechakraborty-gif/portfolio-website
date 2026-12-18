import React, { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Download, Mail } from 'lucide-react';
import { FiGithub, FiLinkedin } from 'react-icons/fi';
import { JITTER_EASE } from '../motion/presets';
import { LetterReveal, WordReveal } from './motion/KineticText';

const HEADLINE_WORDS = [
  'Building',
  'thoughtful',
  'digital',
  'experiences',
  'through',
  'code,',
  'AI,',
  'and',
  'engineering.',
];

const Hero = () => {
  const [isGeneratingResume, setIsGeneratingResume] = useState(false);
  const [supportsFinePointer, setSupportsFinePointer] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const heroRef = useRef(null);

  // Pointer parallax motion values (enabled only on fine-pointer desktop when reduced motion is off)
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 120, damping: 24, mass: 0.6 });
  const smoothY = useSpring(pointerY, { stiffness: 120, damping: 24, mass: 0.6 });
  const backdropX = useTransform(smoothX, (v) => v * -1.4);
  const backdropY = useTransform(smoothY, (v) => v * -1.4);

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return undefined;
    const media = window.matchMedia('(hover: hover) and (pointer: fine)');
    const updateMatch = () => setSupportsFinePointer(media.matches);
    updateMatch();

    if (media.addEventListener) {
      media.addEventListener('change', updateMatch);
      return () => media.removeEventListener('change', updateMatch);
    }
    media.addListener(updateMatch);
    return () => media.removeListener(updateMatch);
  }, []);

  const handlePointerMove = (event) => {
    if (!supportsFinePointer || shouldReduceMotion || !heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    const relX = (event.clientX - rect.left) / rect.width - 0.5;
    const relY = (event.clientY - rect.top) / rect.height - 0.5;
    pointerX.set(relX * 12);
    pointerY.set(relY * 12);
  };

  const handlePointerLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  const handleDownloadResume = async (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      return;
    }
    event.preventDefault();
    if (isGeneratingResume) return;

    setIsGeneratingResume(true);
    try {
      const { downloadDynamicResumePdf } = await import('../services/resumePdfGenerator');
      await downloadDynamicResumePdf();
    } catch {
      const fallbackLink = document.createElement('a');
      fallbackLink.href = '/resume.pdf';
      fallbackLink.download = 'Bishwashree_Chakraborty_Resume.pdf';
      document.body.appendChild(fallbackLink);
      fallbackLink.click();
      document.body.removeChild(fallbackLink);
    } finally {
      setIsGeneratingResume(false);
    }
  };

  const buttonMotion = shouldReduceMotion
    ? {}
    : {
        whileHover: { y: -2 },
        whileTap: { scale: 0.98 },
        transition: { duration: 0.2, ease: JITTER_EASE },
      };

  return (
    <section
      ref={heroRef}
      id="home"
      onMouseMove={handlePointerMove}
      onMouseLeave={handlePointerLeave}
      className="min-h-[92vh] bg-[#FAF9F5] text-[#1E1E1E] pt-24 sm:pt-28 pb-14 relative overflow-hidden flex flex-col justify-between border-b border-black/[0.08]"
    >
      {/* Subtle pastel ambient backdrop */}
      <div
        aria-hidden="true"
        className="absolute -top-24 -left-24 w-72 h-72 rounded-full bg-[#EAE4FA]/35 blur-3xl pointer-events-none"
      />

      <div className="max-w-6xl mx-auto px-6 w-full relative z-10 my-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-8 lg:gap-x-12 lg:gap-y-6 items-center">
          {/* Block 1: Identity, Name (Letter Reveal), Headline (Word Blur + Underline) & Subtitle */}
          <div className="lg:col-start-1 lg:col-span-7 lg:row-start-1 lg:self-end">
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: JITTER_EASE }}
              className="flex flex-wrap items-center gap-3 mb-6"
            >
              <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#6E6E6E]">
                B.Tech CSE · Barak Valley Engineering College
              </span>
              <span className="text-black/20">/</span>
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-sm bg-[#E3EEF9] border border-black/[0.08] font-mono text-[11px] font-medium text-[#1E1E1E]">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
                Open to Software &amp; AI/ML Internships
              </span>
            </motion.div>

            <p className="font-editorial text-3xl sm:text-4xl text-[#5A4896] italic mb-2.5">
              <LetterReveal text="Bishwashree Chakraborty" immediate delay={0.05} stagger={0.018} />
            </p>

            <h1 className="font-editorial text-4xl sm:text-6xl lg:text-[4.25rem] font-normal tracking-tight leading-[1.04] text-[#1E1E1E] mb-5">
              <WordReveal
                words={HEADLINE_WORDS}
                highlightWords={['code,', 'AI,']}
                underlineWord="AI,"
                delay={0.18}
                stagger={0.042}
              />
            </h1>

            <motion.p
              initial={shouldReduceMotion ? false : { opacity: 0, y: 12, filter: 'blur(4px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 0.55, delay: 0.58, ease: JITTER_EASE }}
              className="text-base sm:text-lg text-[#555555] leading-relaxed max-w-xl"
            >
              Computer Science Engineering undergraduate developing Python backends, deep learning and computer vision pipelines, and full-stack web software—combining IIT Guwahati research experience with clean engineering fundamentals.
            </motion.p>
          </div>

          {/* Block 2: Animated Personal Illustrated Portrait with Desktop Parallax */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.22, ease: JITTER_EASE }}
            className="lg:col-start-8 lg:col-span-5 lg:row-start-1 lg:row-span-2 lg:self-center flex justify-center lg:justify-end py-2"
          >
            <div className="relative w-full max-w-[310px] sm:max-w-[360px] lg:max-w-[400px]">
              {/* Abstract floating & curved geometric shapes behind portrait */}
              <motion.div
                aria-hidden="true"
                style={supportsFinePointer && !shouldReduceMotion ? { x: backdropX, y: backdropY } : undefined}
                className="inset-0 absolute pointer-events-none"
              >
                <div className="jitter-drift-slow absolute -top-5 -right-5 w-44 h-44 rounded-full bg-[#EAE4FA]/85 border border-black/[0.05]" />
                <div className="jitter-drift-alt absolute -bottom-5 -left-5 w-32 h-32 rounded-[24px] bg-[#F9E6DC]/85 border border-black/[0.06]" />
                <div className="jitter-rotate-slow hidden sm:block absolute -top-7 -left-6 w-16 h-16 rounded-full border border-dashed border-black/15">
                  <span className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-[#FBF4D9] border border-black/15" />
                </div>
                <div className="jitter-drift-slow hidden sm:block absolute bottom-7 -right-5 w-5 h-5 rounded-full bg-[#F9D8E6] border border-black/[0.08]" />

                {/* Thin organic curved SVG accent */}
                <svg
                  width="96"
                  height="96"
                  viewBox="0 0 96 96"
                  fill="none"
                  className="hidden sm:block absolute -bottom-8 right-6 opacity-45"
                >
                  <path
                    d="M 8 76 C 28 52, 52 72, 86 18"
                    stroke="#5A4896"
                    strokeWidth="1.2"
                    strokeDasharray="4 4"
                    strokeLinecap="round"
                  />
                </svg>
              </motion.div>

              {/* Gentle floating portrait container with animated subtle pastel rim + desktop parallax */}
              <motion.div
                style={supportsFinePointer && !shouldReduceMotion ? { x: smoothX, y: smoothY } : undefined}
                className="relative z-10"
              >
                <div className="jitter-portrait-float rounded-[29px] p-[1.5px] bg-gradient-to-br from-[#B9A7E8]/60 via-[#F2C7B5]/45 to-[#E3EEF9]/70 shadow-[0_18px_45px_rgba(30,30,30,0.06)] hover:scale-[1.015] transition-transform duration-300">
                  <div className="bg-[#FFFFFF] rounded-[28px] p-3 sm:p-4">
                    <img
                      src="/images/mine.jpg"
                      alt="Personal illustrated portrait of Bishwashree Chakraborty"
                      loading="eager"
                      decoding="async"
                      className="w-full h-auto max-h-[340px] sm:max-h-[400px] lg:max-h-[430px] object-contain rounded-[20px] mx-auto block"
                    />
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Block 3: Sequential Buttons & Verified Links */}
          <div className="lg:col-start-1 lg:col-span-7 lg:row-start-2 lg:self-start">
            <div className="flex flex-wrap items-center gap-3.5 mb-8">
              <motion.a
                href="https://github.com/bishwashreechakraborty-gif"
                target="_blank"
                rel="noreferrer"
                initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.64, ease: JITTER_EASE }}
                {...buttonMotion}
                className="group inline-flex items-center gap-2 px-5 py-3 rounded-md bg-[#1E1E1E] hover:bg-[#333333] text-[#FFFFFF] text-sm font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5A4896]"
              >
                <FiGithub size={16} />
                <span>GitHub</span>
                <ArrowUpRight
                  size={15}
                  className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                />
              </motion.a>

              <motion.a
                href="/resume.pdf"
                onClick={handleDownloadResume}
                aria-busy={isGeneratingResume}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.72, ease: JITTER_EASE }}
                {...buttonMotion}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-md bg-[#EAE4FA] hover:bg-[#DED4F7] border border-[#5A4896]/25 text-[#1E1E1E] text-sm font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5A4896]"
              >
                <Download size={16} />
                <span>{isGeneratingResume ? 'Preparing Resume...' : 'Download Resume'}</span>
              </motion.a>

              <motion.a
                href="#contact"
                initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.8, ease: JITTER_EASE }}
                {...buttonMotion}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-md bg-[#FFFFFF] hover:bg-[#F4F2EC] border border-black/15 text-[#1E1E1E] text-sm font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5A4896]"
              >
                <Mail size={16} />
                <span>Contact</span>
              </motion.a>
            </div>

            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.45, delay: 0.88 }}
              className="flex flex-wrap items-center gap-6 text-xs font-mono text-[#6E6E6E]"
            >
              <a href="#projects" className="nav-underline text-[#1E1E1E] font-medium">
                Selected Works →
              </a>
              <a
                href="https://www.linkedin.com/in/bishwashree-chakraborty-205621327/"
                target="_blank"
                rel="noreferrer"
                className="nav-underline inline-flex items-center gap-1.5 text-[#1E1E1E] font-medium"
              >
                <FiLinkedin size={13} />
                <span>LinkedIn</span>
              </a>
              <span>Assam, India</span>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="max-w-6xl mx-auto px-6 w-full relative z-10 pt-10">
        <a
          href="#about"
          className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#6E6E6E] hover:text-[#1E1E1E] transition-colors"
        >
          <span>Scroll to explore</span>
          <ArrowDown size={13} />
        </a>
      </div>
    </section>
  );
};

export default Hero;
