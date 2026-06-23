import React from 'react';

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  align?: 'left' | 'center' | 'right';
  className?: string;
  light?: boolean;
}

export default function SectionHeading({
  title,
  subtitle,
  align = 'center',
  className = '',
  light = false,
}: SectionHeadingProps) {
  const alignmentClass = {
    left: 'text-left items-start',
    center: 'text-center items-center',
    right: 'text-right items-end',
  };

  return (
    <div className={`flex flex-col mb-12 ${alignmentClass[align]} ${className}`}>
      {subtitle && (
        <span className="text-sm font-semibold tracking-widest text-brass-gold uppercase mb-2 font-sans">
          {subtitle}
        </span>
      )}
      <h2 className={`text-3xl md:text-4xl lg:text-5xl font-bold font-serif leading-tight ${
        light ? 'text-coconut-cream' : 'text-primary-green-dark'
      }`}>
        {title}
      </h2>
      
      {/* Heritage Brass Lamp Divider Decoration */}
      <div className="flex items-center gap-4 mt-4 w-full max-w-[280px] justify-center">
        <div className="h-[1px] bg-gradient-to-r from-transparent to-brass-gold flex-grow"></div>
        
        {/* SVG Nilavilakku (Brass Lamp) */}
        <svg
          width="28"
          height="28"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="glow-gold text-brass-gold"
        >
          {/* Flame */}
          <path
            d="M12 2C12 2 15 5.5 15 8C15 9.65685 13.6569 11 12 11C10.3431 11 9 9.65685 9 8C9 5.5 12 2 12 2Z"
            fill="currentColor"
            className="lamp-flame"
          />
          {/* Lamp Base (Uruli shape) */}
          <path
            d="M4 14C4 12 6 12 12 12C18 12 20 12 20 14C20 16 18 17 12 17C6 17 4 16 4 14Z"
            fill="currentColor"
            stroke="currentColor"
            strokeWidth="0.5"
          />
          {/* Base Stand */}
          <path
            d="M9 17L8 22H16L15 17H9Z"
            fill="currentColor"
          />
        </svg>
        
        <div className="h-[1px] bg-gradient-to-l from-transparent to-brass-gold flex-grow"></div>
      </div>
    </div>
  );
}
