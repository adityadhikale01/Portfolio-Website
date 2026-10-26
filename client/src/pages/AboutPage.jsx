import React from 'react';
import { 
  GraduationCap, 
  Briefcase, 
  FolderGit2, 
  Target, 
  Sparkles, 
  Github, 
  Linkedin, 
  Mail, 
  ArrowUpRight,
  Terminal,
  Cpu
} from 'lucide-react';
import PageHeader from '../components/common/PageHeader';
import Badge from '../components/common/Badge';
import Button from '../components/common/Button';
import { profileConfig } from '../data/profileConfig';

export const AboutPage = () => {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
      
      {/* Page Header */}
      <PageHeader
        tag="ABOUT ME"
        title="Background, Studies & Architecture Philosophy"
        subtitle="Bridging solid software engineering principles with modern full-stack workflows and machine learning pipelines."
      />

      {/* Profile Bio & Quick Specs */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        <div className="lg:col-span-8 bg-[#111512] border border-[#252C26] rounded-xl p-6 sm:p-8 space-y-5">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs text-[#B7F36B] uppercase tracking-wider">
              // PROFILE ESSENCE
            </span>
          </div>

          <h2 className="text-2xl font-bold text-[#F1F4EE]">
            Hi, I’m {profileConfig.name} — a developer dedicated to clean abstractions and reliable systems.
          </h2>

          <div className="space-y-4 text-sm text-[#9BA49B] leading-relaxed">
            <p>
              I am an intermediate developer with hands-on experience in full-stack JavaScript (React, Node.js, Express, MongoDB), systems programming in C/C++, and machine learning workflows in Python and PyTorch.
            </p>
            <p>
              My journey centers on understanding how systems work under the hood — from how consensus protocols maintain replication safety during node crashes, to how modern browser runtimes schedule tasks, render DOM mutations, and optimize bundle sizes.
            </p>
            <p>
              I strive for clean code, documented architectures, and cyber-minimalist design that places readability and performance above trendiness.
            </p>
          </div>

          {/* Social Links Bar */}
          <div className="pt-4 border-t border-[#252C26] flex flex-wrap gap-4">
            <Button href={profileConfig.socialLinks.github} variant="outline" size="sm" icon={Github}>
              GitHub Profile
            </Button>
            <Button href={profileConfig.socialLinks.linkedin} variant="outline" size="sm" icon={Linkedin}>
              LinkedIn Profile
            </Button>
            <Button to="/contact" variant="primary" size="sm" icon={Mail}>
              Contact Directly
            </Button>
          </div>
        </div>

        {/* Quick Specs Sidebar */}
        <div className="lg:col-span-4 bg-[#111512] border border-[#252C26] rounded-xl p-6 font-mono text-xs space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-[#252C26] text-[#616D62]">
            <span className="uppercase tracking-wider text-[10px]">DEVELOPER CARD</span>
            <Terminal className="w-3.5 h-3.5 text-[#B7F36B]" />
          </div>

          <div className="space-y-3">
            <div>
              <span className="text-[#616D62] block text-[10px]">NAME</span>
              <span className="text-[#F1F4EE] font-medium">{profileConfig.name}</span>
            </div>
            <div>
              <span className="text-[#616D62] block text-[10px]">SPECIALIZATION</span>
              <span className="text-[#F1F4EE]">{profileConfig.roleTitle}</span>
            </div>
            <div>
              <span className="text-[#616D62] block text-[10px]">CURRENT AVAILABILITY</span>
              <span className="text-[#B7F36B] font-semibold">{profileConfig.availability.statusText}</span>
            </div>
            <div>
              <span className="text-[#616D62] block text-[10px]">BASE LOCATION</span>
              <span className="text-[#F1F4EE]">{profileConfig.availability.location}</span>
            </div>
          </div>
        </div>

      </section>

      {/* Education Timeline */}
      <section className="space-y-6">
        <div>
          <span className="font-mono text-xs text-[#B7F36B] uppercase tracking-wider block mb-1">
            // ACADEMIC FOUNDATION
          </span>
          <h2 className="text-2xl font-bold text-[#F1F4EE]">
            Education Timeline
          </h2>
        </div>

        <div className="space-y-4">
          {profileConfig.education.map((edu, idx) => (
            <div 
              key={idx} 
              className="bg-[#111512] border border-[#252C26] rounded-xl p-6 relative overflow-hidden"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded bg-[#161B18] border border-[#252C26] flex items-center justify-center text-[#B7F36B]">
                    <GraduationCap className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-[#F1F4EE]">{edu.degree}</h3>
                    <p className="text-xs font-mono text-[#B7F36B]">{edu.institution}</p>
                  </div>
                </div>
                <Badge variant="lime">{edu.period}</Badge>
              </div>

              <p className="text-sm text-[#9BA49B] mb-4 leading-relaxed">
                {edu.description}
              </p>

              <div className="pt-3 border-t border-[#252C26]/70">
                <div className="font-mono text-[11px] text-[#616D62] uppercase tracking-wider mb-2">
                  Key Coursework & Activities
                </div>
                <ul className="space-y-1.5 text-xs text-[#9BA49B]">
                  {edu.highlights.map((h, hIdx) => (
                    <li key={hIdx} className="flex items-start gap-2">
                      <span className="text-[#B7F36B] font-mono mt-0.5">›</span>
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
      <section className="space-y-6">
        <div>
          <span className="font-mono text-xs text-[#B7F36B] uppercase tracking-wider block mb-1">
            // EXPERIENCE & MILESTONES
          </span>
          <h2 className="text-2xl font-bold text-[#F1F4EE]">
            Experience & Project History
          </h2>
          <p className="text-xs font-mono text-[#616D62] mt-1">
            // Accurately distinguished between internships, academic research, and personal projects.
          </p>
        </div>

        <div className="space-y-4">
          {profileConfig.experience.map((exp, idx) => (
            <div 
              key={idx} 
              className="bg-[#111512] border border-[#252C26] rounded-xl p-6 relative hover:border-[#39443A] transition-all"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded bg-[#161B18] border border-[#252C26] flex items-center justify-center text-[#B7F36B]">
                    <Briefcase className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-[#F1F4EE]">{exp.role}</h3>
                    <p className="text-xs font-mono text-[#9BA49B]">
                      <span className="text-[#F1F4EE]">{exp.organization}</span> • {exp.location}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <Badge variant={exp.type.includes('Internship') ? 'lime' : 'default'}>
                    {exp.type}
                  </Badge>
                  <span className="font-mono text-xs text-[#616D62]">{exp.period}</span>
                </div>
              </div>

              <p className="text-sm text-[#9BA49B] mb-4 leading-relaxed">
                {exp.description}
              </p>

              {exp.achievements && (
                <div className="pt-3 border-t border-[#252C26]/70">
                  <ul className="space-y-1.5 text-xs text-[#9BA49B]">
                    {exp.achievements.map((item, aIdx) => (
                      <li key={aIdx} className="flex items-start gap-2">
                        <span className="text-[#B7F36B] font-mono mt-0.5">›</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Technical Interests */}
      <section className="space-y-6">
        <div>
          <span className="font-mono text-xs text-[#B7F36B] uppercase tracking-wider block mb-1">
            // INTELLECTUAL FOCUS
          </span>
          <h2 className="text-2xl font-bold text-[#F1F4EE]">
            Technical Interests
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {profileConfig.technicalInterests.map((interest, idx) => (
            <div 
              key={idx}
              className="bg-[#111512] border border-[#252C26] rounded-xl p-6 space-y-2 hover:border-[#39443A] transition-all"
            >
              <div className="flex items-center gap-2">
                <Cpu className="w-4 h-4 text-[#B7F36B]" />
                <h3 className="text-base font-bold text-[#F1F4EE]">
                  {interest.title}
                </h3>
              </div>
              <p className="text-xs text-[#9BA49B] leading-relaxed">
                {interest.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Career Goals */}
      <section className="bg-gradient-to-r from-[#111512] to-[#161B18] border border-[#252C26] rounded-xl p-6 sm:p-8 space-y-4">
        <div className="flex items-center gap-2">
          <Target className="w-5 h-5 text-[#B7F36B]" />
          <h2 className="text-xl font-bold text-[#F1F4EE]">
            Career Goals & Aspirations
          </h2>
        </div>

        <p className="text-sm text-[#9BA49B] leading-relaxed">
          {profileConfig.careerGoals.summary}
        </p>

        <div className="pt-2">
          <div className="font-mono text-[11px] text-[#616D62] uppercase tracking-wider mb-2">
            Key Objectives:
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {profileConfig.careerGoals.milestones.map((m, mIdx) => (
              <div 
                key={mIdx} 
                className="bg-[#0B0D0C] border border-[#252C26] rounded-lg p-3 text-xs text-[#F1F4EE] flex items-start gap-2"
              >
                <span className="font-mono text-[#B7F36B] font-bold">0{mIdx + 1}.</span>
                <span>{m}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
};

export default AboutPage;
