import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  ArrowLeft, 
  Github, 
  ExternalLink, 
  CheckCircle2, 
  FolderGit2
} from 'lucide-react';
import Button from '../components/common/Button';
import { projectService } from '../services/projectService';

export const ProjectDetailPage = () => {
  const { slug } = useParams();
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isMounted = true;
    const loadProject = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await projectService.getProjectBySlug(slug);
        if (isMounted) {
          setProject(data);
        }
      } catch (err) {
        if (isMounted) {
          setError(err.message || 'Project not found.');
        }
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    loadProject();
    return () => { isMounted = false; };
  }, [slug]);

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 animate-pulse space-y-6">
        <div className="h-4 w-28 bg-[#161B18] rounded" />
        <div className="h-10 w-2/3 bg-[#161B18] rounded" />
        <div className="w-full aspect-[16/9] bg-[#161B18] rounded-xl" />
      </div>
    );
  }

  if (error || !project) {
    return (
      <div className="max-w-xl mx-auto px-4 py-24 text-center space-y-5">
        <FolderGit2 className="w-8 h-8 text-[#616D62] mx-auto" />
        <h1 className="text-2xl font-bold text-[#F1F4EE]">Project Not Found</h1>
        <p className="text-xs font-mono text-[#9BA49B]">
          No repository codebase matching slug "{slug}" was found in the database.
        </p>
        <div className="pt-2">
          <Button to="/projects" variant="primary" size="sm" icon={ArrowLeft}>
            Back to All Projects
          </Button>
        </div>
      </div>
    );
  }

  return (
    <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      
      {/* Back Link */}
      <div>
        <Link
          to="/projects"
          className="inline-flex items-center gap-1.5 text-xs font-mono text-[#9BA49B] hover:text-[#B7F36B] transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>All projects</span>
        </Link>
      </div>

      {/* Header Info */}
      <div className="space-y-4">
        <div className="flex items-center gap-3">
          <span className="font-mono text-xs text-[#B7F36B] tracking-wider uppercase">
            // {project.category}
          </span>
          {project.isFeatured && (
            <span className="text-[10px] font-mono text-[#F1F4EE] bg-[#111512] px-2 py-0.5 rounded border border-[#252C26]">
              Featured Case Study
            </span>
          )}
        </div>

        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#F1F4EE] leading-tight">
          {project.title}
        </h1>

        <p className="text-base sm:text-lg text-[#9BA49B] leading-relaxed">
          {project.tagline}
        </p>

        {/* Action Links */}
        <div className="flex flex-wrap items-center gap-3 pt-2">
          {project.githubUrl && (
            <Button href={project.githubUrl} variant="outline" size="sm" icon={Github}>
              Source Code
            </Button>
          )}
          {project.liveDemoUrl && (
            <Button href={project.liveDemoUrl} variant="primary" size="sm" icon={ExternalLink} iconPosition="right">
              Live Demo
            </Button>
          )}
        </div>
      </div>

      {/* Image Banner */}
      {project.imageUrl && (
        <div className="rounded-xl overflow-hidden border border-[#252C26] bg-[#111512] aspect-[16/9] shadow-2xl">
          <img
            src={project.imageUrl}
            alt={project.title}
            className="w-full h-full object-cover"
          />
        </div>
      )}

      {/* Tech Stack Chips */}
      <div className="border-t border-b border-[#252C26] py-5">
        <span className="font-mono text-xs text-[#616D62] uppercase tracking-wider block mb-2.5">
          TECHNOLOGY STACK
        </span>
        <div className="flex flex-wrap gap-2">
          {project.techStack.map((tech, idx) => (
            <span
              key={idx}
              className="px-3 py-1 rounded bg-[#111512] border border-[#252C26] text-xs font-mono text-[#F1F4EE]"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Structured Case Study Sections */}
      <div className="space-y-12">
        
        {/* Problem Solved */}
        <section className="space-y-2">
          <h2 className="text-lg font-bold text-[#F1F4EE] flex items-center gap-2">
            <span className="text-[#B7F36B] font-mono text-sm">01.</span> The Problem
          </h2>
          <p className="text-sm text-[#9BA49B] leading-relaxed">
            {project.problemSolved}
          </p>
        </section>

        {/* System Overview */}
        <section className="space-y-2">
          <h2 className="text-lg font-bold text-[#F1F4EE] flex items-center gap-2">
            <span className="text-[#B7F36B] font-mono text-sm">02.</span> System Description
          </h2>
          <p className="text-sm text-[#9BA49B] leading-relaxed">
            {project.description}
          </p>
        </section>

        {/* Core Features */}
        {project.features && project.features.length > 0 && (
          <section className="space-y-3">
            <h2 className="text-lg font-bold text-[#F1F4EE] flex items-center gap-2">
              <span className="text-[#B7F36B] font-mono text-sm">03.</span> Key Capabilities
            </h2>
            <ul className="space-y-2">
              {project.features.map((feature, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-sm text-[#9BA49B]">
                  <CheckCircle2 className="w-4 h-4 text-[#B7F36B] shrink-0 mt-0.5" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Architecture & Implementation */}
        {project.architecture && (
          <section className="space-y-2">
            <h2 className="text-lg font-bold text-[#F1F4EE] flex items-center gap-2">
              <span className="text-[#B7F36B] font-mono text-sm">04.</span> Architecture & Implementation
            </h2>
            <p className="text-sm text-[#9BA49B] leading-relaxed">
              {project.architecture}
            </p>
          </section>
        )}

        {/* Challenges & Lessons */}
        {project.challenges && (
          <section className="space-y-2">
            <h2 className="text-lg font-bold text-[#F1F4EE] flex items-center gap-2">
              <span className="text-[#B7F36B] font-mono text-sm">05.</span> Engineering Challenges & Learnings
            </h2>
            <p className="text-sm text-[#9BA49B] leading-relaxed">
              {project.challenges}
            </p>
          </section>
        )}

      </div>

      {/* Footer Navigation */}
      <div className="pt-8 border-t border-[#252C26] flex items-center justify-between">
        <Button to="/projects" variant="outline" size="sm" icon={ArrowLeft}>
          Back to Projects
        </Button>
        <Button to="/contact" variant="primary" size="sm">
          Discuss This Project
        </Button>
      </div>

    </article>
  );
};

export default ProjectDetailPage;
