import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { JITTER_EASE, JITTER_SPRING } from '../motion/presets';

const NAV_LINKS = [
  { label: 'Home', id: 'home' },
  { label: 'About', id: 'about' },
  { label: 'Skills', id: 'skills' },
  { label: 'Projects', id: 'projects' },
  { label: 'Resume', id: 'resume' },
  { label: 'Contact', id: 'contact' },
];

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [activeId, setActiveId] = useState('home');
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_LINKS.map((item) => document.getElementById(item.id)).filter(Boolean);
    if (sections.length === 0 || typeof IntersectionObserver === 'undefined') return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0 && visible[0].target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.35, 0.6],
      }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#FFFFFF]/92 backdrop-blur-md border-b border-black/[0.08] py-3 shadow-[0_4px_20px_rgba(30,30,30,0.04)]'
          : 'bg-[#FAF9F5]/85 backdrop-blur-sm py-4 border-b border-black/[0.05]'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between gap-4">
        <a
          href="#home"
          className="flex items-center gap-2 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5A4896] rounded-sm"
          aria-label="Bishwashree Chakraborty Home"
        >
          <img
            src="/images/signature_transparent.png"
            alt="Bishwashree"
            className="h-8 w-auto object-contain invert opacity-90 group-hover:opacity-70 transition-opacity"
          />
        </a>

        {/* Desktop Nav */}
        <nav aria-label="Primary Navigation" className="hidden md:flex items-center">
          <ul className="flex items-center gap-6 lg:gap-8">
            {NAV_LINKS.map((link) => {
              const isActive = activeId === link.id;
              return (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    data-active={isActive}
                    onClick={() => setActiveId(link.id)}
                    className={`nav-underline relative text-xs font-medium tracking-wide transition-colors py-1.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5A4896] rounded-sm ${
                      isActive ? 'text-[#1E1E1E]' : 'text-[#6E6E6E] hover:text-[#1E1E1E]'
                    }`}
                  >
                    {link.label}
                    {isActive && !shouldReduceMotion && (
                      <motion.span
                        layoutId="navActiveUnderline"
                        transition={JITTER_SPRING}
                        aria-hidden="true"
                        className="absolute left-0 right-0 -bottom-[3px] h-[2px] bg-[#5A4896] rounded-full"
                      />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="hidden md:flex items-center shrink-0">
          <motion.a
            href="#contact"
            whileHover={shouldReduceMotion ? undefined : { y: -1.5 }}
            whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
            transition={{ duration: 0.18, ease: JITTER_EASE }}
            className="group inline-flex items-center gap-1.5 px-4 py-2 rounded-md text-xs font-semibold tracking-wide bg-[#1E1E1E] text-[#FFFFFF] hover:bg-[#333333] transition-colors whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5A4896]"
          >
            <span>Get in Touch</span>
            <ArrowUpRight
              size={14}
              className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
            />
          </motion.a>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          className="md:hidden p-2 rounded-md text-[#1E1E1E] bg-[#F4F2EC] hover:bg-[#EAE7DF] border border-black/[0.08] transition-colors cursor-pointer"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-expanded={isOpen}
          aria-label="Toggle navigation menu"
        >
          {isOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className="md:hidden bg-[#FFFFFF] border-t border-black/[0.08] overflow-hidden"
          >
            <nav aria-label="Mobile Navigation" className="max-w-6xl mx-auto px-6 py-4">
              <ul className="flex flex-col gap-1.5">
                {NAV_LINKS.map((link) => {
                  const isActive = activeId === link.id;
                  return (
                    <li key={link.id}>
                      <a
                        href={`#${link.id}`}
                        onClick={() => {
                          setActiveId(link.id);
                          setIsOpen(false);
                        }}
                        className={`flex items-center justify-between px-3.5 py-2.5 rounded-md text-sm font-medium transition-colors ${
                          isActive
                            ? 'bg-[#EAE4FA] text-[#1E1E1E] border border-[#5A4896]/25'
                            : 'text-[#555555] hover:bg-[#FAF9F5] hover:text-[#1E1E1E]'
                        }`}
                      >
                        <span>{link.label}</span>
                        <ArrowUpRight size={14} className="text-[#6E6E6E]" />
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
