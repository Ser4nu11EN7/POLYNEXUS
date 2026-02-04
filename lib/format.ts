export const formatUsd = (value: number) => {
  if (!Number.isFinite(value)) return "$0";
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: value >= 1000 ? 0 : 2,
  }).format(value);
};

export const formatPrice = (value: number) => {
  if (!Number.isFinite(value)) return "--";
  if (value <= 1) {
    return `${Math.round(value * 100)}¢`;
  }
  return `$${value.toFixed(2)}`;
};

export const formatChange = (value: number) => {
  if (!Number.isFinite(value)) return "--";
  const pct = value * 100;
  const sign = pct >= 0 ? "+" : "";
  return `${sign}${pct.toFixed(1)}%`;
};

export const formatTime = (timestampMs: number) => {
  if (!Number.isFinite(timestampMs)) return "--:--:--";
  return new Date(timestampMs).toLocaleTimeString("zh-CN", {
    hour12: false,
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
};

export const normalizeTimestamp = (value: number) => {
  if (!Number.isFinite(value)) return Date.now();
  return value < 1_000_000_000_000 ? value * 1000 : value;
};

export const shortenId = (value: string, left = 6, right = 4) => {
  if (!value) return "--";
  if (value.length <= left + right + 3) return value;
  return `${value.slice(0, left)}...${value.slice(-right)}`;
};
