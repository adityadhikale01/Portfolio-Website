import React from 'react';

export const AmbientBackground = () => {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden" aria-hidden="true">
      {/* Background Cyber Grid */}
      <div className="absolute inset-0 cyber-grid opacity-60" />

      {/* Top Primary Ambient Lime Glow */}
      <div 
        className="absolute -top-40 left-1/2 -translate-x-1/2 w-[700px] h-[500px] rounded-full opacity-20 blur-[130px]" 
        style={{ background: 'radial-gradient(circle, #B7F36B 0%, transparent 70%)' }}
      />

      {/* Subtle Side Ambient Glow */}
      <div 
        className="absolute top-[40%] -right-40 w-[500px] h-[500px] rounded-full opacity-10 blur-[140px]" 
        style={{ background: 'radial-gradient(circle, #B7F36B 0%, transparent 70%)' }}
      />

      {/* Bottom Subtle Ambient Glow */}
      <div 
        className="absolute -bottom-40 left-[10%] w-[600px] h-[400px] rounded-full opacity-10 blur-[140px]" 
        style={{ background: 'radial-gradient(circle, #B7F36B 0%, transparent 70%)' }}
      />

      {/* Vignette overlay to smooth edges */}
      <div className="absolute inset-0 bg-radial-vignette opacity-50" />
    </div>
  );
};

export default AmbientBackground;
