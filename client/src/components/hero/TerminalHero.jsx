import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Terminal, Github, Linkedin, Sparkles, Code2, Cpu } from 'lucide-react';
import { Link } from 'react-router-dom';
import { profileConfig } from '../../data/profileConfig';
import Button from '../common/Button';

export const TerminalHero = () => {
  const [bootStep, setBootStep] = useState(0);
  const [isSkipped, setIsSkipped] = useState(false);

  // Quick, elegant boot sequence timings (total < 1.2s, non-blocking)
  useEffect(() => {
    // If reduced motion is preferred, jump straight to end
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setBootStep(4);
      return;
    }

    const t1 = setTimeout(() => setBootStep(1), 200);
    const t2 = setTimeout(() => setBootStep(2), 500);
    const t3 = setTimeout(() => setBootStep(3), 850);
    const t4 = setTimeout(() => setBootStep(4), 1150);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
    };
  }, []);

  const handleSkip = () => {
    setIsSkipped(true);
    setBootStep(4);
  };

  const showFinalContent = bootStep >= 4 || isSkipped;

  return (
    <section className="relative min-h-[90vh] flex flex-col justify-center pt-24 pb-16 overflow-hidden">
      
      {/* Decorative Grid Lines */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Main Hero Column */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Availability Indicator */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#111512] border border-[#252C26] shadow-sm">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#B7F36B] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#B7F36B]" />
              </span>
              <span className="font-mono text-xs text-[#9BA49B]">
                {profileConfig.availability.statusText}
              </span>
              <span className="text-[#252C26]">•</span>
              <span className="font-mono text-[11px] text-[#616D62]">
                {profileConfig.availability.location}
              </span>
            </div>

            {/* Terminal Boot Box */}
            <div className="bg-[#111512] border border-[#252C26] rounded-lg p-4 font-mono text-xs relative overflow-hidden group shadow-md">
              <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#252C26]/70 text-[#616D62]">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#252C26]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#252C26]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#252C26]" />
                  <span className="ml-2 text-[11px] text-[#9BA49B] flex items-center gap-1">
                    <Terminal className="w-3 h-3 text-[#B7F36B]" />
                    bash - session // 01
                  </span>
                </div>
                {!showFinalContent && (
                  <button 
                    onClick={handleSkip}
                    type="button" 
                    className="text-[10px] text-[#616D62] hover:text-[#B7F36B] transition-colors"
                  >
                    [skip intro]
                  </button>
                )}
              </div>

              <div className="space-y-1.5 text-xs">
                {/* Step 1: $ whoami */}
                <div className="flex items-center gap-2 text-[#9BA49B]">
                  <span className="text-[#B7F36B]">{profileConfig.terminal.command1}</span>
                </div>

                {/* Step 2: Output */}
                {(bootStep >= 1 || isSkipped) && (
                  <div className="text-[#F1F4EE] pl-3 border-l border-[#252C26]">
                    {profileConfig.terminal.output1}
                  </div>
                )}

                {/* Step 3: Loading */}
                {(bootStep >= 2 || isSkipped) && (
                  <div className="flex items-center gap-2 text-[#9BA49B] pt-1">
                    <span className="text-[#B7F36B]">{profileConfig.terminal.command2}</span>
                  </div>
                )}

                {/* Step 4: Status Ready */}
                {(bootStep >= 3 || isSkipped) && (
                  <div className="flex items-center gap-2 text-[#B7F36B] font-semibold pt-1">
                    <span>{profileConfig.terminal.statusReady}</span>
                    <span className="inline-block w-2 h-3.5 bg-[#B7F36B] animate-terminal-cursor" />
                  </div>
                )}
              </div>
            </div>

            {/* Main Headline */}
            <div className="space-y-4">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#F1F4EE] leading-[1.12]">
                Building digital experiences with{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#B7F36B] via-[#C9FF85] to-[#F1F4EE]">
                  code and curiosity.
                </span>
              </h1>

              <p className="text-base sm:text-lg text-[#9BA49B] max-w-xl leading-relaxed">
                {profileConfig.extendedBio}
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Button to="/projects" variant="primary" size="lg" icon={ArrowRight} iconPosition="right">
                View Projects
              </Button>
              <Button to="/contact" variant="outline" size="lg">
                Contact Me
              </Button>

              <div className="flex items-center gap-2 pl-2">
                <a
                  href={profileConfig.socialLinks.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 text-[#9BA49B] hover:text-[#B7F36B] bg-[#111512] border border-[#252C26] rounded-md transition-all hover:border-[#B7F36B]/50"
                  aria-label="GitHub Profile"
                >
                  <Github className="w-5 h-5" />
                </a>
                <a
                  href={profileConfig.socialLinks.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 text-[#9BA49B] hover:text-[#B7F36B] bg-[#111512] border border-[#252C26] rounded-md transition-all hover:border-[#B7F36B]/50"
                  aria-label="LinkedIn Profile"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
              </div>
            </div>

          </div>

          {/* Right Column: Cyber Geometric Visual */}
          <div className="lg:col-span-5 flex justify-center items-center py-6">
            <div className="relative w-full max-w-md aspect-square flex items-center justify-center">
              
              {/* Outer Subtle Rotating Ring */}
              <div className="absolute inset-4 rounded-full border border-dashed border-[#252C26] animate-[spin_60s_linear_infinite]" />
              
              {/* Middle Concentric Ring with Lime Nodes */}
              <div className="absolute inset-12 rounded-full border border-[#252C26] animate-[spin_40s_linear_infinite_reverse]">
                <div className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-[#B7F36B] shadow-[0_0_12px_#B7F36B]" />
                <div className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-[#39443A]" />
              </div>

              {/* Inner Cyber Monolith Card */}
              <div className="relative w-56 h-72 bg-[#111512]/90 border border-[#252C26] rounded-xl p-5 shadow-2xl backdrop-blur-md flex flex-col justify-between transform rotate-[-3deg] hover:rotate-0 transition-transform duration-500 border-glow">
                
                {/* Header */}
                <div className="flex items-center justify-between pb-3 border-b border-[#252C26]">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-[#B7F36B]" />
                    <span className="font-mono text-[10px] text-[#9BA49B] tracking-wider uppercase">ARCH: SYSTEM</span>
                  </div>
                  <Cpu className="w-4 h-4 text-[#B7F36B]" />
                </div>

                {/* Central Spec Diagram */}
                <div className="space-y-3 font-mono text-[11px] text-[#9BA49B]">
                  <div className="flex justify-between items-center py-1 border-b border-[#252C26]/40">
                    <span className="text-[#616D62]">STACK</span>
                    <span className="text-[#F1F4EE]">MERN + PyTorch</span>
                  </div>
                  <div className="flex justify-between items-center py-1 border-b border-[#252C26]/40">
                    <span className="text-[#616D62]">PARADIGM</span>
                    <span className="text-[#F1F4EE]">RESTful / Async</span>
                  </div>
                  <div className="flex justify-between items-center py-1 border-b border-[#252C26]/40">
                    <span className="text-[#616D62]">UI_FRAMEWORK</span>
                    <span className="text-[#F1F4EE]">React / Tailwind</span>
                  </div>
                  <div className="flex justify-between items-center py-1">
                    <span className="text-[#616D62]">EFFICIENCY</span>
                    <span className="text-[#B7F36B]">Optimized</span>
                  </div>
                </div>

                {/* Card Footer Tag */}
                <div className="pt-3 border-t border-[#252C26] flex items-center justify-between">
                  <span className="font-mono text-[10px] text-[#616D62]">PORTFOLIO // v1</span>
                  <Code2 className="w-3.5 h-3.5 text-[#616D62]" />
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>

    </section>
  );
};

export default TerminalHero;
