import React from 'react';
import { 
  Radar, 
  Target, 
  Settings
} from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeTab, onTabChange }) => {
  const menuItems = [
    { id: 'tracker', label: '大户追踪', icon: Target },
    { id: 'radar', label: '情绪雷达', icon: Radar },
  ];

  return (
    <aside className="w-20 lg:w-64 flex-shrink-0 z-20 flex flex-col justify-between bg-white/90 backdrop-blur-md border-r border-black/10 shadow-[4px_0_24px_rgba(0,0,0,0.02)] h-full relative transition-all duration-300">
      <div className="absolute top-0 right-[-1px] h-32 w-[1px] bg-black"></div>
      
      <div className="flex flex-col gap-8 p-4">
        {/* Brand */}
        <div className="flex items-center gap-3 px-2">
          <div className="w-8 h-8 rounded-sm bg-black text-white flex items-center justify-center border border-black shadow-sm">
            <Target size={20} />
          </div>
          <div className="hidden lg:flex flex-col">
            <h1 className="text-black text-lg font-bold tracking-widest leading-none font-display">POLYNEXUS</h1>
            <span className="text-[10px] text-gray-500 tracking-[0.2em] font-mono">市场监控.V1</span>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex flex-col gap-2">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => onTabChange(item.id)}
              className={`flex items-center gap-4 px-3 py-3 rounded-sm group transition-all border-l-2 text-left
                ${activeTab === item.id 
                  ? 'border-black bg-gray-50' 
                  : 'border-transparent hover:bg-gray-50 hover:border-black/20'}`}
            >
              <item.icon 
                size={20} 
                className={`transition-transform duration-300 ${activeTab === item.id ? 'text-black scale-110' : 'text-gray-400 group-hover:text-black'}`} 
              />
              <span className={`hidden lg:block text-sm tracking-wide ${activeTab === item.id ? 'font-bold text-black' : 'font-medium text-gray-500 group-hover:text-black'}`}>
                {item.label}
              </span>
            </button>
          ))}
        </nav>
      </div>

      {/* Footer */}
      <div className="p-4 flex flex-col gap-4">
        <div className="h-[1px] w-full bg-gray-200"></div>
        <button className="flex items-center gap-4 px-3 py-2 rounded-sm hover:bg-gray-50 group transition-colors">
          <Settings size={20} className="text-gray-400 group-hover:text-black" />
          <span className="hidden lg:block text-sm font-medium tracking-wide text-gray-500 group-hover:text-black">设置</span>
        </button>
        <div className="hidden lg:flex items-center justify-between px-3 bg-gray-50 py-1 border border-gray-100 rounded-sm">
          <span className="text-[10px] text-gray-500 font-mono">POLY.API.CONNECTED</span>
          <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></div>
        </div>
      </div>
    </aside>
  );
};
