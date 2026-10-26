import React from 'react';
import { 
  Layout, 
  Server, 
  Database, 
  Terminal, 
  BrainCircuit, 
  Wrench,
  CheckCircle2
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
    <div className="bg-[#111512] border border-[#252C26] hover:border-[#39443A] rounded-xl p-6 transition-all duration-300 hover:shadow-[0_4px_20px_-4px_rgba(183,243,107,0.08)] flex flex-col justify-between">
      
      <div>
        {/* Category Header */}
        <div className="flex items-start justify-between mb-4">
          <div className="w-10 h-10 rounded-lg bg-[#161B18] border border-[#252C26] flex items-center justify-center text-[#B7F36B]">
            <IconComponent className="w-5 h-5" />
          </div>
          <span className="font-mono text-[11px] text-[#616D62] tracking-wider uppercase">
            {category.tag}
          </span>
        </div>

        <h3 className="text-xl font-bold text-[#F1F4EE] mb-2">
          {category.category}
        </h3>

        <p className="text-xs text-[#9BA49B] leading-relaxed mb-6">
          {category.description}
        </p>

        {/* Skill Items */}
        <div className="space-y-3 pt-2 border-t border-[#252C26]/70">
          {category.skills.map((skill, idx) => (
            <div key={idx} className="group/skill">
              <div className="flex items-center gap-2 mb-0.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#B7F36B]/60 group-hover/skill:bg-[#B7F36B] transition-colors" />
                <span className="font-mono text-xs font-semibold text-[#F1F4EE]">
                  {skill.name}
                </span>
              </div>
              <p className="text-[11px] text-[#616D62] pl-3.5 leading-normal">
                {skill.description}
              </p>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};

export default SkillCategoryCard;
