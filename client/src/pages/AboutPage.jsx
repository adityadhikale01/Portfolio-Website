import React from 'react';
import { Github, Linkedin, ArrowRight, ArrowUpRight } from 'lucide-react';
import PageHeader from '../components/common/PageHeader';
import Button from '../components/common/Button';
import { profileConfig } from '../data/profileConfig';

export const AboutPage = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-20">
      
      {/* Header */}
      <PageHeader
        tag="ABOUT"
        title="Background & Engineering Focus"
        subtitle="Bridging software architecture, full-stack systems engineering, and machine learning."
      />

      {/* Biography & Editorial Narrative */}
      <section className="space-y-6 text-sm sm:text-base text-[#9BA49B] leading-relaxed">
        <h2 className="text-xl sm:text-2xl font-bold text-[#F1F4EE] leading-snug">
          I'm {profileConfig.name}, an intermediate software developer passionate about building reliable software from first principles.
        </h2>

        <p>
          My foundation spans full-stack JavaScript (React, Node.js, Express, MongoDB), systems programming in C/C++, and machine learning in Python and PyTorch. I focus on modular design, clean abstractions, and writing code that is easy for teams to reason about.
        </p>

        <p>
          Outside of day-to-day coding, I study distributed consensus protocols, API performance optimization, and deep learning model inference architectures. I value simplicity, explicit design decisions, and interfaces that respect the user's attention.
        </p>

        <div className="pt-2 flex flex-wrap gap-4 text-xs font-mono">
          <a
            href={profileConfig.socialLinks.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#F1F4EE] hover:text-[#B7F36B] transition-colors inline-flex items-center gap-1.5"
          >
            <Github className="w-4 h-4" />
            <span>GitHub Profile</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>

          <a
            href={profileConfig.socialLinks.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#F1F4EE] hover:text-[#B7F36B] transition-colors inline-flex items-center gap-1.5"
          >
            <Linkedin className="w-4 h-4" />
            <span>LinkedIn Profile</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </section>

      {/* Education Timeline (Simple & Editorial, No Giant Nested Cards) */}
      <section className="space-y-6 border-t border-[#252C26] pt-12">
        <span className="font-mono text-xs text-[#B7F36B] uppercase tracking-wider block">
          // EDUCATION
        </span>

        <div className="space-y-8">
          {profileConfig.education.map((edu, idx) => (
            <div key={idx} className="space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                <h3 className="text-lg font-bold text-[#F1F4EE]">
                  {edu.degree}
                </h3>
                <span className="font-mono text-xs text-[#B7F36B]">
                  {edu.period}
                </span>
              </div>

              <div className="font-mono text-xs text-[#9BA49B]">
                {edu.institution}
              </div>

              <p className="text-xs sm:text-sm text-[#9BA49B] leading-relaxed">
                {edu.description}
              </p>

              <div className="pt-1">
                <ul className="space-y-1 text-xs text-[#616D62]">
                  {edu.highlights.map((h, hIdx) => (
                    <li key={hIdx} className="flex items-start gap-2">
                      <span className="text-[#B7F36B] font-mono">›</span>
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Experience & Project Timeline */}
      <section className="space-y-6 border-t border-[#252C26] pt-12">
        <div>
          <span className="font-mono text-xs text-[#B7F36B] uppercase tracking-wider block mb-1">
            // EXPERIENCE & MILESTONES
          </span>
          <p className="text-xs font-mono text-[#616D62]">
            Factual breakdown distinguishing internships, academic research, and personal work.
          </p>
        </div>

        <div className="space-y-10">
          {profileConfig.experience.map((exp, idx) => (
            <div key={idx} className="space-y-2.5">
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                <div className="flex items-center gap-2">
                  <h3 className="text-base sm:text-lg font-bold text-[#F1F4EE]">
                    {exp.role}
                  </h3>
                  <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-[#111512] border border-[#252C26] text-[#9BA49B]">
                    {exp.type}
                  </span>
                </div>

                <span className="font-mono text-xs text-[#616D62]">
                  {exp.period}
                </span>
              </div>

              <div className="font-mono text-xs text-[#9BA49B]">
                {exp.organization} · {exp.location}
              </div>

              <p className="text-xs sm:text-sm text-[#9BA49B] leading-relaxed">
                {exp.description}
              </p>

              {exp.achievements && (
                <ul className="space-y-1 pt-1 text-xs text-[#616D62]">
                  {exp.achievements.map((a, aIdx) => (
                    <li key={aIdx} className="flex items-start gap-2">
                      <span className="text-[#B7F36B] font-mono">›</span>
                      <span>{a}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Current Technical Interests */}
      <section className="space-y-6 border-t border-[#252C26] pt-12">
        <span className="font-mono text-xs text-[#B7F36B] uppercase tracking-wider block">
          // INTELLECTUAL INTERESTS
        </span>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {profileConfig.technicalInterests.map((interest, idx) => (
            <div key={idx} className="space-y-1.5">
              <h3 className="text-sm font-bold text-[#F1F4EE]">
                {interest.title}
              </h3>
              <p className="text-xs text-[#9BA49B] leading-relaxed">
                {interest.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Row */}
      <div className="pt-8 border-t border-[#252C26] flex items-center justify-between">
        <Button to="/projects" variant="primary" size="md" icon={ArrowRight} iconPosition="right">
          Explore Projects
        </Button>
        <Button to="/contact" variant="outline" size="md">
          Get in Touch
        </Button>
      </div>

    </div>
  );
};

export default AboutPage;
