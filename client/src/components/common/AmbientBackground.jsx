import React from 'react';

export const AmbientBackground = () => {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden" aria-hidden="true">
      {/* Subtle Hairline Grid */}
      <div className="absolute inset-0 subtle-grid opacity-75" />

      {/* Gentle Soft Light at the top — editorial, restrained */}
      <div className="absolute inset-0 ambient-glow-soft" />

      {/* Very faint bottom-left warmth */}
      <div 
        className="absolute -bottom-48 -left-48 w-96 h-96 rounded-full opacity-10 blur-[120px]" 
        style={{ background: 'radial-gradient(circle, #B7F36B 0%, transparent 70%)' }}
      />
    </div>
  );
};

export default AmbientBackground;
