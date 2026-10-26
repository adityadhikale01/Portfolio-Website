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
            
            {/* 1. Compact, Functional Terminal (Light Theme) */}
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="bg-white border border-[#E2E6DE] rounded-md p-3.5 max-w-lg font-mono text-xs select-none shadow-sm"
            >
              <div className="flex items-center gap-1.5 pb-2 mb-2 border-b border-[#E2E6DE] text-[#7E8B7F]">
                <span className="w-2 h-2 rounded-full bg-[#E2E6DE]" />
                <span className="w-2 h-2 rounded-full bg-[#E2E6DE]" />
                <span className="w-2 h-2 rounded-full bg-[#E2E6DE]" />
                <span className="ml-2 text-[10px] text-[#5A655B]">terminal · sh</span>
              </div>

              <div className="space-y-1.5">
                <div className="text-[#5A655B]">
                  <span className="text-[#3F8210] font-semibold">$ whoami</span>
                </div>
                
                {terminalStep >= 1 && (
                  <div className="text-[#121512] pl-3 border-l-2 border-[#E2E6DE]">
                    Developer · Problem Solver · ML Enthusiast
                  </div>
                )}

                {terminalStep >= 2 && (
                  <div className="text-[#5A655B] pt-0.5">
                    <span className="text-[#3F8210] font-semibold">$ status</span>
                  </div>
                )}

                {terminalStep >= 3 && (
                  <div className="text-[#5A655B] pl-3 border-l-2 border-[#E2E6DE] flex items-center gap-2">
                    <span className="text-[#121512]">Building useful things with code.</span>
                    <span className="inline-block w-1.5 h-3 bg-[#3F8210] animate-terminal-cursor" />
                  </div>
                )}
              </div>
            </motion.div>

            {/* 2. Headline with Lime Highlight */}
            <motion.h1 
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#121512] leading-[1.12]"
            >
              Building digital experiences with{' '}
              <span className="text-[#3F8210]">code and curiosity.</span>
            </motion.h1>

            {/* 3. Concise Supporting Text (1-2 sentences) */}
            <motion.p 
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-base sm:text-lg text-[#5A655B] max-w-xl leading-relaxed"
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
                  className="p-2 text-[#5A655B] hover:text-[#3F8210] transition-colors focus:outline-none focus:ring-1 focus:ring-[#3F8210] rounded"
                  aria-label="GitHub Profile"
                >
                  <Github className="w-5 h-5" />
                </a>
                <a
                  href={profileConfig.socialLinks.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 text-[#5A655B] hover:text-[#3F8210] transition-colors focus:outline-none focus:ring-1 focus:ring-[#3F8210] rounded"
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
