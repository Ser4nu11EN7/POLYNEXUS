import React from 'react';
import { Search, Link, Bell } from 'lucide-react';
import { shortenId } from '../lib/format';

interface HeaderProps {
    activeTab?: string;
    wallet?: {
        address: string | null;
        status: 'idle' | 'connecting' | 'connected' | 'error';
        error: string | null;
        connect: () => void;
        disconnect: () => void;
        hasProvider: boolean;
    };
}

export const Header: React.FC<HeaderProps> = ({ activeTab = 'System', wallet }) => {
  const showWallet = false;
  const getTitle = () => {
    switch(activeTab) {
        case 'tracker': return '大户追踪器';
        case 'radar': return '市场情绪雷达';
        default: return '系统概览';
    }
  }

  return (
    <header className="h-20 flex items-center justify-between px-4 md:px-8 border-b border-black/5 bg-white/80 backdrop-blur-sm z-20 flex-shrink-0">
      <div className="flex items-center gap-4">
        <div className="h-6 w-[3px] bg-black"></div>
        <h2 className="text-lg font-bold tracking-[0.2em] text-black uppercase font-display">{getTitle()}</h2>
      </div>

      <div className="flex items-center gap-4 md:gap-6">
        {/* Search Input */}
        <div className="relative group hidden md:block">
          <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
            <Search className="text-gray-400 group-focus-within:text-black transition-colors" size={18} />
          </div>
          <input 
            className="bg-white border border-gray-200 text-black text-sm rounded-sm focus:ring-0 focus:border-black block w-48 lg:w-64 pl-10 p-2 placeholder-gray-400 font-mono transition-all shadow-sm outline-none" 
            placeholder="搜索市场/代币..." 
            type="text"
          />
        </div>

        {showWallet && (
          <>
            <button
              onClick={() => {
                if (!wallet) return;
                if (wallet.address) {
                  wallet.disconnect();
                  return;
                }
                wallet.connect();
              }}
              className="blueprint-btn px-4 md:px-6 py-2 rounded-sm group flex items-center gap-2"
              title={wallet?.address ? '点击断开' : wallet?.hasProvider ? '连接钱包' : '未检测到钱包插件'}
            >
              <Link size={16} />
              <span className="text-xs font-bold tracking-wider uppercase hidden sm:block">
                {wallet?.address
                  ? shortenId(wallet.address)
                  : wallet?.status === 'connecting'
                  ? '连接中...'
                  : '连接钱包'}
              </span>
            </button>

            {wallet?.status === 'error' && (
              <div className="hidden lg:block text-[10px] text-red-500 font-mono uppercase tracking-widest">
                {wallet.error || '连接失败'}
              </div>
            )}
          </>
        )}

        {/* Notification */}
        <div className="w-10 h-10 rounded-sm border border-gray-200 bg-white hover:border-black flex items-center justify-center transition-colors cursor-pointer relative">
          <Bell className="text-gray-400 hover:text-black" size={20} />
          <div className="absolute top-2 right-2 w-1.5 h-1.5 bg-black rounded-full"></div>
        </div>
      </div>
    </header>
  );
};
