import React, { useState, useEffect } from 'react';
import { Card } from '../Card';

export const SystemUptime: React.FC = () => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', { 
      hour12: false, 
      hour: '2-digit', 
      minute: '2-digit', 
      second: '2-digit' 
    });
  };

  return (
    <Card className="flex flex-col justify-between" variant="corners">
      <div className="absolute inset-0 schematic-bg opacity-30 pointer-events-none"></div>
      {/* Crosshairs */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[1px] bg-gray-100"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[80%] w-[1px] bg-gray-100"></div>

      {/* Header */}
      <div className="flex justify-between items-start z-10 relative">
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 bg-black rounded-full animate-pulse"></span>
            <h3 className="text-gray-500 text-xs font-mono tracking-widest uppercase">系统运行时间</h3>
          </div>
          <div className="flex gap-2 items-baseline mt-2">
            <span className="text-6xl lg:text-8xl font-bold tracking-tighter text-black tabular-nums font-mono">
              {formatTime(time)}
            </span>
          </div>
        </div>
        <div className="flex flex-col items-end gap-1">
          <div className="px-2 py-1 bg-white border border-black rounded-sm text-black text-xs font-bold uppercase tracking-wider shadow-sm">
            运行中
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="mt-8 z-10 relative">
        <div className="flex justify-between text-xs text-black font-mono mb-2 uppercase tracking-tight">
          <span>核心处理单元</span>
          <span className="font-bold">负载: 34%</span>
        </div>
        
        {/* CPU Bar */}
        <div className="w-full bg-gray-100 h-2 rounded-sm overflow-hidden border border-gray-200">
          <div 
            className="h-full border-r border-black" 
            style={{ 
              width: '34%', 
              backgroundImage: `url("data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNCIgaGVpZ2h0PSI0IiB2aWV3Qm94PSIwIDAgNCA0IiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPjxwYXRoIGQ9Ik0tMSAxbDIgLTJNMCA0bDQgLTRNMyA1bDIgLTIiIHN0cm9rZT0iIzAwMDAwMCIgc3Ryb2tlLXdpZHRoPSIxIi8+PC9zdmc+")`,
              opacity: 0.8
            }}
          ></div>
        </div>

        {/* Details Footer */}
        <div className="flex justify-between mt-4 pt-4 border-t border-gray-100 border-dashed">
          <div className="flex gap-8">
            <div className="flex flex-col">
              <span className="text-gray-400 text-[10px] uppercase tracking-wider">温度</span>
              <span className="text-black font-mono font-bold">42°C</span>
            </div>
            <div className="flex flex-col">
              <span className="text-gray-400 text-[10px] uppercase tracking-wider">风扇</span>
              <span className="text-black font-mono font-bold">1200 RPM</span>
            </div>
          </div>
          <div className="text-right">
            <span className="text-black text-xs font-mono font-bold border-b border-black">最佳状态</span>
          </div>
        </div>
      </div>
    </Card>
  );
};