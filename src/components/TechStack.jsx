import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { BrainCircuit, Code2, Database, Globe, Wrench } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { resumeSkillGroups } from '../data/resumeData';
import { JITTER_EASE, staggerContainerPreset, staggerItemPreset, VIEWPORT_CONFIG } from '../motion/presets';

const SKILL_CATEGORIES = [
  {
    title: 'Programming Languages',
    icon: Code2,
    tagBg: 'bg-[#FAF9F5]',
    accentBar: 'border-t-[#B9A7E8]',
    items: resumeSkillGroups[0]?.items || ['Python', 'C', 'C++', 'Java', 'JavaScript', 'SQL'],
  },
  {
    title: 'Web Development',
    icon: Globe,
    tagBg: 'bg-[#E3EEF9]/70',
    accentBar: 'border-t-[#8CB8E8]',
    items: ['React', 'Vite', 'Tailwind CSS', 'FastAPI', 'Flask', 'Framer Motion'],
  },
  {
    title: 'AI / Machine Learning',
    icon: BrainCircuit,
    tagBg: 'bg-[#EAE4FA]/80',
    accentBar: 'border-t-[#B9A7E8]',
    spanClass: 'lg:col-span-2',
    items: resumeSkillGroups[1]?.items || ['PyTorch', 'TensorFlow', 'OpenCV', 'LangGraph'],
  },
  {
    title: 'Databases',
    icon: Database,
    tagBg: 'bg-[#F9E6DC]/80',
    accentBar: 'border-t-[#E4B49D]',
    items: ['PostgreSQL', 'MySQL', 'SQLite', 'ChromaDB'],
  },
  {
    title: 'Tools and Technologies',
    icon: Wrench,
    tagBg: 'bg-[#FBF4D9]/85',
    accentBar: 'border-t-[#D9C786]',
    items: resumeSkillGroups[3]?.items || ['Git', 'GitHub', 'Docker', 'Pytest', 'Jupyter'],
  },
];

const TechStack = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="skills"
      className="py-24 bg-[#FAF9F5] text-[#1E1E1E] border-b border-black/[0.08] relative"
    >
      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <SectionHeading
            indexLabel="02"
            subtitle="Verified Capabilities"
            title="Technical"
            italicAccent="Skills"
            className="!mb-0"
          />
          <motion.p
            initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_CONFIG}
            transition={{ duration: 0.45, delay: 0.1, ease: JITTER_EASE }}
            className="text-sm text-[#6E6E6E] max-w-md leading-relaxed"
          >
            Technologies practiced across my B.Tech coursework, IIT Guwahati internship, and public GitHub repositories.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {SKILL_CATEGORIES.map((category, index) => {
            const Icon = category.icon;
            return (
              <motion.div
                key={category.title}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_CONFIG}
                transition={{ duration: 0.45, delay: index * 0.05, ease: JITTER_EASE }}
                className={`bg-[#FFFFFF] ${category.spanClass || ''} border border-black/[0.09] border-t-2 ${category.accentBar} rounded-md p-6 hover:border-black/20 transition-colors group`}
              >
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-8 h-8 rounded-sm bg-[#FAF9F5] border border-black/[0.08] flex items-center justify-center text-[#1E1E1E] group-hover:scale-105 transition-transform">
                    <Icon size={16} />
                  </div>
                  <h3 className="text-sm font-semibold uppercase tracking-wider text-[#1E1E1E]">
                    {category.title}
                  </h3>
                </div>

                <motion.div
                  {...(shouldReduceMotion ? {} : staggerContainerPreset(0.025, index * 0.03))}
                  className="flex flex-wrap gap-2"
                >
                  {category.items.map((item) => (
                    <motion.span
                      key={item}
                      variants={shouldReduceMotion ? undefined : staggerItemPreset}
                      whileHover={shouldReduceMotion ? undefined : { y: -1.5 }}
                      className={`px-3 py-1.5 rounded-sm text-xs font-medium text-[#1E1E1E] ${category.tagBg} border border-black/[0.08] transition-shadow hover:shadow-xs cursor-default`}
                    >
                      {item}
                    </motion.span>
                  ))}
                </motion.div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default TechStack;
