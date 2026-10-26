import React from 'react';

export const TechLogo = ({ name, className = 'w-4 h-4' }) => {
  const normalized = name.toLowerCase();

  // React
  if (normalized.includes('react')) {
    return (
      <svg className={className} viewBox="-11.5 -10.23174 23 20.46348" fill="none">
        <circle cx="0" cy="0" r="2.05" fill="#00D8FF"/>
        <g stroke="#00D8FF" strokeWidth="1" fill="none">
          <ellipse rx="11" ry="4.2"/>
          <ellipse rx="11" ry="4.2" transform="rotate(60)"/>
          <ellipse rx="11" ry="4.2" transform="rotate(120)"/>
        </g>
      </svg>
    );
  }

  // JavaScript
  if (normalized.includes('javascript') || normalized === 'js') {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none">
        <rect width="24" height="24" rx="4" fill="#F7DF1E"/>
        <path d="M7 16.5c0 1.9 1.1 2.8 2.8 2.8.9 0 1.8-.4 2.2-1l-.9-1.2c-.3.4-.8.7-1.3.7-.8 0-1.2-.4-1.2-1.3V10h-1.6v6.5zm6.5.6c.5.5 1.3.8 2.2.8 1.4 0 2.3-.7 2.3-1.8 0-1-.6-1.5-1.9-2l-.6-.2c-.8-.3-1.2-.6-1.2-1.2 0-.6.5-1.1 1.4-1.1.7 0 1.3.3 1.7.7l.8-1.2c-.6-.5-1.5-.8-2.5-.8-1.7 0-2.8.9-2.8 2.3 0 1 .6 1.6 1.8 2l.7.3c.9.4 1.4.7 1.4 1.3 0 .7-.6 1.2-1.6 1.2-.9 0-1.6-.4-2.1-.9l-.6 1.1z" fill="#000000"/>
      </svg>
    );
  }

  // HTML5
  if (normalized.includes('html')) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none">
        <path d="M3 2l1.8 18.2L12 22l7.2-1.8L21 2H3z" fill="#E34F26"/>
        <path d="M12 3.8v16.4l5.6-1.4L19.2 3.8H12z" fill="#EF652A"/>
        <path d="M6.8 6.5h10.4l-.3 2.8H9.7l.2 2.8h6.8l-.6 6.8-4.1 1.1-4.1-1.1-.3-3.6h2.8l.1 1.8 1.5.4 1.5-.4.2-2.1H6.5l.3-8.6z" fill="#FFFFFF"/>
      </svg>
    );
  }

  // CSS3 / Tailwind
  if (normalized.includes('tailwind') || normalized.includes('css')) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none">
        <path d="M12 6c-2.7 0-4.4 1.3-5.2 4 1-.7 2.1-.9 3.2-.6.7.2 1.2.7 1.7 1.3 1 1 2 2.3 4.3 2.3 2.7 0 4.4-1.3 5.2-4-1 .7-2.1.9-3.2.6-.7-.2-1.2-.7-1.7-1.3-1-1-2-2.3-4.3-2.3zm-6 6c-2.7 0-4.4 1.3-5.2 4 1-.7 2.1-.9 3.2-.6.7.2 1.2.7 1.7 1.3 1 1 2 2.3 4.3 2.3 2.7 0 4.4-1.3 5.2-4-1 .7-2.1.9-3.2.6-.7-.2-1.2-.7-1.7-1.3-1-1-2-2.3-4.3-2.3z" fill="#06B6D4"/>
      </svg>
    );
  }

  // Vite
  if (normalized.includes('vite')) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none">
        <path d="M21.5 3.5l-9.2 17.6c-.3.5-1 .5-1.3 0L1.7 3.5c-.3-.6.1-1.3.8-1.3h18.2c.7 0 1.1.7.8 1.3z" fill="#BD34FE"/>
        <path d="M14.5 2.2l-5.6 11 3.2.5-3.8 6.5 7.8-11.2-3.4-.6 1.8-6.2z" fill="#FFD62E"/>
      </svg>
    );
  }

  // Node.js
  if (normalized.includes('node')) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none">
        <path d="M12 2l9 5.2v10.4L12 23l-9-5.4V7.2L12 2z" fill="#339933"/>
        <path d="M12 4.4L5.2 8.3v7.8L12 20l6.8-3.9V8.3L12 4.4z" fill="#5FA04E"/>
        <path d="M12 6.5l4.5 2.6v5.2L12 16.9l-4.5-2.6V9.1L12 6.5z" fill="#FFFFFF"/>
      </svg>
    );
  }

  // Express.js
  if (normalized.includes('express')) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none">
        <rect width="24" height="24" rx="4" fill="#121512"/>
        <text x="12" y="16" fontFamily="sans-serif" fontSize="12" fontWeight="bold" fill="#FFFFFF" textAnchor="middle">ex</text>
      </svg>
    );
  }

  // REST APIs / Security
  if (normalized.includes('api') || normalized.includes('security')) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="#3F8210" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/>
        <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>
      </svg>
    );
  }

  // MongoDB
  if (normalized.includes('mongo')) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none">
        <path d="M12 2C12 2 6 7.5 6 13.5c0 3.6 2.7 6.5 6 7.5v-19z" fill="#47A248"/>
        <path d="M12 2c0 0 6 5.5 6 11.5 0 3.6-2.7 6.5-6 7.5v-19z" fill="#499D4A"/>
        <path d="M12 18.5v3.5c0 .3-.2.5-.5.5s-.5-.2-.5-.5v-3.5c.3.1.7.1 1 0z" fill="#3FA037"/>
      </svg>
    );
  }

  // SQL / PostgreSQL
  if (normalized.includes('sql') || normalized.includes('data')) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="#336791" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <ellipse cx="12" cy="5" rx="9" ry="3"/>
        <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/>
        <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/>
      </svg>
    );
  }

  // Python
  if (normalized.includes('python')) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none">
        <path d="M11.9 2c-4.8 0-4.5 2-4.5 2l.1 2.2h4.5v.7H5.4s-3.4-.4-3.4 4.8 3 4.6 3 4.6l1.8-.1v-2.5s-.1-3 3-3h5.1s2.8 0 2.8-2.7-.2-6-5.8-6zm-1.3 1.5c.5 0 .9.4.9.9 0 .5-.4.9-.9.9s-.9-.4-.9-.9c0-.5.4-.9.9-.9z" fill="#3776AB"/>
        <path d="M12.1 22c4.8 0 4.5-2 4.5-2l-.1-2.2H12v-.7h6.6s3.4.4 3.4-4.8-3-4.6-3-4.6l-1.8.1v2.5s.1 3-3 3h-5.1s-2.8 0-2.8 2.7.2 6 5.8 6zm1.3-1.5c-.5 0-.9-.4-.9-.9 0-.5.4-.9.9-.9.5 0 .9.4.9.9s-.4.9-.9.9z" fill="#FFD43B"/>
      </svg>
    );
  }

  // Java
  if (normalized.includes('java') && !normalized.includes('script')) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none">
        <path d="M8.5 17.5c2.5.3 5.5.3 7.8-.7-.6.6-1.5 1.1-2.8 1.4 3.2.2 6.6-.5 8-2.2-4.3 1.8-11.4 1.7-13-.2v1.7z" fill="#EA2D2E"/>
        <path d="M7.8 14.5c2.2.3 4.8.3 6.8-.6-.5.5-1.3 1-2.5 1.2 2.8.2 5.8-.4 7-1.9-3.8 1.5-10 1.5-11.3-.3v1.6z" fill="#EA2D2E"/>
        <path d="M13.2 8.5c1.3 1.4.3 2.8-1.5 3.8 2.3-.7 3.9-2 3.1-3.6-.6-1.3-2.6-2-2.9-3.7-.3-1.6.4-2.8 1.4-3.8-2.5.8-3.9 3.2-2.1 5.4.9 1 2 1.3 2 1.9z" fill="#5382A1"/>
      </svg>
    );
  }

  // C / C++
  if (normalized.includes('c / c++') || normalized === 'c' || normalized === 'c++') {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none">
        <path d="M11.5 4.5a8 8 0 1 0 0 15 8 8 0 0 0 6.5-3.3l-2.6-1.5A5 5 0 1 1 11.5 7.5c1.7 0 3.2.8 4 2.1l2.6-1.5A8 8 0 0 0 11.5 4.5z" fill="#00599C"/>
        <path d="M18 10h1v1.5h1.5v1H19V14h-1v-1.5h-1.5v-1H18V10zm3.5 0h1v1.5H24v1h-1.5V14h-1v-1.5H20v-1h1.5V10z" fill="#004482"/>
      </svg>
    );
  }

  // PyTorch / Machine Learning
  if (normalized.includes('pytorch') || normalized.includes('deep learning') || normalized.includes('learning')) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none">
        <path d="M13.5 2.5l-1 1-1.2-1.2c-.3-.3-.8-.3-1.1 0l-5 5c-1.8 1.8-1.8 4.8 0 6.6s4.8 1.8 6.6 0l5.5-5.5c.3-.3.3-.8 0-1.1L15 5l1.3-1.3c.3-.3.3-.8 0-1.1l-1.7-1.7c-.3-.3-.8-.3-1.1 0z" fill="#EE4C2C"/>
        <circle cx="16" cy="6" r="1.5" fill="#EE4C2C"/>
      </svg>
    );
  }

  // Git & GitHub
  if (normalized.includes('git')) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none">
        <path d="M21.6 10.9L13.1 2.4a1.7 1.7 0 0 0-2.4 0L8.3 4.8l3 3a1.8 1.8 0 0 1 2.3 2.3l2.9 2.9a1.8 1.8 0 1 1-1.2 1.2l-2.7-2.7v4.6a1.8 1.8 0 1 1-1.7 0v-4.8a1.8 1.8 0 0 1-1-2.4l-3-3-4.5 4.5a1.7 1.7 0 0 0 0 2.4l8.5 8.5c.7.7 1.7.7 2.4 0l8.5-8.5a1.7 1.7 0 0 0 0-2.4z" fill="#F05032"/>
      </svg>
    );
  }

  // Docker
  if (normalized.includes('docker')) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none">
        <path d="M3 13.5h16.8c-.4 2.8-2.6 5-6 5-3.8 0-6.2-2.6-6.6-4.8L3 13.5z" fill="#2496ED"/>
        <rect x="5.5" y="10.5" width="2" height="2" rx=".2" fill="#2496ED"/>
        <rect x="8" y="10.5" width="2" height="2" rx=".2" fill="#2496ED"/>
        <rect x="10.5" y="10.5" width="2" height="2" rx=".2" fill="#2496ED"/>
        <rect x="8" y="8" width="2" height="2" rx=".2" fill="#2496ED"/>
        <rect x="10.5" y="8" width="2" height="2" rx=".2" fill="#2496ED"/>
        <rect x="13" y="10.5" width="2" height="2" rx=".2" fill="#2496ED"/>
      </svg>
    );
  }

  // Linux / Bash
  if (normalized.includes('linux') || normalized.includes('bash')) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none">
        <rect width="24" height="24" rx="4" fill="#121512"/>
        <path d="M6 8l4 4-4 4M12 16h6" stroke="#3F8210" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    );
  }

  // Postman
  if (normalized.includes('postman')) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="10" fill="#FF6C37"/>
        <path d="M8 12l8-5-3.5 5 3.5 5-8-5z" fill="#FFFFFF"/>
      </svg>
    );
  }

  // Default fallback code icon
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="#3F8210" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="16 18 22 12 16 6"/>
      <polyline points="8 6 2 12 8 18"/>
    </svg>
  );
};

export default TechLogo;
