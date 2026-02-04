import { normalizeTimestamp } from "./format";

const isDev = import.meta.env?.DEV;
const DATA_API_BASE = "/poly-data";
const GAMMA_API_BASE = "/poly-gamma";
const MARKET_BASE = "https://polymarket.com";

export type WhaleTrade = {
  id: string;
  timestamp: number;
  title: string;
  side: "BUY" | "SELL";
  size: number;
  price: number;
  amountUsd: number;
  wallet: string;
  slug?: string;
  eventSlug?: string;
  outcome?: string;
  transactionHash?: string;
};

export type MarketSummary = {
  id: string;
  slug: string;
  question: string;
  price: number;
  change24h: number;
  volume24h: number;
  icon?: string;
};

const DEFAULT_TIMEOUT = isDev ? 25000 : 12000;

const fetchJson = async <T>(
  url: string,
  timeoutMs = DEFAULT_TIMEOUT,
  retry = true
) => {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetch(url, {
      headers: { "accept": "application/json" },
      signal: controller.signal,
    });
    if (!response.ok) {
      const err = new Error(`Polymarket API error ${response.status}`);
      (err as any).status = response.status;
      throw err;
    }
    return (await response.json()) as T;
  } catch (err: any) {
    const aborted =
      controller.signal.aborted ||
      err?.name === "AbortError" ||
      /aborted|signal/i.test(err?.message || "");

    if (aborted) {
      if (retry) {
        return fetchJson<T>(url, timeoutMs * 2, false);
      }
      throw new Error("请求超时，请稍后重试");
    }
    throw err;
  } finally {
    clearTimeout(timeout);
  }
};

export const buildMarketUrl = (slug?: string, eventSlug?: string) => {
  const target = eventSlug || slug;
  if (!target) return MARKET_BASE;
  return `${MARKET_BASE}/event/${target}`;
};

const joinUrl = (base: string, path: string) => {
  const normalizedBase = base.endsWith("/") ? base.slice(0, -1) : base;
  return `${normalizedBase}${path}`;
};

const buildUrl = (base: string, path: string, params: Record<string, string>) => {
  const qs = new URLSearchParams(params).toString();
  const url = joinUrl(base, path);
  return qs ? `${url}?${qs}` : url;
};

export const getWhaleTrades = async (params: {
  minUsd: number;
  limit?: number;
  offset?: number;
}) => {
  const { minUsd, limit = 80, offset = 0 } = params;
  const url = buildUrl(DATA_API_BASE, "/trades", {
    limit: String(limit),
    offset: String(offset),
    filterType: "CASH",
    filterAmount: String(minUsd),
  });

  const timeout = isDev ? 15000 : DEFAULT_TIMEOUT;
  let data: any[];
  try {
    data = await fetchJson<any[]>(url, timeout, !isDev);
  } catch (err: any) {
    if (err?.status === 413 && limit > 40) {
      return getWhaleTrades({ minUsd, limit: 40, offset });
    }
    throw err;
  }
  return data.map<WhaleTrade>((trade) => {
    const price = Number(trade.price ?? 0);
    const size = Number(trade.size ?? 0);
    const amountUsd = price > 0 ? size * price : size;
    return {
      id: trade.transactionHash || `${trade.asset || "tx"}-${trade.timestamp}`,
      timestamp: normalizeTimestamp(Number(trade.timestamp ?? Date.now())),
      title: trade.title || trade.market || trade.question || "未知市场",
      side: trade.side === "SELL" ? "SELL" : "BUY",
      size,
      price,
      amountUsd,
      wallet: trade.proxyWallet || trade.taker || "--",
      slug: trade.slug,
      eventSlug: trade.eventSlug,
      outcome: trade.outcome,
      transactionHash: trade.transactionHash,
    };
  });
};

export const getMarketSummaries = async (params: {
  limit?: number;
  offset?: number;
  activeOnly?: boolean;
}) => {
  const { limit = 120, offset = 0, activeOnly = true } = params;
  const query: Record<string, string> = {
    limit: String(limit),
    offset: String(offset),
  };
  if (activeOnly) {
    query.active = "true";
    query.closed = "false";
    query.archived = "false";
  }
  const url = buildUrl(GAMMA_API_BASE, "/markets", query);

  const timeout = isDev ? 15000 : DEFAULT_TIMEOUT;
  let data: any[];
  try {
    data = await fetchJson<any[]>(url, timeout, !isDev);
  } catch (err: any) {
    if (err?.status === 413 && limit > 60) {
      return getMarketSummaries({ limit: 60, offset, activeOnly });
    }
    throw err;
  }
  return data
    .filter((market) => {
      if (!activeOnly) return true;
      return Boolean(market.active) && !market.closed && !market.archived;
    })
    .map<MarketSummary>((market) => {
      const price =
        Number(market.lastTradePrice) ||
        Number(market.bestBid) ||
        Number(market.bestAsk) ||
        0;
      return {
        id: String(market.id ?? market.slug ?? market.question),
        slug: market.slug,
        question: market.question || market.title || "未知市场",
        price,
        change24h: Number(market.oneDayPriceChange ?? 0),
        volume24h: Number(market.volume24hr ?? 0),
        icon: market.icon,
      };
    });
};
