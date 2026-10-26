import React from 'react';

export const PageHeader = ({
  tag,
  title,
  subtitle,
  className = ''
}) => {
  return (
    <div className={`mb-10 md:mb-14 ${className}`}>
      {tag && (
        <div className="inline-flex items-center gap-2 mb-2.5">
          <span className="font-mono text-xs text-[#3F8210] tracking-wider uppercase font-medium">
            // {tag}
          </span>
          <span className="w-8 h-[1px] bg-[#E2E6DE]" />
        </div>
      )}
      <h1 className="text-3xl md:text-5xl font-bold tracking-tight text-[#121512] leading-tight">
        {title}
      </h1>
      {subtitle && (
        <p className="mt-3.5 text-base md:text-lg text-[#5A655B] max-w-2xl leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
};

export default PageHeader;
