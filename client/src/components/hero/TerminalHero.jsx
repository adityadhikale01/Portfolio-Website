import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Github, Linkedin } from 'lucide-react';
import { profileConfig } from '../../data/profileConfig';
import Button from '../common/Button';
import GeometricSculpture from './GeometricSculpture';

export const TerminalHero = () => {
  const [terminalStep, setTerminalStep] = useState(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setTerminalStep(3);
      return;
    }

    const t1 = setTimeout(() => setTerminalStep(1), 180);
    const t2 = setTimeout(() => setTerminalStep(2), 450);
    const t3 = setTimeout(() => setTerminalStep(3), 750);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, []);

  return (
    <section className="relative min-h-[85vh] flex flex-col justify-center pt-24 pb-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Text & Hero Content */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* 1. Compact, Functional Terminal */}
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="bg-[#111512] border border-[#252C26] rounded-md p-3.5 max-w-lg font-mono text-xs select-none"
            >
              <div className="flex items-center gap-1.5 pb-2 mb-2 border-b border-[#252C26]/60 text-[#616D62]">
                <span className="w-2 h-2 rounded-full bg-[#252C26]" />
                <span className="w-2 h-2 rounded-full bg-[#252C26]" />
                <span className="w-2 h-2 rounded-full bg-[#252C26]" />
                <span className="ml-2 text-[10px] text-[#9BA49B]">terminal · sh</span>
              </div>

              <div className="space-y-1.5">
                <div className="text-[#9BA49B]">
                  <span className="text-[#B7F36B]">$ whoami</span>
                </div>
                
                {terminalStep >= 1 && (
                  <div className="text-[#F1F4EE] pl-3 border-l border-[#252C26]">
                    Developer · Problem Solver · ML Enthusiast
                  </div>
                )}

                {terminalStep >= 2 && (
                  <div className="text-[#9BA49B] pt-0.5">
                    <span className="text-[#B7F36B]">$ status</span>
                  </div>
                )}

                {terminalStep >= 3 && (
                  <div className="text-[#9BA49B] pl-3 border-l border-[#252C26] flex items-center gap-2">
                    <span className="text-[#F1F4EE]">Building useful things with code.</span>
                    <span className="inline-block w-1.5 h-3 bg-[#B7F36B] animate-terminal-cursor" />
                  </div>
                )}
              </div>
            </motion.div>

            {/* 2. Headline with Lime Highlight */}
            <motion.h1 
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#F1F4EE] leading-[1.12]"
            >
              Building digital experiences with{' '}
              <span className="text-[#B7F36B]">code and curiosity.</span>
            </motion.h1>

            {/* 3. Concise Supporting Text (1-2 sentences) */}
            <motion.p 
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-base sm:text-lg text-[#9BA49B] max-w-xl leading-relaxed"
            >
              Intermediate developer focused on distributed architectures, full-stack systems, and machine learning pipelines. Crafting resilient web applications with clean, intentional design.
            </motion.p>

            {/* 4. Calls to Action */}
            <motion.div 
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-wrap items-center gap-4 pt-2"
            >
              <Button to="/projects" variant="primary" size="md" icon={ArrowRight} iconPosition="right">
                View Projects
              </Button>
              
              <Button to="/contact" variant="outline" size="md">
                Contact Me
              </Button>

              <div className="flex items-center gap-2.5 pl-2">
                <a
                  href={profileConfig.socialLinks.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 text-[#9BA49B] hover:text-[#B7F36B] transition-colors focus:outline-none focus:ring-1 focus:ring-[#B7F36B] rounded"
                  aria-label="GitHub Profile"
                >
                  <Github className="w-5 h-5" />
                </a>
                <a
                  href={profileConfig.socialLinks.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 text-[#9BA49B] hover:text-[#B7F36B] transition-colors focus:outline-none focus:ring-1 focus:ring-[#B7F36B] rounded"
                  aria-label="LinkedIn Profile"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
              </div>
            </motion.div>

          </div>

          {/* Right Column: Signature Interactive 3D Visual */}
          <div className="lg:col-span-5 flex justify-center items-center">
            <GeometricSculpture />
          </div>

        </div>
      </div>
    </section>
  );
};

export default TerminalHero;
