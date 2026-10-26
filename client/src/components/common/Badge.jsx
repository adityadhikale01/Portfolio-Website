import React from 'react';

export const Badge = ({
  children,
  variant = 'default', // 'default' | 'lime' | 'muted' | 'outline'
  dot = false,
  dotColor = 'bg-[#B7F36B]',
  className = ''
}) => {
  const variantStyles = {
    default: 'bg-[#161B18] text-[#9BA49B] border border-[#252C26]',
    lime: 'bg-[#B7F36B]/10 text-[#B7F36B] border border-[#B7F36B]/30',
    muted: 'bg-[#111512] text-[#616D62] border border-[#252C26]/50',
    outline: 'border border-[#252C26] text-[#9BA49B]'
  };

  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded text-xs font-mono font-normal tracking-wide ${variantStyles[variant]} ${className}`}>
      {dot && (
        <span className="relative flex h-1.5 w-1.5">
          <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${dotColor}`} />
          <span className={`relative inline-flex rounded-full h-1.5 w-1.5 ${dotColor}`} />
        </span>
      )}
      {children}
    </span>
  );
};

export default Badge;
