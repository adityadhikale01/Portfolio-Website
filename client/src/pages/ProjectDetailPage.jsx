import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  ArrowLeft, 
  Github, 
  ExternalLink, 
  CheckCircle2, 
  AlertTriangle, 
  Cpu, 
  Layers,
  Terminal,
  FolderGit2
} from 'lucide-react';
import Button from '../components/common/Button';
import Badge from '../components/common/Badge';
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
        <div className="h-6 w-32 bg-[#161B18] rounded" />
        <div className="h-10 w-3/4 bg-[#161B18] rounded" />
        <div className="w-full h-80 bg-[#161B18] rounded-xl" />
        <div className="space-y-3">
          <div className="h-4 bg-[#161B18] rounded w-full" />
          <div className="h-4 bg-[#161B18] rounded w-5/6" />
        </div>
      </div>
    );
  }

  if (error || !project) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-24 text-center space-y-6">
        <div className="inline-flex p-4 rounded-full bg-[#111512] border border-[#252C26] text-amber-400">
          <FolderGit2 className="w-8 h-8" />
        </div>
        <h1 className="text-3xl font-bold text-[#F1F4EE]">Project Not Found</h1>
        <p className="text-sm text-[#9BA49B]">
          The project matching slug <span className="font-mono text-[#B7F36B]">"{slug}"</span> could not be located in the repository database.
        </p>
        <div className="pt-2">
          <Button to="/projects" variant="primary" size="md" icon={ArrowLeft}>
            Return to Projects Showcase
          </Button>
        </div>
      </div>
    );
  }

  return (
    <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      
      {/* Back Button */}
      <div>
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 text-xs font-mono text-[#9BA49B] hover:text-[#B7F36B] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>// Back to all projects</span>
        </Link>
      </div>

      {/* Project Header Info */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="default">{project.category}</Badge>
          {project.isFeatured && <Badge variant="lime" dot>Featured Project</Badge>}
        </div>

        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#F1F4EE] leading-tight">
          {project.title}
        </h1>

        <p className="text-base sm:text-lg text-[#9BA49B] leading-relaxed">
          {project.tagline}
        </p>

        {/* Links bar */}
        <div className="flex flex-wrap items-center gap-3 pt-2">
          {project.githubUrl && (
            <Button href={project.githubUrl} variant="outline" size="sm" icon={Github}>
              Source Repository
            </Button>
          )}
          {project.liveDemoUrl && (
            <Button href={project.liveDemoUrl} variant="primary" size="sm" icon={ExternalLink} iconPosition="right">
              Live Interactive Demo
            </Button>
          )}
        </div>
      </div>

      {/* Main Image Screenshot */}
      {project.imageUrl && (
        <div className="rounded-xl overflow-hidden border border-[#252C26] bg-[#111512] aspect-[16/9] shadow-2xl">
          <img
            src={project.imageUrl}
            alt={project.title}
            className="w-full h-full object-cover"
          />
        </div>
      )}

      {/* Tech Stack Pills */}
      <div className="bg-[#111512] border border-[#252C26] rounded-xl p-6">
        <h3 className="font-mono text-xs text-[#616D62] uppercase tracking-wider mb-3">
          Technologies & Tools Applied
        </h3>
        <div className="flex flex-wrap gap-2">
          {project.techStack.map((tech, idx) => (
            <span
              key={idx}
              className="px-3 py-1 rounded bg-[#161B18] border border-[#252C26] text-xs font-mono text-[#B7F36B]"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Deep Dive Sections */}
      <div className="space-y-10">
        
        {/* 1. Problem Solved */}
        <section className="bg-[#111512] border border-[#252C26] rounded-xl p-6 sm:p-8 space-y-3">
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs text-[#B7F36B] uppercase tracking-wider">
              // 01. MOTIVATION
            </span>
          </div>
          <h2 className="text-xl font-bold text-[#F1F4EE]">The Problem Solved</h2>
          <p className="text-sm text-[#9BA49B] leading-relaxed">
            {project.problemSolved}
          </p>
        </section>

        {/* 2. Full Overview & Description */}
        <section className="bg-[#111512] border border-[#252C26] rounded-xl p-6 sm:p-8 space-y-3">
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs text-[#B7F36B] uppercase tracking-wider">
              // 02. ARCHITECTURAL OVERVIEW
            </span>
          </div>
          <h2 className="text-xl font-bold text-[#F1F4EE]">System Description</h2>
          <p className="text-sm text-[#9BA49B] leading-relaxed">
            {project.description}
          </p>
        </section>

        {/* 3. Key Features */}
        {project.features && project.features.length > 0 && (
          <section className="bg-[#111512] border border-[#252C26] rounded-xl p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs text-[#B7F36B] uppercase tracking-wider">
                // 03. FUNCTIONALITY
              </span>
            </div>
            <h2 className="text-xl font-bold text-[#F1F4EE]">Core Features & Capabilities</h2>
            <ul className="space-y-2.5">
              {project.features.map((feature, idx) => (
                <li key={idx} className="flex items-start gap-3 text-sm text-[#9BA49B]">
                  <CheckCircle2 className="w-4 h-4 text-[#B7F36B] shrink-0 mt-0.5" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* 4. Architecture & Implementation */}
        {project.architecture && (
          <section className="bg-[#111512] border border-[#252C26] rounded-xl p-6 sm:p-8 space-y-3">
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs text-[#B7F36B] uppercase tracking-wider">
                // 04. IMPLEMENTATION
              </span>
            </div>
            <h2 className="text-xl font-bold text-[#F1F4EE]">Architecture & Data Flow</h2>
            <p className="text-sm text-[#9BA49B] leading-relaxed">
              {project.architecture}
            </p>
          </section>
        )}

        {/* 5. Challenges & Lessons Learned */}
        {project.challenges && (
          <section className="bg-[#111512] border border-[#252C26] rounded-xl p-6 sm:p-8 space-y-3">
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs text-[#B7F36B] uppercase tracking-wider">
                // 05. POST-MORTEM & REFLECTION
              </span>
            </div>
            <h2 className="text-xl font-bold text-[#F1F4EE]">Challenges & Key Lessons</h2>
            <p className="text-sm text-[#9BA49B] leading-relaxed">
              {project.challenges}
            </p>
          </section>
        )}

      </div>

      {/* Footer Navigation */}
      <div className="pt-8 border-t border-[#252C26] flex items-center justify-between">
        <Button to="/projects" variant="outline" size="sm" icon={ArrowLeft}>
          Back to All Projects
        </Button>
        <Button to="/contact" variant="primary" size="sm">
          Discuss This Project
        </Button>
      </div>

    </article>
  );
};

export default ProjectDetailPage;
