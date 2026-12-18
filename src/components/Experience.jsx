import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Briefcase, Calendar, MapPin } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { experienceItems as experiences } from '../data/resumeData';
import { JITTER_EASE, VIEWPORT_CONFIG } from '../motion/presets';

const Experience = () => {
  const shouldReduceMotion = useReducedMotion();
  return (
    <section
      id="experience"
      className="bg-[#FFFFFF] text-[#1E1E1E] py-24 border-b border-black/[0.08] relative"
    >
      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <SectionHeading
          indexLabel="04"
          subtitle="Hands-on Practice"
          title="Professional"
          italicAccent="Experience"
        />

        <div className="relative border-l border-black/15 pl-7 sm:pl-9 ml-2 space-y-8">
          {experiences.map((item, index) => (
            <motion.div
              key={`${item.company}-${item.role}`}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: index * 0.07, ease: JITTER_EASE }}
              viewport={VIEWPORT_CONFIG}
              className="relative"
            >
              <div className="absolute -left-[41px] sm:-left-[49px] top-1 w-7 h-7 rounded-sm bg-[#EAE4FA] border border-black/15 flex items-center justify-center text-[#1E1E1E]">
                <Briefcase size={13} />
              </div>

              <div className="bg-[#FAF9F5] rounded-md p-6 sm:p-8 border border-black/[0.09] hover:border-black/20 transition-colors">
                <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4 mb-3">
                  <div>
                    <h3 className="font-editorial text-2xl sm:text-3xl font-normal text-[#1E1E1E] mb-1">
                      {item.role}
                    </h3>
                    <h4 className="text-[#5A4896] text-sm sm:text-base font-semibold">
                      {item.company}
                    </h4>
                  </div>

                  <div className="inline-flex items-center gap-2 text-[#1E1E1E] text-xs font-mono bg-[#FFFFFF] px-3 py-1 rounded-sm border border-black/[0.09] w-fit shrink-0">
                    <Calendar size={12} className="text-[#5A4896]" />
                    <span>{item.date}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-[#6E6E6E] text-xs font-mono mb-4">
                  <MapPin size={13} className="shrink-0" />
                  <span>{item.location}</span>
                </div>

                <p className="text-[#444444] leading-relaxed mb-5 text-sm sm:text-base">
                  {item.desc}
                </p>

                <div className="flex flex-wrap gap-2">
                  {item.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-1 bg-[#FFFFFF] text-[11px] font-mono text-[#1E1E1E] rounded-sm border border-black/[0.09]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
