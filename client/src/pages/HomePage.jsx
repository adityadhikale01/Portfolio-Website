import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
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

      {/* 2. Editorial About Briefing */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="border-t border-[#252C26] pt-12 md:pt-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-baseline">
          <div className="lg:col-span-4">
            <span className="font-mono text-xs text-[#B7F36B] uppercase tracking-wider block">
              // 01. INTRODUCTION
            </span>
            <h2 className="text-2xl font-bold text-[#F1F4EE] mt-2">
              Engineering with clarity and systems discipline.
            </h2>
          </div>

          <div className="lg:col-span-8 space-y-5 text-sm sm:text-base text-[#9BA49B] leading-relaxed">
            <p>
              I build web applications and distributed software architectures that balance engineering rigor with minimal, human-centered interfaces. My focus spans performant React SPAs, robust Node.js/Express backends, and applied machine learning models.
            </p>
            <p>
              Rather than assembling generic templates, I take pride in understanding what happens across the full stack — from network requests and database indexes to browser paint cycles and smooth 3D interactions.
            </p>

            <div className="pt-2">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 text-xs font-mono font-medium text-[#F1F4EE] hover:text-[#B7F36B] transition-colors"
              >
                <span>Read Background & Education</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Featured Projects Showcase (Editorial Asymmetric Layout) */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4 border-b border-[#252C26] pb-5">
          <div>
            <span className="font-mono text-xs text-[#B7F36B] uppercase tracking-wider block mb-1">
              // 02. SELECTED WORK
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#F1F4EE]">
              Featured Engineering Projects
            </h2>
          </div>

          <Link
            to="/projects"
            className="text-xs font-mono text-[#9BA49B] hover:text-[#B7F36B] transition-colors inline-flex items-center gap-1.5"
          >
            <span>All Projects</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {loadingProjects ? (
          <div className="space-y-6 animate-pulse">
            <div className="h-96 bg-[#111512] rounded-xl border border-[#252C26]" />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="h-64 bg-[#111512] rounded-xl border border-[#252C26]" />
              <div className="h-64 bg-[#111512] rounded-xl border border-[#252C26]" />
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
          <div className="bg-[#111512] border border-[#252C26] rounded-xl p-12 text-center text-xs font-mono text-[#9BA49B]">
            No featured projects listed.
          </div>
        )}
      </section>

      {/* 4. Skills Section */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4 border-b border-[#252C26] pb-5">
          <div>
            <span className="font-mono text-xs text-[#B7F36B] uppercase tracking-wider block mb-1">
              // 03. CAPABILITIES
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#F1F4EE]">
              Technical Skills & Tooling
            </h2>
          </div>

          <Link
            to="/skills"
            className="text-xs font-mono text-[#9BA49B] hover:text-[#B7F36B] transition-colors inline-flex items-center gap-1.5"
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

      {/* 5. Quiet, Confident Closing CTA */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
        <div className="border border-[#252C26] bg-[#111512] rounded-2xl p-8 sm:p-14 relative overflow-hidden">
          <div className="max-w-2xl space-y-4">
            <span className="font-mono text-xs text-[#B7F36B] uppercase tracking-wider">
              // 04. GET IN TOUCH
            </span>

            <h2 className="text-3xl sm:text-4xl font-bold text-[#F1F4EE] leading-tight">
              Have a project or open role in mind? Let’s connect.
            </h2>

            <p className="text-sm sm:text-base text-[#9BA49B] leading-relaxed">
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
