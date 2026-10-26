import React from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink, Github, ArrowRight, Layers } from 'lucide-react';
import Badge from '../common/Badge';

export const ProjectCard = ({ project }) => {
  const {
    title,
    slug,
    tagline,
    techStack = [],
    category,
    imageUrl,
    githubUrl,
    liveDemoUrl,
    isFeatured
  } = project;

  return (
    <article className="group bg-[#111512] border border-[#252C26] hover:border-[#39443A] rounded-xl overflow-hidden flex flex-col transition-all duration-300 hover:shadow-[0_4px_25px_-5px_rgba(183,243,107,0.1)]">
      
      {/* Project Image Preview */}
      <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#0B0D0C] border-b border-[#252C26]">
        {imageUrl ? (
          <img
            src={imageUrl}
            alt={title}
            loading="lazy"
            className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 opacity-80 group-hover:opacity-100"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center text-[#616D62] p-4 text-center">
            <Layers className="w-8 h-8 mb-2 opacity-50" />
            <span className="font-mono text-xs">Preview Artifact</span>
          </div>
        )}

        {/* Ambient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#111512] via-transparent to-transparent opacity-80" />

        {/* Badges on Image */}
        <div className="absolute top-3 left-3 flex flex-wrap gap-2">
          {category && (
            <Badge variant="default" className="bg-[#0B0D0C]/80 backdrop-blur-sm text-[10px]">
              {category}
            </Badge>
          )}
          {isFeatured && (
            <Badge variant="lime" dot className="bg-[#0B0D0C]/80 backdrop-blur-sm text-[10px]">
              Featured
            </Badge>
          )}
        </div>
      </div>

      {/* Card Content Body */}
      <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-4">
        
        <div className="space-y-2">
          <Link to={`/projects/${slug}`}>
            <h3 className="text-xl font-bold text-[#F1F4EE] group-hover:text-[#B7F36B] transition-colors line-clamp-1">
              {title}
            </h3>
          </Link>

          <p className="text-sm text-[#9BA49B] line-clamp-2 leading-relaxed">
            {tagline}
          </p>
        </div>

        {/* Tech Stack Tags */}
        <div className="flex flex-wrap gap-1.5 pt-1">
          {techStack.slice(0, 4).map((tech, idx) => (
            <span
              key={idx}
              className="text-[11px] font-mono px-2 py-0.5 rounded bg-[#161B18] text-[#9BA49B] border border-[#252C26]"
            >
              {tech}
            </span>
          ))}
          {techStack.length > 4 && (
            <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-[#161B18] text-[#616D62] border border-[#252C26]">
              +{techStack.length - 4}
            </span>
          )}
        </div>

        {/* Action Links */}
        <div className="pt-4 border-t border-[#252C26] flex items-center justify-between">
          <Link
            to={`/projects/${slug}`}
            className="inline-flex items-center gap-1.5 text-xs font-mono font-medium text-[#F1F4EE] group-hover:text-[#B7F36B] transition-colors"
          >
            <span>View Details</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
          </Link>

          <div className="flex items-center gap-2">
            {githubUrl && (
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`GitHub repo for ${title}`}
                className="p-1.5 text-[#9BA49B] hover:text-[#B7F36B] hover:bg-[#161B18] rounded transition-colors"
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
                className="p-1.5 text-[#9BA49B] hover:text-[#B7F36B] hover:bg-[#161B18] rounded transition-colors"
              >
                <ExternalLink className="w-4 h-4" />
              </a>
            )}
          </div>
        </div>

      </div>

    </article>
  );
};

export default ProjectCard;
