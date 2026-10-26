import React from 'react';
import { 
  Layout, 
  Server, 
  Database, 
  Terminal, 
  BrainCircuit, 
  Wrench 
} from 'lucide-react';

const iconMap = {
  'Frontend Engineering': Layout,
  'Backend Architecture': Server,
  'Databases & Storage': Database,
  'Programming Languages': Terminal,
  'Machine Learning': BrainCircuit,
  'Developer Tools & DevOps': Wrench
};

export const SkillCategoryCard = ({ category }) => {
  const IconComponent = iconMap[category.category] || Terminal;

  return (
    <div className="bg-[#111512] border border-[#252C26] hover:border-[#39443A] rounded-xl p-6 transition-all duration-300 card-hover-lift flex flex-col justify-between">
      <div>
        {/* Header with Monospace Tag */}
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2.5">
            <IconComponent className="w-4 h-4 text-[#B7F36B]" />
            <h3 className="text-base font-bold text-[#F1F4EE]">
              {category.category}
            </h3>
          </div>
          <span className="font-mono text-[10px] text-[#616D62] uppercase tracking-wider">
            {category.tag}
          </span>
        </div>

        {/* Short Factual Description */}
        <p className="text-xs text-[#9BA49B] leading-relaxed mb-5">
          {category.description}
        </p>

        {/* Skill Chips */}
        <div className="flex flex-wrap gap-1.5 pt-3 border-t border-[#252C26]">
          {category.skills.map((skill, idx) => (
            <span
              key={idx}
              className="px-2.5 py-1 rounded bg-[#161B18] border border-[#252C26] text-xs font-mono text-[#F1F4EE] hover:border-[#B7F36B]/50 transition-colors"
              title={skill.description}
            >
              {skill.name}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SkillCategoryCard;
