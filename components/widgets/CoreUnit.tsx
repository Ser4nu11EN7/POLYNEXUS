import React from 'react';
import { Zap } from 'lucide-react';

export const CoreUnit: React.FC = () => {
  return (
    <div className="relative h-full w-full">
      <div className="absolute -top-[1px] -left-[1px] w-4 h-4 border-t-[2px] border-l-[2px] border-black"></div>
      <div className="absolute -bottom-[1px] -right-[1px] w-4 h-4 border-b-[2px] border-r-[2px] border-black"></div>
      
      <div className="h-full bg-white border border-gray-200 flex items-center justify-center relative overflow-hidden technical-shadow">
        <div className="absolute top-4 left-4 text-[10px] font-mono text-gray-400 uppercase">FIG 2.1 - 核心</div>
        
        <div className="relative w-48 h-48 flex items-center justify-center">
          {/* Static Rings */}
          <div className="absolute inset-0 border border-gray-200 rounded-full"></div>
          <div className="absolute inset-[-10px] border border-dashed border-gray-300 rounded-full opacity-50 rotate-45"></div>
          
          {/* Animated Rings */}
          <div className="absolute inset-4 border border-black rounded-full opacity-10"></div>
          <div className="absolute inset-4 border-t-[3px] border-black rounded-full rotate-90 animate-[spin_10s_linear_infinite]"></div>
          
          {/* Center Content */}
          <div className="w-24 h-24 rounded-full border border-gray-300 flex items-center justify-center relative bg-white z-10 shadow-sm">
            <div className="absolute inset-0 bg-gray-50 rounded-full animate-pulse"></div>
            <div className="flex flex-col items-center z-10">
              <Zap className="text-black" size={32} />
              <span className="text-[10px] font-bold text-black mt-1 uppercase">核心</span>
            </div>
          </div>

          {/* Labels */}
          <div className="absolute -top-6 left-1/2 -translate-x-1/2 text-[10px] text-black bg-white border border-black px-2 rounded-sm shadow-sm font-mono">主总线</div>
          <div className="absolute bottom-4 -right-8 text-[10px] text-gray-500 font-mono bg-white px-1">X-22</div>
          
          {/* Decorators */}
          <div className="absolute top-1/2 right-[-40px] w-8 h-[1px] bg-black"></div>
          <div className="absolute top-1/2 left-[-40px] w-8 h-[1px] bg-black"></div>
        </div>
      </div>
    </div>
  );
};