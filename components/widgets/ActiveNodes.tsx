import React from 'react';
import { Card } from '../Card';

export const ActiveNodes: React.FC = () => {
  const nodes = [
    { name: 'ALPHA_01', region: 'us-east-1a', latency: '12ms', status: 'optimal' },
    { name: 'BETA_04', region: 'eu-west-2b', latency: '45ms', status: 'optimal' },
    { name: 'GAMMA_09', region: 'ap-northeast-1', latency: '120ms', status: 'warning' },
  ];

  return (
    <Card variant="corners" className="min-h-[280px] flex flex-col gap-4">
      {/* Header */}
      <div className="flex justify-between items-center mb-2 border-b border-gray-100 pb-2">
        <h4 className="text-black text-sm font-bold tracking-widest uppercase">活跃节点</h4>
        <div className="flex gap-1">
          <div className="w-1.5 h-1.5 bg-black rounded-full"></div>
          <div className="w-1.5 h-1.5 bg-gray-300 rounded-full"></div>
          <div className="w-1.5 h-1.5 bg-gray-300 rounded-full"></div>
        </div>
      </div>

      {/* List */}
      <div className="flex flex-col gap-3">
        {nodes.map((node, index) => (
          <div 
            key={index} 
            className="flex items-center justify-between p-3 bg-white border border-gray-200 rounded-sm hover:border-black transition-all group/node shadow-sm cursor-pointer"
          >
            <div className="flex items-center gap-3">
              <div className={`w-2 h-2 rounded-full border ${node.status === 'optimal' ? 'bg-green-500 border-green-600' : 'bg-yellow-500 border-yellow-600'}`}></div>
              <div className="flex flex-col">
                <span className="text-sm font-bold text-black font-mono">{node.name}</span>
                <span className="text-[10px] text-gray-500 font-mono">{node.region}</span>
              </div>
            </div>
            <span className="text-xs font-mono text-black font-bold">{node.latency}</span>
          </div>
        ))}
      </div>
    </Card>
  );
};