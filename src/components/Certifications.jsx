import React from 'react';
import { motion } from 'framer-motion';
import SectionHeading from './SectionHeading';
import { Award, ExternalLink } from 'lucide-react';
import { certificationItems as certs } from '../data/resumeData';

const Certifications = () => {

  return (
    <section className="bg-red-600 text-white py-24 px-6 md:px-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-black/10 opacity-30"></div>
      
      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex p-4 bg-white/10 rounded-full backdrop-blur-sm mb-6 border border-white/20 shadow-xl">
            <Award size={48} className="text-white" />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight">Licenses & Certifications</h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certs.map((cert, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-6 hover:bg-white/20 transition-all shadow-xl group"
            >
              <h3 className="text-xl font-bold mb-2 text-white">{cert.title}</h3>
              <p className="text-red-200 font-medium mb-4">{cert.issuer}</p>
              
              <div className="space-y-2 mb-6">
                <p className="text-sm text-white/80">Issued {cert.date}</p>
                <p className="text-xs text-white/60 font-mono break-all">Credential ID: {cert.credentialId}</p>
              </div>

              <div className="flex flex-wrap gap-2 mt-4">
                {cert.skills.map(skill => (
                  <span key={skill} className="px-2 py-1 bg-black/30 text-[10px] font-semibold uppercase tracking-wider text-white/90 rounded border border-white/10">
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
