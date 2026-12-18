import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Eye } from 'lucide-react';
import { FiGithub } from 'react-icons/fi';
import SectionHeading from './SectionHeading';

const CLOAK_SCREENSHOT_URL =
  'https://raw.githubusercontent.com/bishwashreechakraborty-gif/AI-Invisible-Cloak/main/AI%20Invisible%20Cloak/output/screenshots/cloak_snap_20260817_193104.png';

const FeaturedProject = () => {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <section className="bg-[#FAF9F6] text-[#252525] pt-24 pb-10 border-t border-black/[0.08] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <SectionHeading
          indexLabel="03"
          subtitle="Featured Masterpiece"
          title="Computer Vision"
          italicAccent="Spotlight"
          className="!mb-10"
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          viewport={{ once: true }}
          className="bg-[#F2F0EA] border border-black/[0.09] hover:border-[#B9A7E8] rounded-3xl p-6 sm:p-8 lg:p-10 transition-all duration-300 group shadow-[0_12px_40px_rgba(37,37,37,0.04)]"
        >
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#B9C9B3]/45 border border-black/10 text-xs font-mono text-[#252525]">
                <Eye size={13} />
                <span>Real-Time Computer Vision</span>
              </div>

              <h3 className="font-editorial text-3xl sm:text-4xl font-normal text-[#252525]">
                AI Invisible Cloak
              </h3>

              <p className="text-[#555555] text-base leading-relaxed">
                A real-time computer vision project that creates an invisibility effect using Python and OpenCV. By manipulating the background and foreground using HSV color detection and AI-based person segmentation, it simulates the iconic Harry Potter invisibility cloak.
              </p>

              <div className="flex flex-wrap gap-2">
                {['Python', 'OpenCV', 'MediaPipe', 'HSV Color Detection', 'Computer Vision'].map(
                  (tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 bg-[#FAF9F6] border border-black/[0.09] rounded-full text-xs font-medium text-[#252525]"
                    >
                      {tag}
                    </span>
                  )
                )}
              </div>

              <div className="pt-2">
                <a
                  href="https://github.com/bishwashreechakraborty-gif/AI-Invisible-Cloak"
                  target="_blank"
                  rel="noreferrer"
                  className="group/btn inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#252525] hover:bg-[#3A3A3A] text-[#FAF9F6] text-sm font-semibold transition-all"
                >
                  <FiGithub size={16} />
                  <span>View on GitHub</span>
                  <ArrowUpRight
                    size={15}
                    className="group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform"
                  />
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative rounded-2xl overflow-hidden border border-black/10 bg-[#FAF9F6] aspect-video flex items-center justify-center shadow-sm">
                {!imgFailed ? (
                  <img
                    src={CLOAK_SCREENSHOT_URL}
                    alt="AI Invisible Cloak real-time output screenshot"
                    loading="lazy"
                    onError={() => setImgFailed(true)}
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                  />
                ) : (
                  <div className="flex flex-col items-center gap-3 text-[#6E5AA8] p-8 text-center">
                    <Eye size={40} />
                    <span className="font-mono text-xs uppercase tracking-wider text-[#555555]">
                      OpenCV + MediaPipe Hybrid Masking
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default FeaturedProject;
