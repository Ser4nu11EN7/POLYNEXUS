import React from 'react';
import { Card } from '../Card';
import { Router, ArrowUp } from 'lucide-react';

export const NetworkTraffic: React.FC = () => {
  return (
    <Card variant="default" className="min-h-[280px] flex flex-col gap-4">
      {/* Header */}
      <div className="flex justify-between items-center border-b border-gray-100 pb-2">
        <h4 className="text-black text-sm font-bold tracking-widest uppercase">网络流量</h4>
        <Router className="text-black" size={18} />
      </div>

      {/* Main Stat */}
      <div className="flex items-end gap-2 mb-2">
        <span className="text-3xl font-bold text-black font-mono">1.2</span>
        <span className="text-sm text-gray-500 mb-1 font-mono">GB/s</span>
        <span className="text-xs text-black mb-1 ml-2 flex items-center font-bold bg-gray-100 px-1 rounded-sm">
          <ArrowUp size={14} /> 4%
        </span>
      </div>

      {/* Bar Chart Visualization */}
      <div className="flex-1 flex items-end justify-between gap-2 h-32 pt-4 relative">
        <div className="absolute inset-0 circuit-bg opacity-20 pointer-events-none"></div>
        
        {[30, 50, 40, 80, 65, 90].map((height, index) => (
            <div 
                key={index}
                className={`w-full border relative group/bar transition-colors duration-300
                    ${index === 3 
                        ? 'bg-black border-black' 
                        : 'bg-gray-100 border-gray-300 hover:bg-black hover:border-black'}`}
                style={{ height: `${height}%` }}
            ></div>
        ))}
      </div>

      {/* X-Axis */}
      <div className="flex justify-between text-[10px] text-gray-400 font-mono mt-2 border-t border-black pt-1">
        <span>T-00</span>
        <span>T-10</span>
        <span>T-20</span>
        <span>T-30</span>
        <span>T-40</span>
        <span className="text-black font-bold">现在</span>
      </div>
    </Card>
  );
};