export const readJson = <T>(key: string, fallback: T): T => {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
};

export const writeJson = (key: string, value: unknown) => {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore write failures (private mode, quota, etc.)
  }
};

const normalizeUser = (userId?: string | null) =>
  userId ? userId.toLowerCase() : "guest";

export const readUserJson = <T>(
  userId: string | null | undefined,
  key: string,
  fallback: T
): T => {
  return readJson(`polynexus:${normalizeUser(userId)}:${key}`, fallback);
};

export const writeUserJson = (
  userId: string | null | undefined,
  key: string,
  value: unknown
) => {
  return writeJson(`polynexus:${normalizeUser(userId)}:${key}`, value);
};
