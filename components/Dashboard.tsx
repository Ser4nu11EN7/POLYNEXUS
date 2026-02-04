import React from 'react';
import { Card } from './Card';
import { SystemUptime } from './widgets/SystemUptime';
import { CoreUnit } from './widgets/CoreUnit';
import { NetworkTraffic } from './widgets/NetworkTraffic';
import { PulseDiagnostics } from './widgets/PulseDiagnostics';
import { ActiveNodes } from './widgets/ActiveNodes';

export const Dashboard: React.FC = () => {
  return (
    <div className="w-full flex flex-col gap-6">
      
      {/* Top Row: System Stats & Core Visual */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* System Uptime (Large) */}
        <div className="lg:col-span-8">
          <SystemUptime />
        </div>
        
        {/* Core Unit (Visual) */}
        <div className="lg:col-span-4 h-[300px] lg:h-auto">
           <CoreUnit />
        </div>
      </div>

      {/* Bottom Row: Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <NetworkTraffic />
        <PulseDiagnostics />
        <ActiveNodes />
      </div>

      {/* Footer Info Line */}
      <div className="flex flex-col md:flex-row justify-between items-center border-t border-black/10 pt-6 pb-2 text-xs text-gray-500 font-mono">
        <div className="flex gap-6 uppercase tracking-wider">
          <span>状态: <span className="text-green-600 font-bold">在线</span></span>
          <span>加密: <span className="text-black font-bold">AES-256</span></span>
        </div>
        <div className="mt-4 md:mt-0 flex items-center gap-2">
          <span className="w-2 h-2 bg-black animate-pulse rounded-full"></span>
          <span>会话 ID: 0x93FA8421 // 已连接</span>
        </div>
      </div>
    </div>
  );
};
