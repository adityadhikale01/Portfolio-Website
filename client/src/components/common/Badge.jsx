import React from 'react';

export const Badge = ({
  children,
  variant = 'default', // 'default' | 'lime' | 'muted' | 'outline'
  dot = false,
  dotColor = 'bg-[#3F8210]',
  className = ''
}) => {
  const variantStyles = {
    default: 'bg-[#F2F4F0] text-[#5A655B] border border-[#E2E6DE]',
    lime: 'bg-[#EBF5E1] text-[#3F8210] border border-[#CBE5B1]',
    muted: 'bg-[#F7F8F6] text-[#7E8B7F] border border-[#E2E6DE]',
    outline: 'border border-[#E2E6DE] text-[#5A655B] bg-white'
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
