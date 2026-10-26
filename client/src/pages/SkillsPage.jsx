import React, { useState } from 'react';
import PageHeader from '../components/common/PageHeader';
import SkillCategoryCard from '../components/skills/SkillCategoryCard';
import { skillsData } from '../data/skillsData';

export const SkillsPage = () => {
  const [activeFilter, setActiveFilter] = useState('All');

  const categories = ['All', ...skillsData.map((s) => s.category)];

  const filteredSkills = activeFilter === 'All'
    ? skillsData
    : skillsData.filter((s) => s.category === activeFilter);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      
      {/* Header */}
      <PageHeader
        tag="SKILLS"
        title="Technical Skills & Competencies"
        subtitle="A factual breakdown of practical engineering tools and frameworks applied across full-stack development, systems, and machine learning."
      />

      {/* Subtle Category Filter Pills */}
      <div className="flex flex-wrap items-center gap-2 pb-2 border-b border-[#252C26]">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveFilter(cat)}
            type="button"
            className={`px-3 py-1 rounded text-xs font-mono transition-colors ${
              activeFilter === cat
                ? 'bg-[#161B18] text-[#B7F36B] border border-[#B7F36B]/40 font-medium'
                : 'text-[#9BA49B] hover:text-[#F1F4EE] hover:bg-[#111512] border border-transparent'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Skills Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredSkills.map((category, idx) => (
          <SkillCategoryCard key={idx} category={category} />
        ))}
      </div>

      {/* Restrained Factual Note */}
      <div className="pt-6 border-t border-[#252C26] text-xs font-mono text-[#616D62] max-w-2xl">
        // All competencies represent tools applied directly in projects and university coursework. No arbitrary percentage scores or claims of complete mastery.
      </div>

    </div>
  );
};

export default SkillsPage;
