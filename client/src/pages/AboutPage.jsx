import React from 'react';
import { Github, Linkedin, ArrowRight, ArrowUpRight, CheckCircle2, Sparkles, Layers, Cpu, ShieldCheck } from 'lucide-react';
import PageHeader from '../components/common/PageHeader';
import Button from '../components/common/Button';
import { profileConfig } from '../data/profileConfig';

export const AboutPage = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
      
      {/* Header */}
      <PageHeader
        tag="ABOUT"
        title="Background & Technical Expertise"
        subtitle="A point-wise breakdown of my engineering capabilities, problem-solving mindset, and hands-on experience."
      />

      {/* 1. Point-Wise Core Profile & Personal Touch */}
      <section className="space-y-6">
        <div className="flex items-center gap-2">
          <span className="font-mono text-xs text-[#3F8210] uppercase tracking-wider font-medium">
            // 01. PROFILE AT A GLANCE
          </span>
        </div>

        <h2 className="text-xl sm:text-2xl font-bold text-[#121512]">
          Hi, I’m {profileConfig.name} — a developer dedicated to building reliable software from first principles.
        </h2>

        {/* Point-wise Core Breakdown */}
        <div className="bg-white border border-[#E2E6DE] rounded-xl p-6 sm:p-7 shadow-sm space-y-4">
          <div className="font-mono text-xs text-[#7E8B7F] uppercase tracking-wider mb-2">
            Key Competencies & Profile Points
          </div>

          <div className="space-y-3.5">
            {profileConfig.aboutPoints.map((item, idx) => (
              <div key={idx} className="flex items-start gap-3">
                <span className="font-mono text-xs text-[#3F8210] font-bold mt-0.5 shrink-0">
                  0{idx + 1}.
                </span>
                <div className="text-xs sm:text-sm leading-relaxed">
                  <span className="font-semibold text-[#121512] font-mono mr-1.5">
                    {item.label}:
                  </span>
                  <span className="text-[#5A655B]">{item.point}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="pt-4 border-t border-[#E2E6DE] flex flex-wrap gap-4 text-xs font-mono">
            <a
              href={profileConfig.socialLinks.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#121512] hover:text-[#3F8210] transition-colors inline-flex items-center gap-1.5"
            >
              <Github className="w-4 h-4" />
              <span>GitHub Profile</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>

            <a
              href={profileConfig.socialLinks.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#121512] hover:text-[#3F8210] transition-colors inline-flex items-center gap-1.5"
            >
              <Linkedin className="w-4 h-4" />
              <span>LinkedIn Profile</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </section>

      {/* 2. Structured Expertise Pillars (Personal Touch) */}
      <section className="space-y-6 border-t border-[#E2E6DE] pt-12">
        <div>
          <span className="font-mono text-xs text-[#3F8210] uppercase tracking-wider block mb-1 font-medium">
            // 02. TECHNICAL EXPERTISE PILLARS
          </span>
          <h2 className="text-xl sm:text-2xl font-bold text-[#121512]">
            What I Bring to Engineering Teams
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {profileConfig.expertisePillars.map((pillar, idx) => (
            <div 
              key={idx}
              className="bg-white border border-[#E2E6DE] hover:border-[#CBD2C5] rounded-xl p-5 shadow-sm space-y-3.5 card-hover-lift"
            >
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#3F8210]" />
                <h3 className="text-base font-bold text-[#121512]">
                  {pillar.title}
                </h3>
              </div>

              {/* Stack chips */}
              <div className="flex flex-wrap gap-1.5">
                {pillar.skills.map((s, sIdx) => (
                  <span
                    key={sIdx}
                    className="px-2 py-0.5 rounded bg-[#F2F4F0] border border-[#E2E6DE] text-[11px] font-mono text-[#5A655B]"
                  >
                    {s}
                  </span>
                ))}
              </div>

              {/* Point-wise highlights */}
              <ul className="space-y-2 pt-2 border-t border-[#E2E6DE] text-xs text-[#5A655B]">
                {pillar.highlights.map((h, hIdx) => (
                  <li key={hIdx} className="flex items-start gap-2">
                    <span className="text-[#3F8210] font-mono mt-0.5">›</span>
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Personal Engineering Philosophy (Point-Wise) */}
      <section className="space-y-4 border-t border-[#E2E6DE] pt-12">
        <span className="font-mono text-xs text-[#3F8210] uppercase tracking-wider block font-medium">
          // 03. ENGINEERING PHILOSOPHY
        </span>

        <h2 className="text-xl sm:text-2xl font-bold text-[#121512]">
          Core Principles I Code By
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
          {profileConfig.personalPhilosophy.map((item, idx) => (
            <div 
              key={idx}
              className="p-4 rounded-lg bg-white border border-[#E2E6DE] text-xs text-[#5A655B] flex items-start gap-2.5 shadow-sm"
            >
              <span className="font-mono text-[#3F8210] font-bold text-sm shrink-0">#</span>
              <p className="leading-relaxed">{item}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Education Timeline (Point-Wise) */}
      <section className="space-y-6 border-t border-[#E2E6DE] pt-12">
        <span className="font-mono text-xs text-[#3F8210] uppercase tracking-wider block font-medium">
          // 04. EDUCATION
        </span>

        <div className="space-y-6">
          {profileConfig.education.map((edu, idx) => (
            <div key={idx} className="bg-white border border-[#E2E6DE] rounded-xl p-6 shadow-sm space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                <div>
                  <h3 className="text-base sm:text-lg font-bold text-[#121512]">
                    {edu.degree}
                  </h3>
                  <div className="font-mono text-xs text-[#5A655B] mt-0.5">
                    {edu.institution}
                  </div>
                </div>
                <span className="font-mono text-xs text-[#3F8210] font-semibold">
                  {edu.period}
                </span>
              </div>

              <ul className="space-y-1.5 pt-2 border-t border-[#E2E6DE] text-xs text-[#5A655B]">
                {edu.points.map((pt, pIdx) => (
                  <li key={pIdx} className="flex items-start gap-2">
                    <span className="text-[#3F8210] font-mono mt-0.5">›</span>
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Experience History (Point-Wise) */}
      <section className="space-y-6 border-t border-[#E2E6DE] pt-12">
        <div>
          <span className="font-mono text-xs text-[#3F8210] uppercase tracking-wider block mb-1 font-medium">
            // 05. EXPERIENCE & MILESTONES
          </span>
          <p className="text-xs font-mono text-[#7E8B7F]">
            Strictly classified into formal internships, university research, and open-source contributions.
          </p>
        </div>

        <div className="space-y-6">
          {profileConfig.experience.map((exp, idx) => (
            <div key={idx} className="bg-white border border-[#E2E6DE] rounded-xl p-6 shadow-sm space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                <div className="flex items-center gap-2.5">
                  <h3 className="text-base sm:text-lg font-bold text-[#121512]">
                    {exp.role}
                  </h3>
                  <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-[#F2F4F0] border border-[#E2E6DE] text-[#5A655B]">
                    {exp.type}
                  </span>
                </div>

                <span className="font-mono text-xs text-[#7E8B7F]">
                  {exp.period}
                </span>
              </div>

              <div className="font-mono text-xs text-[#5A655B]">
                {exp.organization} · {exp.location}
              </div>

              <ul className="space-y-1.5 pt-2 border-t border-[#E2E6DE] text-xs text-[#5A655B]">
                {exp.points.map((pt, pIdx) => (
                  <li key={pIdx} className="flex items-start gap-2">
                    <span className="text-[#3F8210] font-mono mt-0.5">›</span>
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Navigation CTA Row */}
      <div className="pt-8 border-t border-[#E2E6DE] flex items-center justify-between">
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
