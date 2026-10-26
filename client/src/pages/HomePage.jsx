import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import TerminalHero from '../components/hero/TerminalHero';
import ProjectCard from '../components/projects/ProjectCard';
import SkillCategoryCard from '../components/skills/SkillCategoryCard';
import Button from '../components/common/Button';
import { profileConfig } from '../data/profileConfig';
import { skillsData } from '../data/skillsData';
import { projectService } from '../services/projectService';

export const HomePage = () => {
  const [featuredProjects, setFeaturedProjects] = useState([]);
  const [loadingProjects, setLoadingProjects] = useState(true);

  useEffect(() => {
    let isMounted = true;
    const fetchFeatured = async () => {
      try {
        const data = await projectService.getFeaturedProjects();
        if (isMounted) {
          setFeaturedProjects(data);
        }
      } catch (err) {
        console.error('Failed to fetch featured projects:', err);
      } finally {
        if (isMounted) setLoadingProjects(false);
      }
    };

    fetchFeatured();
    return () => { isMounted = false; };
  }, []);

  return (
    <div className="space-y-28 md:space-y-36">
      
      {/* 1. Signature Cinematic Hero with Interactive 3D */}
      <TerminalHero />

      {/* 2. Editorial About Briefing (Point-Wise & Personal Touch) */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="border-t border-[#E2E6DE] pt-12 md:pt-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-3">
            <span className="font-mono text-xs text-[#3F8210] uppercase tracking-wider block font-medium">
              // 01. CORE FOCUS
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#121512] leading-snug">
              Engineering with clarity, structure, and intent.
            </h2>
            <p className="text-xs sm:text-sm text-[#5A655B] leading-relaxed">
              A quick point-wise summary of who I am, what I build, and how I approach full-stack software development.
            </p>

            <div className="pt-2">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 text-xs font-mono font-medium text-[#121512] hover:text-[#3F8210] transition-colors"
              >
                <span>Read Full Profile & Timeline</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* Point-wise Quick Cards */}
          <div className="lg:col-span-7 bg-white border border-[#E2E6DE] rounded-xl p-6 sm:p-7 shadow-sm space-y-4">
            <div className="font-mono text-xs text-[#7E8B7F] uppercase tracking-wider mb-2">
              Capabilities At A Glance
            </div>

            <div className="space-y-3">
              {profileConfig.aboutPoints.slice(0, 4).map((item, idx) => (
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

            <div className="pt-3 border-t border-[#E2E6DE] flex items-center justify-between text-xs font-mono text-[#7E8B7F]">
              <span>STATUS: {profileConfig.availability.statusText}</span>
              <span className="text-[#3F8210]">● AVAILABLE</span>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Featured Projects Showcase */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4 border-b border-[#E2E6DE] pb-5">
          <div>
            <span className="font-mono text-xs text-[#3F8210] uppercase tracking-wider block mb-1 font-medium">
              // 02. SELECTED WORK
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#121512]">
              Featured Engineering Projects
            </h2>
          </div>

          <Link
            to="/projects"
            className="text-xs font-mono text-[#5A655B] hover:text-[#3F8210] transition-colors inline-flex items-center gap-1.5"
          >
            <span>All Projects</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {loadingProjects ? (
          <div className="space-y-6 animate-pulse">
            <div className="h-96 bg-white rounded-xl border border-[#E2E6DE]" />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="h-64 bg-white rounded-xl border border-[#E2E6DE]" />
              <div className="h-64 bg-white rounded-xl border border-[#E2E6DE]" />
            </div>
          </div>
        ) : featuredProjects.length > 0 ? (
          <div className="space-y-8">
            {/* Lead Prominent Project Card */}
            <ProjectCard project={featuredProjects[0]} isLead={true} />

            {/* Supporting Project Cards */}
            {featuredProjects.length > 1 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {featuredProjects.slice(1, 3).map((proj) => (
                  <ProjectCard key={proj._id || proj.slug} project={proj} />
                ))}
              </div>
            )}
          </div>
        ) : (
          <div className="bg-white border border-[#E2E6DE] rounded-xl p-12 text-center text-xs font-mono text-[#5A655B]">
            No featured projects listed.
          </div>
        )}
      </section>

      {/* 4. Skills Section with Real Logos */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4 border-b border-[#E2E6DE] pb-5">
          <div>
            <span className="font-mono text-xs text-[#3F8210] uppercase tracking-wider block mb-1 font-medium">
              // 03. CAPABILITIES
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#121512]">
              Technical Skills & Tech Stack
            </h2>
          </div>

          <Link
            to="/skills"
            className="text-xs font-mono text-[#5A655B] hover:text-[#3F8210] transition-colors inline-flex items-center gap-1.5"
          >
            <span>Full Overview</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {skillsData.slice(0, 3).map((category, idx) => (
            <SkillCategoryCard key={idx} category={category} />
          ))}
        </div>
      </section>

      {/* 5. Quiet Closing CTA */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
        <div className="border border-[#E2E6DE] bg-white rounded-2xl p-8 sm:p-14 relative overflow-hidden shadow-sm">
          <div className="max-w-2xl space-y-4">
            <span className="font-mono text-xs text-[#3F8210] uppercase tracking-wider font-medium">
              // 04. GET IN TOUCH
            </span>

            <h2 className="text-3xl sm:text-4xl font-bold text-[#121512] leading-tight">
              Have a project or open role in mind? Let’s connect.
            </h2>

            <p className="text-sm sm:text-base text-[#5A655B] leading-relaxed">
              I am open to software engineering opportunities, collaborative research, and interesting technical challenges.
            </p>

            <div className="pt-4 flex flex-wrap items-center gap-4">
              <Button to="/contact" variant="primary" size="md" icon={ArrowRight} iconPosition="right">
                Transmit a Message
              </Button>
              <Button to="/projects" variant="outline" size="md">
                Browse All Codebases
              </Button>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default HomePage;
