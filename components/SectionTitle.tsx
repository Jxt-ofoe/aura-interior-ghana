
import React from 'react';

interface SectionTitleProps {
  title: string;
  subtitle?: string;
  align?: 'left' | 'center' | 'right';
  light?: boolean;
}

const SectionTitle: React.FC<SectionTitleProps> = ({ title, subtitle, align = 'center', light = false }) => {
  const alignmentClass = align === 'center' ? 'text-center items-center' : align === 'right' ? 'text-right items-end' : 'text-left items-start';
  const textColor = light ? 'text-white' : 'text-[#2D2D2D]';
  const subColor = light ? 'text-stone-300' : 'text-stone-500';

  return (
    <div className={`flex flex-col mb-12 ${alignmentClass}`}>
      <span className="text-[#C5A059] text-xs font-bold tracking-[0.3em] uppercase mb-2">{subtitle}</span>
      <h2 className={`text-3xl md:text-4xl lg:text-5xl font-bold serif leading-tight ${textColor}`}>{title}</h2>
      <div className="h-1 w-16 bg-[#C5A059] mt-6"></div>
    </div>
  );
};

export default SectionTitle;
