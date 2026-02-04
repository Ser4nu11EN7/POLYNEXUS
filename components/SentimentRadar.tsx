import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Card } from './Card';
import { ArrowUpRight, ArrowDownRight, TrendingUp, BarChart3, RefreshCw, Star } from 'lucide-react';
import { DetailPanel } from './DetailPanel';
import { buildMarketUrl, getMarketSummaries, MarketSummary } from '../lib/polymarket';
import { formatChange, formatPrice } from '../lib/format';
import { readUserJson, writeUserJson } from '../lib/storage';

interface SentimentRadarProps {
  walletAddress?: string | null;
}

export const SentimentRadar: React.FC<SentimentRadarProps> = ({ walletAddress }) => {
    const [selectedMarket, setSelectedMarket] = useState<any>(null);
    const [markets, setMarkets] = useState<MarketSummary[]>([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [lastUpdated, setLastUpdated] = useState<number | null>(null);

    const [mode, setMode] = useState(() =>
      readUserJson(walletAddress, 'radar-mode', 'gainers' as 'gainers' | 'losers' | 'volatility')
    );

    useEffect(() => {
      setMode(readUserJson(walletAddress, 'radar-mode', 'gainers' as 'gainers' | 'losers' | 'volatility'));
    }, [walletAddress]);

    useEffect(() => {
      writeUserJson(walletAddress, 'radar-mode', mode);
    }, [walletAddress, mode]);

    const [favoriteMarkets, setFavoriteMarkets] = useState<string[]>(() =>
      readUserJson(walletAddress, 'favorite-markets', [])
    );

    useEffect(() => {
      setFavoriteMarkets(readUserJson(walletAddress, 'favorite-markets', []));
    }, [walletAddress]);

    useEffect(() => {
      writeUserJson(walletAddress, 'favorite-markets', favoriteMarkets);
    }, [walletAddress, favoriteMarkets]);

    const toggleItem = (list: string[], value?: string) => {
      if (!value) return list;
      if (list.includes(value)) {
        return list.filter((item) => item !== value);
      }
      return [...list, value];
    };

    const loadMarkets = useCallback(async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await getMarketSummaries({ limit: 120, activeOnly: true });
        setMarkets(data);
        setLastUpdated(Date.now());
      } catch (err: any) {
        setError(err?.message || '数据获取失败');
      } finally {
        setLoading(false);
      }
    }, []);

    useEffect(() => {
      loadMarkets();
    }, [loadMarkets]);

    const viewMarkets = useMemo(() => {
      const mapped = markets.map((market) => {
        const changeValue = market.change24h;
        const changeLabel = formatChange(changeValue);
        return {
          id: market.id,
          name: market.question,
          slug: market.slug,
          price: formatPrice(market.price),
          priceNum: market.price,
          change: changeLabel,
          changeValue,
          changeLabel,
          chart: Math.abs(changeValue) < 0.002 ? 'flat' : changeValue >= 0 ? 'up' : 'down',
          volume24h: market.volume24h,
          marketUrl: buildMarketUrl(market.slug),
        };
      });

      const sorted = [...mapped];
      if (mode === 'gainers') {
        sorted.sort((a, b) => b.changeValue - a.changeValue);
      } else if (mode === 'losers') {
        sorted.sort((a, b) => a.changeValue - b.changeValue);
      } else {
        sorted.sort((a, b) => Math.abs(b.changeValue) - Math.abs(a.changeValue));
      }
      return sorted.slice(0, 12);
    }, [markets, mode]);

    return (
        <div className="flex flex-col gap-6 w-full min-w-0">
            {/* Control Header */}
            <div className="flex flex-col md:flex-row justify-between items-end md:items-center gap-4">
                <div>
                    <h3 className="text-lg font-bold font-display uppercase">24H 波动榜</h3>
                    <p className="text-xs text-gray-500 font-mono mt-1">捕捉市场剧烈波动与情绪反转</p>
                    <div className="text-[10px] text-gray-400 font-mono mt-2">
                      最后更新: <span className="text-black font-bold">{lastUpdated ? new Date(lastUpdated).toLocaleTimeString('zh-CN', { hour12: false }) : '—'}</span>
                    </div>
                </div>
                <div className="flex items-center gap-2">
                     <button
                       onClick={() => setMode('gainers')}
                       className={`px-3 py-1.5 text-xs font-mono rounded-sm ${
                         mode === 'gainers' ? 'bg-black text-white' : 'bg-white border border-gray-200 text-black hover:border-black'
                       }`}
                     >
                       涨幅最大
                     </button>
                     <button
                       onClick={() => setMode('losers')}
                       className={`px-3 py-1.5 text-xs font-mono rounded-sm ${
                         mode === 'losers' ? 'bg-black text-white' : 'bg-white border border-gray-200 text-black hover:border-black'
                       }`}
                     >
                       跌幅最大
                     </button>
                     <button
                       onClick={() => setMode('volatility')}
                       className={`px-3 py-1.5 text-xs font-mono rounded-sm ${
                         mode === 'volatility' ? 'bg-black text-white' : 'bg-white border border-gray-200 text-black hover:border-black'
                       }`}
                     >
                       波动最大
                     </button>
                     <button
                       onClick={loadMarkets}
                       className="p-2 border border-gray-200 rounded-sm hover:border-black transition-colors"
                       title="刷新"
                     >
                        <RefreshCw size={14} className={loading ? 'animate-spin' : ''} />
                     </button>
                </div>
            </div>

            {error && (
              <div className="text-xs text-red-500 font-mono uppercase tracking-widest">
                {error}
              </div>
            )}

            {/* Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {loading && viewMarkets.length === 0 && (
                  <div className="col-span-full text-center text-xs text-gray-400 font-mono uppercase tracking-widest py-10">
                    正在加载市场数据...
                  </div>
                )}

                {!loading && viewMarkets.length === 0 && (
                  <div className="col-span-full text-center text-xs text-gray-400 font-mono uppercase tracking-widest py-10">
                    暂无可展示的市场
                  </div>
                )}

                {viewMarkets.map((market) => {
                    const isFavorite = !!market.slug && favoriteMarkets.includes(market.slug);
                    return (
                    <div key={market.id} onClick={() => setSelectedMarket(market)} className="cursor-pointer">
                        <Card variant="corners" className="hover:border-black transition-colors h-full">
                            <div className="flex justify-between items-start mb-4">
                                <div className="p-2 bg-gray-50 border border-gray-100 rounded-sm">
                                    {market.chart === 'up' ? <TrendingUp size={16} /> : <BarChart3 size={16} />}
                                </div>
                                <div className="flex items-center gap-2">
                                  {isFavorite && <Star size={12} className="text-black" />}
                                  <div className={`flex items-center gap-1 text-xs font-bold font-mono px-2 py-1 rounded-sm border ${market.changeValue >= 0 ? 'bg-green-50 text-green-700 border-green-200' : 'bg-red-50 text-red-700 border-red-200'}`}>
                                      {market.changeValue >= 0 ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
                                      {market.changeLabel}
                                  </div>
                                </div>
                            </div>
                            
                            <h4 className="font-bold font-display text-lg mb-2 leading-tight min-h-[3rem]">{market.name}</h4>
                            
                            <div className="flex items-end justify-between border-t border-gray-100 pt-4 mt-2">
                                <div className="flex flex-col">
                                    <span className="text-[10px] text-gray-400 uppercase tracking-wider mb-1">当前价格</span>
                                    <span className="text-2xl font-mono font-bold">{market.price}</span>
                                </div>
                                <div className="flex flex-col items-end">
                                     {/* Mini Visual */}
                                     <div className="flex gap-[2px] items-end h-8">
                                        <div className="w-1 bg-gray-200 h-[40%]"></div>
                                        <div className="w-1 bg-gray-200 h-[60%]"></div>
                                        <div className="w-1 bg-gray-300 h-[30%]"></div>
                                        <div className="w-1 bg-gray-300 h-[80%]"></div>
                                        <div className="w-1 bg-black h-[90%]"></div>
                                     </div>
                                </div>
                            </div>
                        </Card>
                    </div>
                )})}
            </div>

            <DetailPanel 
                isOpen={!!selectedMarket} 
                onClose={() => setSelectedMarket(null)} 
                data={selectedMarket}
                type="market"
                actions={
                  selectedMarket
                    ? [
                        {
                          id: 'fav-market',
                          label: '关注市场',
                          activeLabel: '已关注',
                          active:
                            !!selectedMarket.slug &&
                            favoriteMarkets.includes(selectedMarket.slug),
                          onClick: () =>
                            setFavoriteMarkets((prev) =>
                              toggleItem(prev, selectedMarket.slug)
                            ),
                        },
                      ]
                    : undefined
                }
            />
        </div>
    );
};
