import React from 'react';
import { Link } from 'react-router-dom';
import { Github, Linkedin, ArrowUp, Terminal, Shield } from 'lucide-react';
import { profileConfig } from '../../data/profileConfig';

export const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[#252C26] bg-[#0B0D0C] relative z-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          
          {/* Identity & Status */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded bg-[#111512] border border-[#252C26] flex items-center justify-center">
                <span className="font-mono text-[11px] font-bold text-[#B7F36B]">
                  {profileConfig.monogram}
                </span>
              </div>
              <span className="font-mono text-sm font-semibold text-[#F1F4EE]">
                {profileConfig.name}
              </span>
            </div>

            <p className="text-sm text-[#9BA49B] max-w-sm leading-relaxed">
              {profileConfig.shortBio}
            </p>

            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded bg-[#111512] border border-[#252C26] text-xs font-mono text-[#9BA49B]">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#B7F36B] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#B7F36B]" />
              </span>
              <span>{profileConfig.availability.statusText}</span>
            </div>
          </div>

          {/* Sitemap */}
          <div className="space-y-3">
            <div className="font-mono text-xs uppercase tracking-wider text-[#F1F4EE]">
              Navigation
            </div>
            <ul className="space-y-2 text-xs font-mono text-[#9BA49B]">
              <li>
                <Link to="/" className="hover:text-[#B7F36B] transition-colors">
                  // Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#B7F36B] transition-colors">
                  // About
                </Link>
              </li>
              <li>
                <Link to="/skills" className="hover:text-[#B7F36B] transition-colors">
                  // Skills
                </Link>
              </li>
              <li>
                <Link to="/projects" className="hover:text-[#B7F36B] transition-colors">
                  // Projects
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#B7F36B] transition-colors">
                  // Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Socials & Connectivity */}
          <div className="space-y-3">
            <div className="font-mono text-xs uppercase tracking-wider text-[#F1F4EE]">
              Connect
            </div>
            <div className="flex flex-col space-y-2 text-xs font-mono text-[#9BA49B]">
              <a
                href={profileConfig.socialLinks.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 hover:text-[#B7F36B] transition-colors"
              >
                <Github className="w-3.5 h-3.5" />
                <span>GitHub</span>
              </a>
              <a
                href={profileConfig.socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 hover:text-[#B7F36B] transition-colors"
              >
                <Linkedin className="w-3.5 h-3.5" />
                <span>LinkedIn</span>
              </a>
              <Link
                to="/admin"
                className="inline-flex items-center gap-2 text-[#616D62] hover:text-[#B7F36B] transition-colors pt-2"
              >
                <Shield className="w-3.5 h-3.5" />
                <span>Admin Console</span>
              </Link>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-[#252C26] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-[#616D62]">
          <div className="flex items-center gap-2">
            <span>© {currentYear} {profileConfig.name}. Cyber-minimalist architecture.</span>
          </div>

          <div className="flex items-center gap-4">
            <span className="text-[11px] text-[#616D62] bg-[#111512] px-2 py-0.5 rounded border border-[#252C26]">
              SYS: READY // LATENCY: LOW
            </span>
            <button
              onClick={scrollToTop}
              className="flex items-center gap-1 text-[#9BA49B] hover:text-[#B7F36B] transition-colors focus:outline-none"
              aria-label="Scroll back to top"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
