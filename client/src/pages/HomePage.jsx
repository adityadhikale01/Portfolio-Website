import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, 
  Terminal, 
  Layers, 
  GraduationCap, 
  Briefcase, 
  ExternalLink,
  Code2,
  FolderGit2
} from 'lucide-react';
import TerminalHero from '../components/hero/TerminalHero';
import ProjectCard from '../components/projects/ProjectCard';
import SkillCategoryCard from '../components/skills/SkillCategoryCard';
import Button from '../components/common/Button';
import Badge from '../components/common/Badge';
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
    <div className="space-y-24 md:space-y-32">
      
      {/* 1. Terminal Boot Hero Section */}
      <TerminalHero />

      {/* 2. About Preview Section */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#111512] border border-[#252C26] rounded-2xl p-8 md:p-12 relative overflow-hidden">
          
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-2">
                <span className="font-mono text-xs text-[#B7F36B] tracking-wider uppercase">
                  // 01. ABOUT ME
                </span>
                <span className="w-8 h-[1px] bg-[#252C26]" />
              </div>

              <h2 className="text-2xl md:text-3xl font-bold text-[#F1F4EE]">
                Engineering with structure, precision, and architectural discipline.
              </h2>

              <p className="text-sm md:text-base text-[#9BA49B] leading-relaxed">
                {profileConfig.extendedBio}
              </p>

              <div className="pt-2">
                <Button to="/about" variant="outline" size="sm" icon={ArrowRight} iconPosition="right">
                  Read Full Profile & Timeline
                </Button>
              </div>
            </div>

            <div className="md:col-span-4 border-t md:border-t-0 md:border-l border-[#252C26] pt-6 md:pt-0 md:pl-8 space-y-4 font-mono text-xs">
              <div className="text-[#616D62] uppercase tracking-wider text-[10px]">
                KEY SPECS
              </div>
              <div className="space-y-2">
                <div className="flex justify-between items-center py-1 border-b border-[#252C26]/50">
                  <span className="text-[#9BA49B]">Focus</span>
                  <span className="text-[#F1F4EE]">Full-Stack / ML</span>
                </div>
                <div className="flex justify-between items-center py-1 border-b border-[#252C26]/50">
                  <span className="text-[#9BA49B]">Status</span>
                  <span className="text-[#B7F36B] font-semibold">{profileConfig.availability.statusText}</span>
                </div>
                <div className="flex justify-between items-center py-1 border-b border-[#252C26]/50">
                  <span className="text-[#9BA49B]">Education</span>
                  <span className="text-[#F1F4EE]">B.Tech CSE</span>
                </div>
                <div className="flex justify-between items-center py-1">
                  <span className="text-[#9BA49B]">Location</span>
                  <span className="text-[#F1F4EE]">{profileConfig.availability.location}</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 3. Skills Preview Section */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <div className="inline-flex items-center gap-2 mb-2">
              <span className="font-mono text-xs text-[#B7F36B] tracking-wider uppercase">
                // 02. TECHNICAL SKILLS
              </span>
              <span className="w-8 h-[1px] bg-[#252C26]" />
            </div>
            <h2 className="text-3xl font-bold text-[#F1F4EE]">
              Core Competencies & Stack
            </h2>
          </div>

          <Button to="/skills" variant="ghost" size="sm" icon={ArrowRight} iconPosition="right">
            Explore All Categories
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {skillsData.slice(0, 3).map((cat, idx) => (
            <SkillCategoryCard key={idx} category={cat} />
          ))}
        </div>
      </section>

      {/* 4. Featured Projects Section */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <div className="inline-flex items-center gap-2 mb-2">
              <span className="font-mono text-xs text-[#B7F36B] tracking-wider uppercase">
                // 03. SELECTED WORK
              </span>
              <span className="w-8 h-[1px] bg-[#252C26]" />
            </div>
            <h2 className="text-3xl font-bold text-[#F1F4EE]">
              Featured Engineering Projects
            </h2>
            <p className="text-sm text-[#9BA49B] mt-2">
              Real codebases addressing analytics, computer vision, and distributed storage.
            </p>
          </div>

          <Button to="/projects" variant="primary" size="sm" icon={ArrowRight} iconPosition="right">
            Browse All Projects
          </Button>
        </div>

        {loadingProjects ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[1, 2, 3].map((n) => (
              <div key={n} className="bg-[#111512] border border-[#252C26] rounded-xl p-6 h-80 animate-pulse">
                <div className="w-full h-40 bg-[#161B18] rounded-lg mb-4" />
                <div className="h-4 bg-[#161B18] rounded w-3/4 mb-2" />
                <div className="h-3 bg-[#161B18] rounded w-1/2" />
              </div>
            ))}
          </div>
        ) : featuredProjects.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredProjects.slice(0, 3).map((project) => (
              <ProjectCard key={project._id || project.slug} project={project} />
            ))}
          </div>
        ) : (
          <div className="bg-[#111512] border border-[#252C26] rounded-xl p-12 text-center">
            <p className="text-sm font-mono text-[#9BA49B]">No featured projects listed yet.</p>
          </div>
        )}
      </section>

      {/* 5. Education & Experience Preview */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-10">
          <div className="inline-flex items-center gap-2 mb-2">
            <span className="font-mono text-xs text-[#B7F36B] tracking-wider uppercase">
              // 04. BACKGROUND
            </span>
            <span className="w-8 h-[1px] bg-[#252C26]" />
          </div>
          <h2 className="text-3xl font-bold text-[#F1F4EE]">
            Education & Project Milestones
          </h2>
          <p className="text-xs font-mono text-[#616D62] mt-1">
            // Clearly classified into academic projects, open source, and formal employment.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* Education Card */}
          <div className="bg-[#111512] border border-[#252C26] rounded-xl p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="w-8 h-8 rounded bg-[#161B18] border border-[#252C26] flex items-center justify-center text-[#B7F36B]">
                  <GraduationCap className="w-4 h-4" />
                </div>
                <Badge variant="lime">Formal Education</Badge>
              </div>

              <h3 className="text-lg font-bold text-[#F1F4EE]">
                {profileConfig.education[0].degree}
              </h3>
              <p className="text-xs font-mono text-[#B7F36B] mt-1">
                {profileConfig.education[0].institution} • {profileConfig.education[0].period}
              </p>

              <p className="text-xs text-[#9BA49B] mt-3 leading-relaxed">
                {profileConfig.education[0].description}
              </p>
            </div>

            <div className="pt-4 mt-4 border-t border-[#252C26]">
              <Link to="/about" className="text-xs font-mono text-[#B7F36B] hover:underline flex items-center gap-1">
                <span>View Full Curriculum & Coursework</span>
                <ArrowRight className="w-3 h-3" />
              </Link>
            </div>
          </div>

          {/* Work & Project Milestones Card */}
          <div className="bg-[#111512] border border-[#252C26] rounded-xl p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="w-8 h-8 rounded bg-[#161B18] border border-[#252C26] flex items-center justify-center text-[#B7F36B]">
                  <Briefcase className="w-4 h-4" />
                </div>
                <Badge variant="default">{profileConfig.experience[0].type}</Badge>
              </div>

              <h3 className="text-lg font-bold text-[#F1F4EE]">
                {profileConfig.experience[0].role}
              </h3>
              <p className="text-xs font-mono text-[#B7F36B] mt-1">
                {profileConfig.experience[0].organization} • {profileConfig.experience[0].period}
              </p>

              <p className="text-xs text-[#9BA49B] mt-3 leading-relaxed">
                {profileConfig.experience[0].description}
              </p>
            </div>

            <div className="pt-4 mt-4 border-t border-[#252C26]">
              <Link to="/about" className="text-xs font-mono text-[#B7F36B] hover:underline flex items-center gap-1">
                <span>Review Academic & Research Milestones</span>
                <ArrowRight className="w-3 h-3" />
              </Link>
            </div>
          </div>

        </div>
      </section>

      {/* 6. Contact CTA Banner */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <div className="bg-gradient-to-r from-[#111512] via-[#161B18] to-[#111512] border border-[#252C26] rounded-2xl p-8 sm:p-12 text-center relative overflow-hidden border-glow">
          <div className="max-w-2xl mx-auto space-y-4">
            <Badge variant="lime" dot className="mb-2">
              Status: Available
            </Badge>

            <h2 className="text-3xl sm:text-4xl font-bold text-[#F1F4EE]">
              Let’s collaborate on your next project.
            </h2>

            <p className="text-sm sm:text-base text-[#9BA49B]">
              Whether you have an open engineering role, a research problem, or want to discuss architecture, feel free to send a message.
            </p>

            <div className="pt-4 flex flex-wrap justify-center gap-4">
              <Button to="/contact" variant="primary" size="lg" icon={ArrowRight} iconPosition="right">
                Initiate Conversation
              </Button>
              <Button to="/projects" variant="outline" size="lg">
                Inspect Codebases
              </Button>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default HomePage;
