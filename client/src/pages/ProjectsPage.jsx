import React, { useState, useEffect } from 'react';
import { Search, SlidersHorizontal, RefreshCw, AlertCircle, Layers } from 'lucide-react';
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
    const debounceTimer = setTimeout(() => {
      fetchProjects();
    }, 250);

    return () => clearTimeout(debounceTimer);
  }, [selectedCategory, searchQuery]);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      
      {/* Header */}
      <PageHeader
        tag="PORTFOLIO WORK"
        title="Engineering Projects & Codebases"
        subtitle="A collection of full-stack platforms, machine learning experiments, and systems implementations with verified source code."
      />

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 pb-6 border-b border-[#252C26]">
        
        {/* Category Pills */}
        <div className="flex flex-wrap items-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              type="button"
              className={`px-3.5 py-1.5 rounded-full text-xs font-mono transition-all duration-200 ${
                selectedCategory === cat
                  ? 'bg-[#B7F36B] text-[#0B0D0C] font-semibold shadow-[0_0_12px_rgba(183,243,107,0.2)]'
                  : 'bg-[#111512] text-[#9BA49B] hover:text-[#F1F4EE] border border-[#252C26] hover:border-[#39443A]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Search Input Box */}
        <div className="relative min-w-[240px] max-w-sm">
          <Search className="w-4 h-4 text-[#616D62] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            placeholder="Search by title, tag, or stack..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3.5 py-2 rounded-lg bg-[#111512] border border-[#252C26] text-xs font-mono text-[#F1F4EE] placeholder-[#616D62] focus:outline-none focus:border-[#B7F36B] transition-colors"
          />
        </div>

      </div>

      {/* Main Content States */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="bg-[#111512] border border-[#252C26] rounded-xl p-5 h-88 animate-pulse space-y-4">
              <div className="w-full h-44 bg-[#161B18] rounded-lg" />
              <div className="h-5 bg-[#161B18] rounded w-3/4" />
              <div className="h-3 bg-[#161B18] rounded w-full" />
              <div className="h-3 bg-[#161B18] rounded w-2/3" />
            </div>
          ))}
        </div>
      ) : error ? (
        <div className="bg-[#111512] border border-red-500/30 rounded-xl p-8 text-center max-w-md mx-auto space-y-4">
          <AlertCircle className="w-8 h-8 text-red-400 mx-auto" />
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
          <Layers className="w-8 h-8 text-[#616D62] mx-auto opacity-60" />
          <h3 className="text-base font-bold text-[#F1F4EE]">No Projects Found</h3>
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
              Reset all filters
            </button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <ProjectCard key={project._id || project.slug} project={project} />
          ))}
        </div>
      )}

    </div>
  );
};

export default ProjectsPage;
