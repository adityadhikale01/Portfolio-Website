import React from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink, Github, ArrowUpRight, Layers } from 'lucide-react';

export const ProjectCard = ({ project, isLead = false }) => {
  const {
    title,
    slug,
    tagline,
    techStack = [],
    category,
    imageUrl,
    githubUrl,
    liveDemoUrl
  } = project;

  if (isLead) {
    return (
      <article className="group bg-white border border-[#E2E6DE] hover:border-[#CBD2C5] rounded-xl overflow-hidden transition-all duration-300 card-hover-lift grid grid-cols-1 lg:grid-cols-12 gap-0 shadow-sm">
        
        {/* Large Media Preview */}
        <div className="lg:col-span-7 relative aspect-[16/10] overflow-hidden bg-[#F2F4F0] border-b lg:border-b-0 lg:border-r border-[#E2E6DE]">
          {imageUrl ? (
            <img
              src={imageUrl}
              alt={title}
              loading="lazy"
              className="w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-700 ease-out"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center text-[#7E8B7F]">
              <Layers className="w-8 h-8 mb-2 opacity-50" />
              <span className="font-mono text-xs">Technical Preview</span>
            </div>
          )}

          <div className="absolute top-4 left-4 flex items-center gap-2">
            <span className="text-[10px] font-mono tracking-wider uppercase px-2.5 py-1 rounded bg-white/90 border border-[#E2E6DE] text-[#3F8210] font-semibold backdrop-blur-sm shadow-xs">
              Featured Case Study
            </span>
          </div>
        </div>

        {/* Content Column */}
        <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between space-y-6">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs text-[#7E8B7F] tracking-wider uppercase font-medium">
                {category}
              </span>
            </div>

            <Link to={`/projects/${slug}`}>
              <h3 className="text-2xl font-bold text-[#121512] group-hover:text-[#3F8210] transition-colors leading-snug">
                {title}
              </h3>
            </Link>

            <p className="text-sm text-[#5A655B] leading-relaxed">
              {tagline}
            </p>
          </div>

          <div className="space-y-5">
            {/* Tech stack */}
            <div className="flex flex-wrap gap-1.5">
              {techStack.map((tech, idx) => (
                <span
                  key={idx}
                  className="text-xs font-mono px-2.5 py-0.5 rounded bg-[#F2F4F0] text-[#5A655B] border border-[#E2E6DE]"
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* Links */}
            <div className="pt-4 border-t border-[#E2E6DE] flex items-center justify-between">
              <Link
                to={`/projects/${slug}`}
                className="inline-flex items-center gap-1.5 text-xs font-mono font-medium text-[#121512] group-hover:text-[#3F8210] transition-colors"
              >
                <span>View Details</span>
                <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </Link>

              <div className="flex items-center gap-3">
                {githubUrl && (
                  <a
                    href={githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`GitHub repo for ${title}`}
                    className="text-[#5A655B] hover:text-[#3F8210] transition-colors"
                  >
                    <Github className="w-4 h-4" />
                  </a>
                )}
                {liveDemoUrl && (
                  <a
                    href={liveDemoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Live demo for ${title}`}
                    className="text-[#5A655B] hover:text-[#3F8210] transition-colors"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </a>
                )}
              </div>
            </div>
          </div>

        </div>

      </article>
    );
  }

  return (
    <article className="group bg-white border border-[#E2E6DE] hover:border-[#CBD2C5] rounded-xl overflow-hidden flex flex-col transition-all duration-300 card-hover-lift shadow-sm">
      
      {/* Project Image Preview */}
      <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#F2F4F0] border-b border-[#E2E6DE]">
        {imageUrl ? (
          <img
            src={imageUrl}
            alt={title}
            loading="lazy"
            className="w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-700 ease-out"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center text-[#7E8B7F] p-4 text-center">
            <Layers className="w-7 h-7 mb-2 opacity-50" />
            <span className="font-mono text-xs">Technical Preview</span>
          </div>
        )}

        <div className="absolute top-3 left-3">
          <span className="text-[10px] font-mono tracking-wider uppercase px-2 py-0.5 rounded bg-white/90 border border-[#E2E6DE] text-[#5A655B] font-medium backdrop-blur-sm shadow-xs">
            {category}
          </span>
        </div>
      </div>

      {/* Card Content Body */}
      <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-4">
        
        <div className="space-y-2">
          <Link to={`/projects/${slug}`}>
            <h3 className="text-lg font-bold text-[#121512] group-hover:text-[#3F8210] transition-colors line-clamp-1">
              {title}
            </h3>
          </Link>

          <p className="text-xs sm:text-sm text-[#5A655B] line-clamp-2 leading-relaxed">
            {tagline}
          </p>
        </div>

        {/* Tech Stack Tags */}
        <div className="flex flex-wrap gap-1.5 pt-1">
          {techStack.slice(0, 4).map((tech, idx) => (
            <span
              key={idx}
              className="text-[11px] font-mono px-2 py-0.5 rounded bg-[#F2F4F0] text-[#5A655B] border border-[#E2E6DE]"
            >
              {tech}
            </span>
          ))}
          {techStack.length > 4 && (
            <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-[#F2F4F0] text-[#7E8B7F] border border-[#E2E6DE]">
              +{techStack.length - 4}
            </span>
          )}
        </div>

        {/* Action Links */}
        <div className="pt-3.5 border-t border-[#E2E6DE] flex items-center justify-between">
          <Link
            to={`/projects/${slug}`}
            className="inline-flex items-center gap-1.5 text-xs font-mono font-medium text-[#121512] group-hover:text-[#3F8210] transition-colors"
          >
            <span>View Details</span>
            <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </Link>

          <div className="flex items-center gap-2.5">
            {githubUrl && (
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`GitHub repo for ${title}`}
                className="text-[#5A655B] hover:text-[#3F8210] transition-colors"
              >
                <Github className="w-3.5 h-3.5" />
              </a>
            )}
            {liveDemoUrl && (
              <a
                href={liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Live demo for ${title}`}
                className="text-[#5A655B] hover:text-[#3F8210] transition-colors"
              >
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
        </div>

      </div>

    </article>
  );
};

export default ProjectCard;
