import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Card } from './Card';
import { Filter, RefreshCw, ChevronDown, ExternalLink, Star } from 'lucide-react';
import { DetailPanel } from './DetailPanel';
import { buildMarketUrl, getWhaleTrades, WhaleTrade } from '../lib/polymarket';
import { formatPrice, formatTime, formatUsd, shortenId } from '../lib/format';
import { readUserJson, writeUserJson } from '../lib/storage';

interface WhaleTrackerProps {
  walletAddress?: string | null;
}

export const WhaleTracker: React.FC<WhaleTrackerProps> = ({ walletAddress }) => {
  const [selectedTx, setSelectedTx] = useState<any>(null);
  const [trades, setTrades] = useState<WhaleTrade[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState<number | null>(null);
  const [refreshTick, setRefreshTick] = useState(0);

  type WhaleFilters = {
    minUsd: number;
    timeRange: number;
    side: 'ALL' | 'BUY' | 'SELL';
    autoRefresh: boolean;
  };

  const [filters, setFilters] = useState<WhaleFilters>(() =>
    readUserJson(walletAddress, 'whale-filters', {
      minUsd: 1000,
      timeRange: 1,
      side: 'ALL' as 'ALL' | 'BUY' | 'SELL',
      autoRefresh: true,
    })
  );

  useEffect(() => {
    setFilters(
      readUserJson(walletAddress, 'whale-filters', {
        minUsd: 1000,
        timeRange: 1,
        side: 'ALL' as 'ALL' | 'BUY' | 'SELL',
        autoRefresh: true,
      })
    );
  }, [walletAddress]);

  useEffect(() => {
    writeUserJson(walletAddress, 'whale-filters', filters);
  }, [walletAddress, filters]);

  const [favoriteWallets, setFavoriteWallets] = useState<string[]>(() =>
    readUserJson(walletAddress, 'favorite-wallets', [])
  );
  const [smartWallets, setSmartWallets] = useState<string[]>(() =>
    readUserJson(walletAddress, 'smart-wallets', [])
  );

  useEffect(() => {
    setFavoriteWallets(readUserJson(walletAddress, 'favorite-wallets', []));
    setSmartWallets(readUserJson(walletAddress, 'smart-wallets', []));
  }, [walletAddress]);

  useEffect(() => {
    writeUserJson(walletAddress, 'favorite-wallets', favoriteWallets);
  }, [walletAddress, favoriteWallets]);

  useEffect(() => {
    writeUserJson(walletAddress, 'smart-wallets', smartWallets);
  }, [walletAddress, smartWallets]);

  const toggleItem = (list: string[], value?: string) => {
    if (!value) return list;
    const key = value.toLowerCase();
    if (list.includes(key)) {
      return list.filter((item) => item !== key);
    }
    return [...list, key];
  };

  const loadTrades = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getWhaleTrades({ minUsd: filters.minUsd, limit: 80 });
      setTrades(data);
      setLastUpdated(Date.now());
    } catch (err: any) {
      setError(err?.message || '数据获取失败');
    } finally {
      setLoading(false);
    }
  }, [filters.minUsd]);

  useEffect(() => {
    loadTrades();
  }, [loadTrades, refreshTick]);

  useEffect(() => {
    if (!filters.autoRefresh) return;
    const id = setInterval(() => setRefreshTick((tick) => tick + 1), 30000);
    return () => clearInterval(id);
  }, [filters.autoRefresh]);

  const rows = useMemo(() => {
    return trades.map((trade) => ({
      id: trade.id,
      timestamp: trade.timestamp,
      time: formatTime(trade.timestamp),
      market: trade.title,
      side: trade.side === 'SELL' ? 'Sell' : 'Buy',
      amount: formatUsd(trade.amountUsd),
      price: formatPrice(trade.price),
      wallet: shortenId(trade.wallet),
      walletFull: trade.wallet,
      transactionHash: trade.transactionHash,
      outcome: trade.outcome,
      marketUrl: buildMarketUrl(trade.slug, trade.eventSlug),
    }));
  }, [trades]);

  const filteredRows = useMemo(() => {
    const since = Date.now() - filters.timeRange * 60 * 60 * 1000;
    return rows
      .filter((row) => row.timestamp >= since)
      .filter((row) => (filters.side === 'ALL' ? true : row.side.toUpperCase() === filters.side))
      .sort((a, b) => b.timestamp - a.timestamp);
  }, [rows, filters]);

  const cycleOption = <T,>(list: T[], current: T) => {
    const index = list.indexOf(current);
    if (index === -1) return list[0];
    return list[(index + 1) % list.length];
  };

  const sideLabel =
    filters.side === 'ALL' ? '全部' : filters.side === 'BUY' ? '买入' : '卖出';

  return (
    <div className="flex flex-col gap-6 h-full w-full min-w-0">
      {/* Top Controls */}
      <Card variant="brackets" className="p-4 w-full" noPadding>
        <div className="flex flex-col md:flex-row justify-between items-center p-4 gap-4">
            <div className="flex items-center gap-4">
                <div className="flex flex-col">
                    <span className="text-[10px] text-gray-500 font-mono uppercase tracking-wider">实时监控</span>
                    <div className="flex items-center gap-2">
                        <div className={`w-2 h-2 rounded-full ${error ? 'bg-red-500' : 'bg-green-500'} ${!error ? 'animate-pulse' : ''}`}></div>
                        <span className="font-bold text-sm">{error ? 'API 连接异常' : '已连接 POLYMARKET DATA'}</span>
                    </div>
                </div>
                <div className="h-8 w-[1px] bg-gray-200 hidden md:block"></div>
                    <div className="text-xs text-gray-400 font-mono hidden md:block">
                    最后更新: <span className="text-black font-bold">{lastUpdated ? formatTime(lastUpdated) : '—'}</span>
                </div>
            </div>

            <div className="flex items-center gap-2 w-full md:w-auto overflow-x-auto">
                 {/* Filter Dropdowns */}
                 <div className="relative group">
                    <button
                      onClick={() =>
                        setFilters((prev) => ({
                          ...prev,
                          minUsd: cycleOption([1000, 5000, 10000], prev.minUsd),
                        }))
                      }
                      className="blueprint-btn px-3 py-1.5 rounded-sm flex items-center gap-2 text-xs font-mono"
                    >
                        <Filter size={12} />
                        <span>金额: &gt;${filters.minUsd / 1000}k</span>
                        <ChevronDown size={12} />
                    </button>
                 </div>
                 <div className="relative group">
                    <button
                      onClick={() =>
                        setFilters((prev) => ({
                          ...prev,
                          timeRange: cycleOption([1, 6, 24], prev.timeRange),
                        }))
                      }
                      className="blueprint-btn px-3 py-1.5 rounded-sm flex items-center gap-2 text-xs font-mono"
                    >
                        <span>时间: {filters.timeRange}H</span>
                        <ChevronDown size={12} />
                    </button>
                 </div>
                 <div className="relative group">
                    <button
                      onClick={() =>
                        setFilters((prev) => ({
                          ...prev,
                          side: cycleOption(['ALL', 'BUY', 'SELL'], prev.side),
                        }))
                      }
                      className="blueprint-btn px-3 py-1.5 rounded-sm flex items-center gap-2 text-xs font-mono"
                    >
                        <span>方向: {sideLabel}</span>
                        <ChevronDown size={12} />
                    </button>
                 </div>

                 <div className="h-4 w-[1px] bg-gray-300 mx-2"></div>

                 <button
                    onClick={() => setRefreshTick((tick) => tick + 1)}
                    className="p-2 hover:bg-gray-100 rounded-sm transition-colors border border-transparent hover:border-gray-200"
                    title="刷新"
                 >
                    <RefreshCw size={14} className={loading ? 'animate-spin' : ''} />
                 </button>
                 <div className="flex items-center gap-2 ml-2">
                    <span className="text-[10px] font-bold uppercase">自动刷新</span>
                    <div
                      onClick={() =>
                        setFilters((prev) => ({ ...prev, autoRefresh: !prev.autoRefresh }))
                      }
                      className={`w-8 h-4 rounded-full relative cursor-pointer border border-black ${
                        filters.autoRefresh ? 'bg-black' : 'bg-white'
                      }`}
                    >
                        <div
                          className={`absolute top-[2px] w-3 h-3 rounded-full transition-all ${
                            filters.autoRefresh ? 'right-[2px] bg-white' : 'left-[2px] bg-black'
                          }`}
                        ></div>
                    </div>
                 </div>
            </div>
        </div>
      </Card>

      {error && (
        <div className="text-xs text-red-500 font-mono uppercase tracking-widest">
          {error}
        </div>
      )}

      {/* Main List */}
      <Card variant="corners" className="flex-1 overflow-hidden flex flex-col w-full" noPadding>
        {/* Table Header */}
        <div className="grid grid-cols-12 gap-4 p-4 border-b border-black text-[10px] uppercase font-mono tracking-widest text-gray-500 bg-gray-50 sticky top-0 z-10">
            <div className="col-span-2 md:col-span-1">时间</div>
            <div className="col-span-4 md:col-span-4">市场</div>
            <div className="col-span-2 md:col-span-1">方向</div>
            <div className="col-span-2 md:col-span-2 text-right">金额 (USD)</div>
            <div className="hidden md:block md:col-span-1 text-right">价格</div>
            <div className="hidden md:block md:col-span-2">大户钱包</div>
            <div className="col-span-2 md:col-span-1 text-center">操作</div>
        </div>

        {/* Table Body */}
        <div className="overflow-y-scroll scrollbar-stable flex-1">
            {loading && rows.length === 0 && (
                <div className="p-6 text-center text-xs text-gray-400 font-mono uppercase tracking-widest">
                  正在加载大额交易...
                </div>
            )}

            {!loading && filteredRows.length === 0 && (
                <div className="p-6 text-center text-xs text-gray-400 font-mono uppercase tracking-widest">
                  暂无符合条件的交易
                </div>
            )}

            {filteredRows.map((tx) => {
                const walletKey = tx.walletFull?.toLowerCase?.() || '';
                const isFavorite = walletKey && favoriteWallets.includes(walletKey);
                const isSmart = walletKey && smartWallets.includes(walletKey);
                return (
                <div 
                    key={tx.id} 
                    className="grid grid-cols-12 gap-4 p-4 border-b border-gray-100 items-center hover:bg-gray-50 transition-colors group text-sm font-mono relative"
                >
                    {/* Hover Indicator */}
                    <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-black opacity-0 group-hover:opacity-100 transition-opacity"></div>

                    <div className="col-span-2 md:col-span-1 text-gray-500 text-xs">{tx.time}</div>
                    <div className="col-span-4 md:col-span-4 font-bold font-display truncate pr-4 text-black">{tx.market}</div>
                    <div className="col-span-2 md:col-span-1">
                        <span className={`px-2 py-0.5 rounded-sm text-[10px] font-bold uppercase tracking-wider border ${tx.side === 'Buy' ? 'bg-green-50 text-green-700 border-green-200' : 'bg-red-50 text-red-700 border-red-200'}`}>
                            {tx.side === 'Buy' ? '买入' : '卖出'}
                        </span>
                    </div>
                    <div className="col-span-2 md:col-span-2 text-right font-bold">{tx.amount}</div>
                    <div className="hidden md:block md:col-span-1 text-right text-gray-600">{tx.price}</div>
                    <div className="hidden md:block md:col-span-2 text-xs text-gray-400 flex items-center gap-1">
                        {tx.wallet}
                        <ExternalLink size={10} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                        {isSmart && (
                          <span className="ml-1 px-1 py-0.5 text-[9px] font-bold uppercase border border-black text-black">
                            Smart
                          </span>
                        )}
                        {isFavorite && <Star size={10} className="text-black" />}
                    </div>
                    <div className="col-span-2 md:col-span-1 text-center">
                        <button 
                            onClick={() => setSelectedTx(tx)}
                            className="text-[10px] underline hover:text-black hover:font-bold transition-all"
                        >
                            详情
                        </button>
                    </div>
                </div>
            )})}
            
            {!loading && filteredRows.length > 0 && (
              <div className="p-4 text-center">
                  <div className="text-[10px] text-gray-400 animate-pulse uppercase tracking-widest">等待新交易...</div>
              </div>
            )}
        </div>
      </Card>

      <DetailPanel 
        isOpen={!!selectedTx} 
        onClose={() => setSelectedTx(null)} 
        data={selectedTx}
        type="transaction"
        actions={
          selectedTx
            ? [
                {
                  id: 'fav-wallet',
                  label: '关注钱包',
                  activeLabel: '已关注',
                  active:
                    !!selectedTx.walletFull &&
                    favoriteWallets.includes(selectedTx.walletFull.toLowerCase()),
                  onClick: () =>
                    setFavoriteWallets((prev) =>
                      toggleItem(prev, selectedTx.walletFull)
                    ),
                },
                {
                  id: 'smart-wallet',
                  label: '标记聪明钱',
                  activeLabel: '已标记',
                  active:
                    !!selectedTx.walletFull &&
                    smartWallets.includes(selectedTx.walletFull.toLowerCase()),
                  onClick: () =>
                    setSmartWallets((prev) =>
                      toggleItem(prev, selectedTx.walletFull)
                    ),
                },
              ]
            : undefined
        }
      />
    </div>
  );
};
