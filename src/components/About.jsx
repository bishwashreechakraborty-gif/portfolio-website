import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import SectionHeading from './SectionHeading';
import { JITTER_EASE, staggerContainerPreset, staggerItemPreset, VIEWPORT_CONFIG } from '../motion/presets';

const EDITORIAL_DETAILS = [
  {
    label: 'Academic Base',
    value: 'B.Tech in Computer Science & Engineering · Barak Valley Engineering College, Assam',
  },
  {
    label: 'Internship Work',
    value: 'Summer Intern at Technology Innovation Hub, IIT Guwahati (MRI Tumor AI)',
  },
  {
    label: 'Recent Focus',
    value: 'Multi-Agent RAG (PathPilot AI) · Offline Lexical Phishing Detection (PhishGuard AI)',
  },
  {
    label: 'Engineering Approach',
    value: 'Modular Python backends, reproducible ML pipelines, automated tests & clean UI',
  },
];

const About = () => {
  const shouldReduceMotion = useReducedMotion();
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const decorY = useTransform(scrollYProgress, [0, 1], [-18, 18]);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="py-24 bg-[#FFFFFF] text-[#1E1E1E] border-b border-black/[0.08] relative overflow-hidden"
    >
      {/* Subtle scroll-responsive geometric accent */}
      <motion.div
        aria-hidden="true"
        style={shouldReduceMotion ? undefined : { y: decorY }}
        className="hidden md:block absolute top-16 right-12 w-24 h-24 rounded-full bg-[#FBF4D9]/70 border border-black/[0.05] pointer-events-none"
      />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <SectionHeading
          indexLabel="01"
          subtitle="Background & Direction"
          title="About"
          italicAccent="Me"
        />

        <div className="grid lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Natural Student-Developer Narrative grounded in GitHub & Portfolio */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_CONFIG}
            transition={{ duration: 0.5, ease: JITTER_EASE }}
            className="lg:col-span-7 space-y-5 text-[#444444] text-base sm:text-lg leading-relaxed"
          >
            <p className="text-xl sm:text-2xl text-[#1E1E1E] font-medium leading-snug">
              I&apos;m a B.Tech Computer Science and Engineering student building practical software across backend APIs, machine learning, and computer vision.
            </p>

            <p>
              My hands-on work started with core C++, Java desktop applications, and OpenCV experiments, and has grown into end-to-end AI systems. During my summer internship at{' '}
              <span className="text-[#1E1E1E] font-medium">IIT Guwahati&apos;s Technology Innovation Hub</span>, I built PyTorch classification and segmentation ensembles paired with Explainable AI (Grad-CAM and uncertainty maps) for brain MRI scans.
            </p>

            <p>
              Across my recent GitHub repositories, I&apos;ve been combining ML with full-stack engineering—building{' '}
              <span className="text-[#1E1E1E] font-medium">PathPilot AI</span> with FastAPI, React, TypeScript, LangGraph, and ChromaDB, packaging{' '}
              <span className="text-[#1E1E1E] font-medium">FoodScan</span> with FastAPI and Docker, and currently developing{' '}
              <span className="text-[#1E1E1E] font-medium">PhishGuard AI</span> around deterministic offline URL feature extraction, SQLite persistence, and Pytest testing before training local classifiers.
            </p>
          </motion.div>

          {/* Editorial Fact Ledger with staggered rows */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_CONFIG}
            transition={{ duration: 0.5, delay: 0.08, ease: JITTER_EASE }}
            className="lg:col-span-5 bg-[#FAF9F5] border border-black/[0.09] rounded-md p-6 sm:p-7"
          >
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#6E6E6E] pb-4 border-b border-black/[0.08]">
              Developer Profile Notes
            </p>

            <motion.dl
              {...(shouldReduceMotion ? {} : staggerContainerPreset(0.06, 0.08))}
              className="divide-y divide-black/[0.08]"
            >
              {EDITORIAL_DETAILS.map((item) => (
                <motion.div
                  key={item.label}
                  variants={shouldReduceMotion ? undefined : staggerItemPreset}
                  className="py-4 first:pt-4 last:pb-0"
                >
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-[#5A4896] mb-1">
                    {item.label}
                  </dt>
                  <dd className="text-sm text-[#1E1E1E] leading-relaxed">{item.value}</dd>
                </motion.div>
              ))}
            </motion.dl>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
