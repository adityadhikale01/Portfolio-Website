import React from 'react';
import { ArrowUp, Github, Linkedin, Shield } from 'lucide-react';
import { Link } from 'react-router-dom';
import { profileConfig } from '../../data/profileConfig';

export const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[#252C26] bg-[#0B0D0C] relative z-10 py-10 mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-[#9BA49B]">
          
          {/* Identity & Dynamic Year */}
          <div className="flex items-center gap-3">
            <span className="w-5 h-5 rounded border border-[#252C26] bg-[#111512] flex items-center justify-center text-[#B7F36B] font-bold text-[10px]">
              {profileConfig.monogram}
            </span>
            <span>
              © {currentYear} {profileConfig.name}. All rights reserved.
            </span>
          </div>

          {/* Socials & Back to Top */}
          <div className="flex items-center gap-5">
            <a
              href={profileConfig.socialLinks.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#B7F36B] transition-colors"
              aria-label="GitHub"
            >
              GitHub
            </a>
            <a
              href={profileConfig.socialLinks.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#B7F36B] transition-colors"
              aria-label="LinkedIn"
            >
              LinkedIn
            </a>
            <Link
              to="/admin"
              className="text-[#616D62] hover:text-[#B7F36B] transition-colors"
              title="Admin Portal"
            >
              Admin
            </Link>
            <button
              onClick={scrollToTop}
              className="flex items-center gap-1 hover:text-[#B7F36B] transition-colors focus:outline-none"
              aria-label="Back to top"
            >
              <span>Top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>

        </div>
      </div>
    </footer>
  );
};

export default Footer;
