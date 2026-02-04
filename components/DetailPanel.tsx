import React, { useState } from 'react';
import { X, ExternalLink, DollarSign } from 'lucide-react';
import { Card } from './Card';

interface DetailPanelProps {
  isOpen: boolean;
  onClose: () => void;
  data: any;
  type: 'transaction' | 'market';
  actions?: Array<{
    id: string;
    label: string;
    activeLabel?: string;
    active?: boolean;
    onClick: () => void;
  }>;
}

export const DetailPanel: React.FC<DetailPanelProps> = ({ isOpen, onClose, data, type, actions }) => {
  if (!isOpen || !data) return null;
  const [copied, setCopied] = useState<string | null>(null);

  const handleCopy = async (value?: string, key?: string) => {
    if (!value) return;
    try {
      await navigator.clipboard.writeText(value);
      setCopied(key || value);
      setTimeout(() => setCopied(null), 1500);
    } catch {
      setCopied(null);
    }
  };

  const marketUrl = data.marketUrl || 'https://polymarket.com';

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-white/20 backdrop-blur-sm transition-opacity" 
        onClick={onClose}
      ></div>

      {/* Panel */}
      <div className="w-full max-w-md bg-white border-l border-black shadow-2xl relative flex flex-col h-full animate-slide-in-right">
        {/* Header */}
        <div className="p-6 border-b border-gray-100 flex justify-between items-start bg-white z-10">
            <div>
                <span className="text-[10px] font-mono text-gray-400 uppercase tracking-widest block mb-1">
                    {type === 'transaction' ? '交易详情' : '市场详情'}
                </span>
                <h3 className="text-xl font-bold font-display leading-tight">{data.name || data.market}</h3>
            </div>
            <button 
                onClick={onClose}
                className="w-8 h-8 flex items-center justify-center border border-transparent hover:border-black rounded-sm transition-all"
            >
                <X size={20} />
            </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-6 relative">
            <div className="absolute inset-0 circuit-bg opacity-10 pointer-events-none"></div>

            {/* Key Metric */}
            <Card variant="brackets" className="bg-gray-50 flex items-center justify-between p-4">
                <div className="flex flex-col">
                    <span className="text-xs text-gray-500 font-mono uppercase">
                        {type === 'transaction' ? '交易金额' : '当前价格'}
                    </span>
                    <span className="text-2xl font-bold font-mono text-black">
                        {type === 'transaction' ? data.amount : data.price}
                    </span>
                </div>
                <div className="w-10 h-10 border border-black rounded-full flex items-center justify-center">
                    <DollarSign size={20} />
                </div>
            </Card>

            {/* Chart Placeholder */}
            <div className="border border-gray-200 p-4 rounded-sm bg-white relative h-48">
                <div className="absolute top-2 left-2 text-[10px] text-gray-400 font-mono">TREND_ANALYSIS</div>
                <div className="flex items-center justify-center h-full w-full">
                     {/* Simplified chart visual */}
                     <svg viewBox="0 0 200 100" className="w-full h-full overflow-visible">
                        <path 
                            d="M0 80 C 40 80, 50 20, 100 50 S 150 90, 200 10" 
                            fill="none" 
                            stroke="black" 
                            strokeWidth="2" 
                        />
                        <path 
                            d="M0 80 C 40 80, 50 20, 100 50 S 150 90, 200 10 V 100 H 0 Z" 
                            fill="url(#gradient)" 
                            opacity="0.1" 
                        />
                        <defs>
                            <linearGradient id="gradient" x1="0%" y1="0%" x2="0%" y2="100%">
                                <stop offset="0%" stopColor="black" />
                                <stop offset="100%" stopColor="white" />
                            </linearGradient>
                        </defs>
                     </svg>
                </div>
            </div>

            {/* Details Grid */}
            <div className="grid grid-cols-2 gap-4 font-mono text-sm">
                <div className="flex flex-col p-3 border border-gray-100 rounded-sm">
                    <span className="text-[10px] text-gray-400 uppercase mb-1">方向</span>
                    <span className={`font-bold ${data.side === 'Buy' ? 'text-green-600' : data.side === 'Sell' ? 'text-red-500' : 'text-black'}`}>
                        {data.side || (data.change?.startsWith('+') ? 'UP' : 'DOWN')}
                    </span>
                </div>
                <div className="flex flex-col p-3 border border-gray-100 rounded-sm">
                    <span className="text-[10px] text-gray-400 uppercase mb-1">时间</span>
                    <span>{data.time || '刚刚'}</span>
                </div>
                {type === 'transaction' && (
                    <div className="col-span-2 flex flex-col p-3 border border-gray-100 rounded-sm">
                        <span className="text-[10px] text-gray-400 uppercase mb-1">钱包地址</span>
                        <div className="flex items-center justify-between">
                            <span className="text-xs break-all pr-2">{data.walletFull || '0x71C...9A23'}</span>
                            <button
                              onClick={() => handleCopy(data.walletFull, 'wallet')}
                              className="text-[10px] underline"
                            >
                              {copied === 'wallet' ? '已复制' : '复制'}
                            </button>
                        </div>
                    </div>
                )}
                {type === 'transaction' && data.outcome && (
                  <div className="col-span-2 flex flex-col p-3 border border-gray-100 rounded-sm">
                    <span className="text-[10px] text-gray-400 uppercase mb-1">押注选项</span>
                    <span className="text-xs font-bold">{data.outcome}</span>
                  </div>
                )}
                {type === 'market' && (
                     <>
                        <div className="flex flex-col p-3 border border-gray-100 rounded-sm">
                            <span className="text-[10px] text-gray-400 uppercase mb-1">24H 变化</span>
                            <span className={data.change?.startsWith('+') || data.change >= 0 ? 'text-green-600' : 'text-red-500'}>
                              {data.change || data.changeLabel}
                            </span>
                        </div>
                        <div className="flex flex-col p-3 border border-gray-100 rounded-sm">
                            <span className="text-[10px] text-gray-400 uppercase mb-1">成交量</span>
                            <span>{data.volume24h ? `$${(data.volume24h / 1_000_000).toFixed(2)}M` : '$0.00'}</span>
                        </div>
                     </>
                )}
                {type === 'transaction' && data.transactionHash && (
                  <div className="col-span-2 flex flex-col p-3 border border-gray-100 rounded-sm">
                    <span className="text-[10px] text-gray-400 uppercase mb-1">交易哈希</span>
                    <div className="flex items-center justify-between">
                      <span className="text-xs break-all pr-2">{data.transactionHash}</span>
                      <button
                        onClick={() => handleCopy(data.transactionHash, 'hash')}
                        className="text-[10px] underline"
                      >
                        {copied === 'hash' ? '已复制' : '复制'}
                      </button>
                    </div>
                  </div>
                )}
            </div>
        </div>

        {/* Footer Actions */}
        <div className="p-6 border-t border-gray-100 bg-gray-50 mt-auto">
            {actions && actions.length > 0 && (
              <div className="flex flex-wrap gap-2 mb-4">
                {actions.map((action) => (
                  <button
                    key={action.id}
                    onClick={action.onClick}
                    className={`px-3 py-2 text-[10px] font-mono uppercase tracking-widest border rounded-sm transition-colors ${
                      action.active
                        ? 'border-black bg-black text-white'
                        : 'border-gray-300 bg-white text-black hover:border-black'
                    }`}
                  >
                    {action.active && action.activeLabel ? action.activeLabel : action.label}
                  </button>
                ))}
              </div>
            )}
            <a
              href={marketUrl}
              target="_blank"
              rel="noreferrer"
              className="w-full bg-black text-white py-3 font-mono text-sm uppercase tracking-widest hover:bg-gray-800 transition-colors flex items-center justify-center gap-2"
            >
              <span>在 Polymarket 查看</span>
              <ExternalLink size={14} />
            </a>
        </div>
      </div>
    </div>
  );
};
