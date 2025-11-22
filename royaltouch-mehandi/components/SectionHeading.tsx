import React from 'react';

interface Props {
  title: string;
  subtitle?: string;
  light?: boolean;
}

const SectionHeading: React.FC<Props> = ({ title, subtitle, light = false }) => {
  return (
    <div className="text-center mb-12">
      <h2 className={`text-3xl md:text-5xl font-serif font-bold mb-4 ${light ? 'text-white' : 'text-emerald-900'}`}>
        {title}
      </h2>
      <div className={`w-24 h-1 mx-auto mb-4 ${light ? 'bg-amber-400' : 'bg-amber-500'}`}></div>
      {subtitle && (
        <p className={`text-lg max-w-2xl mx-auto ${light ? 'text-emerald-100' : 'text-gray-600'}`}>
          {subtitle}
        </p>
      )}
    </div>
  );
};

export default SectionHeading;