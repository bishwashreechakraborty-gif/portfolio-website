import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Users, Brain, MessageSquare, Target } from 'lucide-react';
import { JITTER_EASE, VIEWPORT_CONFIG } from '../motion/presets';

const softSkills = [
  {
    name: 'Problem Solving',
    icon: Brain,
    description: 'Analytical approach to tackling complex algorithmic and real-world challenges.',
  },
  {
    name: 'Team Collaboration',
    icon: Users,
    description: 'Thriving in diverse team environments, fostering synergy and shared success.',
  },
  {
    name: 'Communication',
    icon: MessageSquare,
    description: 'Articulating technical concepts clearly to both technical and non-technical audiences.',
  },
  {
    name: 'Adaptability',
    icon: Target,
    description: 'Quickly learning and integrating new technologies in fast-paced environments.',
  },
];

const Skills = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="bg-[#FFFFFF] text-[#1E1E1E] py-16 border-b border-black/[0.08]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-8">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#6E6E6E] mb-1">
            Working Style
          </p>
          <h3 className="font-editorial text-3xl font-normal text-[#1E1E1E]">
            Professional <span className="italic text-[#5A4896]">Soft Skills</span>
          </h3>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 border border-black/[0.09] rounded-md divide-y sm:divide-y-0 sm:divide-x divide-black/[0.09] bg-[#FAF9F5]">
          {softSkills.map((skill, index) => {
            const Icon = skill.icon;
            return (
              <motion.div
                key={skill.name}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.05, ease: JITTER_EASE }}
                viewport={VIEWPORT_CONFIG}
                className="p-6 hover:bg-[#FFFFFF] transition-colors group"
              >
                <Icon
                  size={17}
                  className="text-[#5A4896] mb-3.5 group-hover:scale-110 transition-transform"
                />
                <h4 className="text-base font-semibold text-[#1E1E1E] mb-2">{skill.name}</h4>
                <p className="text-sm text-[#6E6E6E] leading-relaxed">{skill.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skills;
