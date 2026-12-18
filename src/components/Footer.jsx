import React from 'react';
import { ArrowUp } from 'lucide-react';
import { FiGithub, FiLinkedin, FiInstagram } from 'react-icons/fi';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#FFFFFF] text-[#1E1E1E] py-10 relative">
      <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="text-center sm:text-left">
          <p className="font-editorial text-2xl font-normal tracking-tight text-[#1E1E1E]">
            Bishwashree Chakraborty
          </p>
          <p className="text-[#6E6E6E] text-xs font-mono mt-1">
            &copy; {currentYear} Bishwashree Chakraborty. All rights reserved.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <a
            href="https://github.com/bishwashreechakraborty-gif"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="p-2 bg-[#FAF9F5] border border-black/[0.09] rounded-sm text-[#555555] hover:text-[#1E1E1E] hover:border-black/25 transition-colors"
          >
            <FiGithub size={16} />
          </a>
          <a
            href="https://www.linkedin.com/in/bishwashree-chakraborty-205621327/"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="p-2 bg-[#FAF9F5] border border-black/[0.09] rounded-sm text-[#555555] hover:text-[#1E1E1E] hover:border-black/25 transition-colors"
          >
            <FiLinkedin size={16} />
          </a>
          <a
            href="https://www.instagram.com/_b_chakraborty/"
            target="_blank"
            rel="noreferrer"
            aria-label="Instagram"
            className="p-2 bg-[#FAF9F5] border border-black/[0.09] rounded-sm text-[#555555] hover:text-[#1E1E1E] hover:border-black/25 transition-colors"
          >
            <FiInstagram size={16} />
          </a>

          <a
            href="#home"
            aria-label="Back to top"
            className="group ml-2 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-sm bg-[#FAF9F5] border border-black/[0.12] text-xs font-mono font-medium text-[#1E1E1E] hover:bg-[#EAE4FA] transition-colors"
          >
            <ArrowUp
              size={13}
              className="group-hover:-translate-y-0.5 transition-transform"
            />
            <span>Back to Top</span>
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
