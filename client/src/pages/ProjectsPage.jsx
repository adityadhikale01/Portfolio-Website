import React, { useState, useEffect } from 'react';
import { Search, RefreshCw, AlertCircle, Layers } from 'lucide-react';
import PageHeader from '../components/common/PageHeader';
import ProjectCard from '../components/projects/ProjectCard';
import Button from '../components/common/Button';
import { projectService } from '../services/projectService';

export const ProjectsPage = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'Web Development', 'Machine Learning', 'Systems / Backend'];

  const fetchProjects = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await projectService.getProjects({
        category: selectedCategory,
        search: searchQuery
      });
      setProjects(data);
    } catch (err) {
      console.error('[ProjectsPage Error]:', err);
      setError(err.message || 'Failed to load projects from server.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchProjects();
    }, 200);

    return () => clearTimeout(timer);
  }, [selectedCategory, searchQuery]);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      
      {/* Header */}
      <PageHeader
        tag="PORTFOLIO"
        title="Projects & Case Studies"
        subtitle="Full-stack web applications, machine learning experiments, and systems codebases with verified implementations."
      />

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 pb-4 border-b border-[#252C26]">
        
        {/* Category Pills */}
        <div className="flex flex-wrap items-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              type="button"
              className={`px-3 py-1 rounded text-xs font-mono transition-colors ${
                selectedCategory === cat
                  ? 'bg-[#161B18] text-[#B7F36B] border border-[#B7F36B]/40 font-medium'
                  : 'text-[#9BA49B] hover:text-[#F1F4EE] hover:bg-[#111512] border border-transparent'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Minimal Search Input */}
        <div className="relative min-w-[220px] max-w-xs">
          <Search className="w-3.5 h-3.5 text-[#616D62] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            placeholder="Search projects or stack..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-8 pr-3 py-1.5 rounded bg-[#111512] border border-[#252C26] text-xs font-mono text-[#F1F4EE] placeholder-[#616D62] focus:outline-none focus:border-[#B7F36B] transition-colors"
          />
        </div>

      </div>

      {/* Content */}
      {loading ? (
        <div className="space-y-6 animate-pulse">
          <div className="h-96 bg-[#111512] rounded-xl border border-[#252C26]" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="h-64 bg-[#111512] rounded-xl border border-[#252C26]" />
            <div className="h-64 bg-[#111512] rounded-xl border border-[#252C26]" />
          </div>
        </div>
      ) : error ? (
        <div className="bg-[#111512] border border-red-500/30 rounded-xl p-8 text-center max-w-md mx-auto space-y-4">
          <AlertCircle className="w-7 h-7 text-red-400 mx-auto" />
          <div className="space-y-1">
            <h3 className="text-base font-bold text-[#F1F4EE]">Failed to Load Projects</h3>
            <p className="text-xs text-[#9BA49B]">{error}</p>
          </div>
          <Button onClick={fetchProjects} variant="outline" size="sm" icon={RefreshCw}>
            Retry Request
          </Button>
        </div>
      ) : projects.length === 0 ? (
        <div className="bg-[#111512] border border-[#252C26] rounded-xl p-12 text-center max-w-md mx-auto space-y-3">
          <Layers className="w-8 h-8 text-[#616D62] mx-auto opacity-50" />
          <h3 className="text-sm font-bold text-[#F1F4EE]">No Projects Found</h3>
          <p className="text-xs text-[#9BA49B]">
            No matching projects found for category "{selectedCategory}" {searchQuery && `and query "${searchQuery}"`}.
          </p>
          {(selectedCategory !== 'All' || searchQuery) && (
            <button
              onClick={() => {
                setSelectedCategory('All');
                setSearchQuery('');
              }}
              className="text-xs font-mono text-[#B7F36B] hover:underline"
            >
              Reset filters
            </button>
          )}
        </div>
      ) : (
        <div className="space-y-8">
          {/* If the first project is featured or lead and no search active, render lead card */}
          {!searchQuery && selectedCategory === 'All' && projects.length > 0 ? (
            <>
              <ProjectCard project={projects[0]} isLead={true} />
              {projects.length > 1 && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
                  {projects.slice(1).map((project) => (
                    <ProjectCard key={project._id || project.slug} project={project} />
                  ))}
                </div>
              )}
            </>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
              {projects.map((project) => (
                <ProjectCard key={project._id || project.slug} project={project} />
              ))}
            </div>
          )}
        </div>
      )}

    </div>
  );
};

export default ProjectsPage;
