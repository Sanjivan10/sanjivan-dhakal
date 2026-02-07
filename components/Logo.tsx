import React from 'react';

export const Logo: React.FC<{ className?: string }> = ({ className = "w-10 h-10" }) => {
  return (
    <div className={`relative ${className} flex items-center justify-center`}>
      <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full drop-shadow-sm">
        {/* Top Left - Green */}
        <path d="M0 0H48V20C48 35.464 35.464 48 20 48H0V0Z" fill="#74D768" />
        
        {/* Top Right - Blue */}
        <path d="M100 0H52V20C52 35.464 64.536 48 80 48H100V0Z" fill="#3B82F6" />
        
        {/* Bottom Left - Blue */}
        <path d="M0 100H48V80C48 64.536 35.464 52 20 52H0V100Z" fill="#3B82F6" />
        
        {/* Bottom Right - Green */}
        <path d="M100 100H52V80C52 64.536 64.536 52 80 52H100V100Z" fill="#74D768" />
      </svg>
    </div>
  );
};