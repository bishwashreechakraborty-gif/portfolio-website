import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Award, Download, FileText } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { certificationItems as certs } from '../data/resumeData';
import { JITTER_EASE, VIEWPORT_CONFIG } from '../motion/presets';

const CERT_BORDERS = [
  'border-t-[#B9A7E8]',
  'border-t-[#8CB8E8]',
  'border-t-[#E4B49D]',
  'border-t-[#D9C786]',
  'border-t-[#B9A7E8]',
];

const Certifications = () => {
  const [isGeneratingResume, setIsGeneratingResume] = useState(false);
  const shouldReduceMotion = useReducedMotion();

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

  return (
    <section
      id="resume"
      className="bg-[#FFFFFF] text-[#1E1E1E] py-24 border-b border-black/[0.08] relative"
    >
      <div className="max-w-6xl mx-auto px-6 relative z-10">
        {/* Minimal Resume Download Strip */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          viewport={{ once: true }}
          className="bg-[#FAF9F5] border border-black/[0.1] rounded-md p-6 sm:p-8 mb-16 flex flex-col md:flex-row md:items-center justify-between gap-6"
        >
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-sm bg-[#EAE4FA] border border-black/[0.08] font-mono text-[11px] text-[#1E1E1E]">
              <FileText size={12} className="text-[#5A4896]" />
              <span>ATS-Friendly PDF Resume</span>
            </div>
            <h3 className="font-editorial text-3xl sm:text-4xl font-normal text-[#1E1E1E]">
              Resume &amp; <span className="italic text-[#5A4896]">Credentials</span>
            </h3>
            <p className="text-sm sm:text-base text-[#555555] leading-relaxed">
              Dynamically compiled from my verified portfolio information and synced GitHub projects into a 1-page ATS resume.
            </p>
          </div>

          <motion.a
            href="/resume.pdf"
            onClick={handleDownloadResume}
            aria-busy={isGeneratingResume}
            whileHover={shouldReduceMotion ? undefined : { y: -2 }}
            whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
            transition={{ duration: 0.2, ease: JITTER_EASE }}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md bg-[#1E1E1E] hover:bg-[#333333] text-[#FFFFFF] font-semibold text-sm transition-colors shrink-0"
          >
            <Download size={16} />
            <span>{isGeneratingResume ? 'Preparing Resume...' : 'Download Resume'}</span>
          </motion.a>
        </motion.div>

        {/* Licenses & Certifications */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <SectionHeading
            indexLabel="06"
            subtitle="Verified Credentials"
            title="Licenses &"
            italicAccent="Certifications"
            className="!mb-0"
          />
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-sm bg-[#FAF9F5] border border-black/[0.09] font-mono text-xs text-[#1E1E1E] w-fit">
            <Award size={14} className="text-[#5A4896]" />
            <span>{certs.length} Verified Credentials</span>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {certs.map((cert, index) => (
            <motion.div
              key={cert.credentialId}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.05, ease: JITTER_EASE }}
              viewport={VIEWPORT_CONFIG}
              className={`bg-[#FAF9F5] rounded-md p-6 border border-black/[0.09] border-t-2 ${
                CERT_BORDERS[index % CERT_BORDERS.length]
              } hover:border-black/20 transition-colors flex flex-col justify-between`}
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-4">
                  <Award size={16} className="text-[#5A4896]" />
                  <span className="text-xs font-mono text-[#6E6E6E]">Issued {cert.date}</span>
                </div>

                <h4 className="font-editorial text-2xl font-normal text-[#1E1E1E] mb-1.5">
                  {cert.title}
                </h4>
                <p className="text-[#5A4896] text-xs font-semibold uppercase tracking-wide mb-3">
                  {cert.issuer}
                </p>

                <p className="text-[11px] text-[#6E6E6E] font-mono break-all mb-4">
                  ID: {cert.credentialId}
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5 pt-3.5 border-t border-black/[0.08]">
                {cert.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-2.5 py-0.5 bg-[#FFFFFF] text-[11px] font-mono text-[#1E1E1E] rounded-sm border border-black/[0.08]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;
