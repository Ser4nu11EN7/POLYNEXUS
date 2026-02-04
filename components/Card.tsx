import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  variant?: 'default' | 'corners' | 'brackets';
  noPadding?: boolean;
}

export const Card: React.FC<CardProps> = ({ 
  children, 
  className = '', 
  variant = 'corners',
  noPadding = false
}) => {
  return (
    <div className={`relative group ${className}`}>
      {/* Decorative Corners/Borders */}
      {variant === 'corners' && (
        <>
          <div className="absolute -top-[1px] -left-[1px] w-6 h-6 border-t-[2px] border-l-[2px] border-black transition-all group-hover:w-8 group-hover:h-8"></div>
          <div className="absolute -top-[1px] -right-[1px] w-6 h-6 border-t-[2px] border-r-[2px] border-black transition-all group-hover:w-8 group-hover:h-8"></div>
          <div className="absolute -bottom-[1px] -left-[1px] w-6 h-6 border-b-[2px] border-l-[2px] border-black transition-all group-hover:w-8 group-hover:h-8"></div>
          <div className="absolute -bottom-[1px] -right-[1px] w-6 h-6 border-b-[2px] border-r-[2px] border-black transition-all group-hover:w-8 group-hover:h-8"></div>
        </>
      )}

      {variant === 'brackets' && (
        <>
           <div className="absolute top-0 right-0 w-8 h-[2px] bg-black"></div>
           <div className="absolute bottom-0 left-0 w-8 h-[2px] bg-black"></div>
        </>
      )}

      {variant === 'default' && (
        <>
          <div className="absolute top-0 right-0 w-3 h-3 bg-black"></div>
          <div className="absolute bottom-0 left-0 w-3 h-3 bg-black"></div>
        </>
      )}

      <div className={`h-full bg-white border border-gray-200 technical-shadow relative overflow-hidden transition-colors hover:border-gray-400 ${noPadding ? '' : 'p-6'}`}>
        {children}
      </div>
    </div>
  );
};