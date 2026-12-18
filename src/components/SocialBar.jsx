import React from 'react';
import { motion } from 'framer-motion';
import { FiGithub, FiLinkedin, FiInstagram } from 'react-icons/fi';

const SocialBar = () => {
  const socials = [
    { icon: <FiGithub size={16} />, href: 'https://github.com/bishwashreechakraborty-gif', label: 'GitHub' },
    { icon: <FiLinkedin size={16} />, href: 'https://www.linkedin.com/in/bishwashree-chakraborty-205621327/', label: 'LinkedIn' },
    { icon: <FiInstagram size={16} />, href: 'https://www.instagram.com/_b_chakraborty/', label: 'Instagram' },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5, duration: 0.5 }}
      className="hidden 2xl:flex fixed left-6 bottom-0 flex-col items-center gap-4 z-40"
    >
      {socials.map((social) => (
        <a
          key={social.label}
          href={social.href}
          target="_blank"
          rel="noreferrer"
          className="text-[#6E6E6E] hover:text-[#1E1E1E] transition-all hover:-translate-y-0.5"
          aria-label={social.label}
        >
          {social.icon}
        </a>
      ))}
      <div className="w-px h-20 bg-black/15 mt-1" />
    </motion.div>
  );
};

export default SocialBar;
