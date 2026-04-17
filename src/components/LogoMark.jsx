import React from 'react';

const LogoMark = ({ className = '', size = 32 }) => {
  return (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 100 100" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* 
        This is a custom abstract 'C' intersecting with 
        automation nodes (dots) representing both Coding and n8n 
      */}
      <path 
        d="M 75 25 L 45 25 A 25 25 0 0 0 45 75 L 75 75" 
        stroke="url(#coda_gradient)" 
        strokeWidth="12" 
        strokeLinecap="round" 
        strokeLinejoin="round"
      />
      
      {/* Connection Nodes */}
      <circle cx="75" cy="25" r="9" fill="#00E5FF" />
      <circle cx="45" cy="50" r="6" fill="#b053fc" />
      <circle cx="75" cy="75" r="9" fill="#FF664A" />

      <defs>
        <linearGradient id="coda_gradient" x1="75" y1="25" x2="45" y2="75" gradientUnits="userSpaceOnUse">
          <stop stopColor="#00E5FF" />
          <stop offset="0.5" stopColor="#b053fc" />
          <stop offset="1" stopColor="#FF664A" />
        </linearGradient>
      </defs>
    </svg>
  );
};

export default LogoMark;
