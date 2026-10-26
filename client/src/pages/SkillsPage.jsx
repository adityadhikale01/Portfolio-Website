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
        tag="TECHNICAL ARSENAL"
        title="Skills, Frameworks & Tooling"
        subtitle="A factual breakdown of practical technical competencies across frontend, backend, databases, programming languages, and machine learning."
      />

      {/* Category Filter Pills */}
      <div className="flex flex-wrap items-center gap-2 pb-2 border-b border-[#252C26]">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveFilter(cat)}
            type="button"
            className={`px-3.5 py-1.5 rounded-full text-xs font-mono transition-all duration-200 ${
              activeFilter === cat
                ? 'bg-[#B7F36B] text-[#0B0D0C] font-semibold shadow-[0_0_12px_rgba(183,243,107,0.2)]'
                : 'bg-[#111512] text-[#9BA49B] hover:text-[#F1F4EE] border border-[#252C26] hover:border-[#39443A]'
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

      {/* Philosophy Callout Note */}
      <div className="bg-[#111512] border border-[#252C26] rounded-xl p-6 text-xs text-[#9BA49B] leading-relaxed flex items-start gap-3">
        <span className="font-mono text-[#B7F36B] text-base shrink-0">ℹ</span>
        <div>
          <span className="text-[#F1F4EE] font-semibold font-mono block mb-1">
            Proficiency Transparency Note
          </span>
          <p>
            This portfolio does not assign arbitrary percentages or claim 100% mastery. Each listed technology represents actively studied and applied engineering tools verified through project codebases and academic coursework.
          </p>
        </div>
      </div>

    </div>
  );
};

export default SkillsPage;
