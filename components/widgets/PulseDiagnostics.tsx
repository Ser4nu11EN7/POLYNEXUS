import React from 'react';
import { Card } from '../Card';
import { Activity } from 'lucide-react';

export const PulseDiagnostics: React.FC = () => {
  return (
    <Card variant="brackets" className="min-h-[280px] flex flex-col gap-4">
      {/* Header */}
      <div className="flex justify-between items-center border-b border-gray-100 pb-2">
        <h4 className="text-black text-sm font-bold tracking-widest uppercase">脉冲诊断</h4>
        <Activity className="text-black" size={18} />
      </div>

      {/* Stats Row */}
      <div className="flex items-center gap-4">
        <div className="flex flex-col">
          <span className="text-[10px] text-gray-500 uppercase tracking-wider">频率</span>
          <span className="text-xl font-bold text-black font-mono">400 Hz</span>
        </div>
        <div className="h-8 w-[1px] bg-gray-200"></div>
        <div className="flex flex-col">
          <span className="text-[10px] text-gray-500 uppercase tracking-wider">稳定性</span>
          <span className="text-xl font-bold text-black font-mono">99.9%</span>
        </div>
      </div>

      {/* Line Chart */}
      <div className="flex-1 border border-gray-100 bg-gray-50 p-2 flex items-center justify-center relative overflow-hidden">
        <svg className="w-full h-full" preserveAspectRatio="none" viewBox="0 0 300 100">
          {/* Grid Lines */}
          <line stroke="#e5e5e5" strokeWidth="1" x1="0" x2="300" y1="25" y2="25"></line>
          <line stroke="#e5e5e5" strokeWidth="1" x1="0" x2="300" y1="50" y2="50"></line>
          <line stroke="#e5e5e5" strokeWidth="1" x1="0" x2="300" y1="75" y2="75"></line>
          
          {/* Signal Path */}
          <path 
            d="M0 50 L40 50 L60 20 L80 80 L100 50 L140 50 L160 30 L180 70 L200 50 L240 50 L260 10 L280 90 L300 50" 
            fill="none" 
            stroke="#000000" 
            strokeLinecap="square" 
            strokeLinejoin="miter" 
            strokeWidth="1.5" 
            vectorEffect="non-scaling-stroke"
          ></path>
        </svg>
      </div>
    </Card>
  );
};