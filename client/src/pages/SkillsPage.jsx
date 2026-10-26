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
        tag="SKILLS & LOGOS"
        title="Technical Skills & Stack"
        subtitle="Practical engineering tools, programming languages, and frameworks applied across full-stack development, systems, and machine learning."
      />

      {/* Subtle Category Filter Pills */}
      <div className="flex flex-wrap items-center gap-2 pb-2 border-b border-[#E2E6DE]">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveFilter(cat)}
            type="button"
            className={`px-3 py-1 rounded text-xs font-mono transition-colors ${
              activeFilter === cat
                ? 'bg-[#EBF5E1] text-[#3F8210] border border-[#CBE5B1] font-semibold'
                : 'text-[#5A655B] hover:text-[#121512] hover:bg-white border border-transparent'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Skills Grid with Real Logos */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredSkills.map((category, idx) => (
          <SkillCategoryCard key={idx} category={category} />
        ))}
      </div>

      {/* Factual Note */}
      <div className="pt-6 border-t border-[#E2E6DE] text-xs font-mono text-[#7E8B7F] max-w-2xl">
        // All listed technologies represent tools verified through active project implementations and academic coursework.
      </div>

    </div>
  );
};

export default SkillsPage;
