import React, { useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight, Check, CheckCircle2, Copy, Mail, MapPin, Phone, Send } from 'lucide-react';
import { FiGithub, FiLinkedin } from 'react-icons/fi';
import SectionHeading from './SectionHeading';
import { JITTER_EASE } from '../motion/presets';

const Contact = () => {
  const [status, setStatus] = useState('idle');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const contactRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: contactRef,
    offset: ['start end', 'end start'],
  });
  const orbY = useTransform(scrollYProgress, [0, 1], [-22, 22]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus('submitting');
    setTimeout(() => {
      setStatus('success');
      setTimeout(() => setStatus('idle'), 3000);
    }, 900);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText('bishwashreechakraborty@gmail.com');
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <section
      ref={contactRef}
      id="contact"
      className="bg-[#FAF9F5] text-[#1E1E1E] py-24 border-b border-black/[0.08] relative overflow-hidden"
    >
      <motion.div
        aria-hidden="true"
        style={shouldReduceMotion ? undefined : { y: orbY }}
        className="jitter-drift-slow absolute -bottom-16 right-[10%] w-60 h-60 rounded-full bg-[#EAE4FA]/65 border border-black/[0.05] pointer-events-none"
      />

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Contact Details */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            viewport={{ once: true }}
            className="lg:col-span-6"
          >
            <SectionHeading
              indexLabel="07"
              subtitle="Get In Touch"
              title="Let's Build Something"
              italicAccent="Meaningful."
              className="!mb-5"
            />

            <p className="text-[#555555] text-base sm:text-lg mb-8 max-w-lg leading-relaxed">
              Open to software engineering and AI/ML internships, collaborative technical projects, or engineering conversations. Reach out directly anytime.
            </p>

            <div className="space-y-3.5">
              {/* Email with Copy */}
              <div className="bg-[#FFFFFF] border border-black/[0.09] rounded-md p-4 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3 min-w-0">
                  <Mail size={17} className="text-[#5A4896] shrink-0" />
                  <div className="min-w-0">
                    <p className="text-[11px] font-mono uppercase tracking-wider text-[#6E6E6E]">
                      Email
                    </p>
                    <a
                      href="mailto:bishwashreechakraborty@gmail.com"
                      className="text-sm sm:text-base font-medium text-[#1E1E1E] hover:text-[#5A4896] transition-colors break-all"
                    >
                      bishwashreechakraborty@gmail.com
                    </a>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm text-xs font-medium bg-[#FAF9F5] hover:bg-[#EAE4FA] border border-black/10 text-[#1E1E1E] transition-colors cursor-pointer shrink-0"
                  aria-label="Copy email address"
                >
                  {copiedEmail ? (
                    <>
                      <Check size={13} className="text-emerald-700" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy size={13} />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* Phone & Location */}
              <div className="grid sm:grid-cols-2 gap-3.5">
                <div className="bg-[#FFFFFF] border border-black/[0.09] rounded-md p-4 flex items-center gap-3">
                  <Phone size={17} className="text-[#5A4896] shrink-0" />
                  <div>
                    <p className="text-[11px] font-mono uppercase tracking-wider text-[#6E6E6E]">
                      Phone
                    </p>
                    <a
                      href="tel:+916000941579"
                      className="text-sm sm:text-base font-medium text-[#1E1E1E] hover:text-[#5A4896] transition-colors"
                    >
                      +91 60009 41579
                    </a>
                  </div>
                </div>

                <div className="bg-[#FFFFFF] border border-black/[0.09] rounded-md p-4 flex items-center gap-3">
                  <MapPin size={17} className="text-[#5A4896] shrink-0" />
                  <div>
                    <p className="text-[11px] font-mono uppercase tracking-wider text-[#6E6E6E]">
                      Location
                    </p>
                    <p className="text-sm sm:text-base font-medium text-[#1E1E1E]">Assam, India</p>
                  </div>
                </div>
              </div>

              {/* GitHub & LinkedIn */}
              <div className="grid sm:grid-cols-2 gap-3.5">
                <a
                  href="https://github.com/bishwashreechakraborty-gif"
                  target="_blank"
                  rel="noreferrer"
                  className="bg-[#FFFFFF] border border-black/[0.09] hover:border-[#5A4896] rounded-md p-4 flex items-center justify-between transition-colors group"
                >
                  <div className="flex items-center gap-3">
                    <FiGithub size={17} className="text-[#1E1E1E]" />
                    <div>
                      <p className="text-[11px] font-mono uppercase tracking-wider text-[#6E6E6E]">
                        GitHub
                      </p>
                      <p className="text-sm font-medium text-[#1E1E1E]">bishwashreechakraborty-gif</p>
                    </div>
                  </div>
                  <ArrowUpRight
                    size={15}
                    className="text-[#6E6E6E] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                  />
                </a>

                <a
                  href="https://www.linkedin.com/in/bishwashree-chakraborty-205621327/"
                  target="_blank"
                  rel="noreferrer"
                  className="bg-[#FFFFFF] border border-black/[0.09] hover:border-[#5A4896] rounded-md p-4 flex items-center justify-between transition-colors group"
                >
                  <div className="flex items-center gap-3">
                    <FiLinkedin size={17} className="text-[#1E1E1E]" />
                    <div>
                      <p className="text-[11px] font-mono uppercase tracking-wider text-[#6E6E6E]">
                        LinkedIn
                      </p>
                      <p className="text-sm font-medium text-[#1E1E1E]">LinkedIn Profile</p>
                    </div>
                  </div>
                  <ArrowUpRight
                    size={15}
                    className="text-[#6E6E6E] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                  />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Inquiry Form */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            viewport={{ once: true }}
            className="lg:col-span-6 bg-[#FFFFFF] border border-black/[0.09] p-6 sm:p-8 rounded-md"
          >
            <h3 className="font-editorial text-3xl font-normal text-[#1E1E1E] mb-1.5">
              Send a Message
            </h3>
            <p className="text-sm text-[#6E6E6E] mb-6">
              Leave a note below or reach out directly via email.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label
                  htmlFor="name"
                  className="block font-mono text-[11px] uppercase tracking-wider text-[#555555] mb-1.5"
                >
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  required
                  className="w-full bg-[#FAF9F5] border border-black/10 rounded-sm px-4 py-2.5 text-sm text-[#1E1E1E] placeholder:text-[#999999] focus:outline-none focus:border-[#5A4896] focus:ring-2 focus:ring-[#EAE4FA] transition-colors"
                  placeholder="Your name"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block font-mono text-[11px] uppercase tracking-wider text-[#555555] mb-1.5"
                >
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  required
                  className="w-full bg-[#FAF9F5] border border-black/10 rounded-sm px-4 py-2.5 text-sm text-[#1E1E1E] placeholder:text-[#999999] focus:outline-none focus:border-[#5A4896] focus:ring-2 focus:ring-[#EAE4FA] transition-colors"
                  placeholder="you@example.com"
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block font-mono text-[11px] uppercase tracking-wider text-[#555555] mb-1.5"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  required
                  rows={4}
                  className="w-full bg-[#FAF9F5] border border-black/10 rounded-sm px-4 py-2.5 text-sm text-[#1E1E1E] placeholder:text-[#999999] focus:outline-none focus:border-[#5A4896] focus:ring-2 focus:ring-[#EAE4FA] transition-colors resize-none"
                  placeholder="Your message here..."
                />
              </div>

              <motion.button
                type="submit"
                disabled={status === 'submitting' || status === 'success'}
                whileHover={shouldReduceMotion ? undefined : { y: -1.5 }}
                whileTap={shouldReduceMotion ? undefined : { scale: 0.985 }}
                transition={{ duration: 0.18, ease: JITTER_EASE }}
                className="w-full bg-[#1E1E1E] hover:bg-[#333333] text-[#FFFFFF] font-semibold py-3 rounded-md transition-colors flex items-center justify-center gap-2 disabled:opacity-70 cursor-pointer text-sm"
              >
                {status === 'idle' && (
                  <>
                    <Send size={15} />
                    <span>Send Message</span>
                  </>
                )}
                {status === 'submitting' && <span>Sending...</span>}
                {status === 'success' && (
                  <>
                    <CheckCircle2 size={16} className="text-emerald-400" />
                    <span>Message Sent!</span>
                  </>
                )}
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
