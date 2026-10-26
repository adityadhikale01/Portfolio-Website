import React from 'react';
import { 
  Layout, 
  Server, 
  Database, 
  Terminal, 
  BrainCircuit, 
  Wrench 
} from 'lucide-react';
import TechLogo from './TechLogo';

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
    <div className="bg-white border border-[#E2E6DE] hover:border-[#CBD2C5] rounded-xl p-6 transition-all duration-300 card-hover-lift flex flex-col justify-between shadow-sm">
      <div>
        {/* Category Header */}
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#F2F4F0] border border-[#E2E6DE] flex items-center justify-center text-[#3F8210]">
              <IconComponent className="w-4 h-4" />
            </div>
            <h3 className="text-base font-bold text-[#121512]">
              {category.category}
            </h3>
          </div>
          <span className="font-mono text-[10px] text-[#7E8B7F] uppercase tracking-wider">
            {category.tag}
          </span>
        </div>

        {/* Short Overview */}
        <p className="text-xs text-[#5A655B] leading-relaxed mb-5">
          {category.description}
        </p>

        {/* Skill Chips with Genuine Logos */}
        <div className="flex flex-wrap gap-2 pt-3 border-t border-[#E2E6DE]">
          {category.skills.map((skill, idx) => (
            <span
              key={idx}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-[#F2F4F0] border border-[#E2E6DE] text-xs font-mono text-[#121512] hover:border-[#CBD2C5] hover:bg-white transition-all shadow-xs"
              title={skill.description}
            >
              <TechLogo name={skill.name} className="w-3.5 h-3.5 shrink-0" />
              <span>{skill.name}</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SkillCategoryCard;
