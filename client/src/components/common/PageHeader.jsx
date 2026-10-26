import React from 'react';

export const PageHeader = ({
  tag,
  title,
  subtitle,
  className = ''
}) => {
  return (
    <div className={`mb-12 md:mb-16 ${className}`}>
      {tag && (
        <div className="inline-flex items-center gap-2 mb-3">
          <span className="font-mono text-xs text-[#B7F36B] tracking-wider uppercase">
            // {tag}
          </span>
          <span className="w-8 h-[1px] bg-[#252C26]" />
        </div>
      )}
      <h1 className="text-3xl md:text-5xl font-bold tracking-tight text-[#F1F4EE] leading-tight">
        {title}
      </h1>
      {subtitle && (
        <p className="mt-4 text-base md:text-lg text-[#9BA49B] max-w-2xl leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
};

export default PageHeader;
