import { useCallback, useEffect, useMemo, useState } from "react";

type WalletStatus = "idle" | "connecting" | "connected" | "error";

const getEthereum = () => {
  if (typeof window === "undefined") return undefined;
  return (window as any).ethereum as
    | {
        isMetaMask?: boolean;
        request?: (args: { method: string; params?: unknown[] }) => Promise<any>;
        on?: (event: string, handler: (...args: any[]) => void) => void;
        removeListener?: (event: string, handler: (...args: any[]) => void) => void;
      }
    | undefined;
};

export const useWallet = () => {
  const [address, setAddress] = useState<string | null>(null);
  const [status, setStatus] = useState<WalletStatus>("idle");
  const [error, setError] = useState<string | null>(null);

  const ethereum = useMemo(() => getEthereum(), []);

  const connect = useCallback(async () => {
    if (!ethereum?.request) {
      setStatus("error");
      setError("未检测到钱包插件");
      return;
    }
    setStatus("connecting");
    setError(null);
    try {
      const accounts = await ethereum.request({ method: "eth_requestAccounts" });
      const next = Array.isArray(accounts) ? accounts[0] : null;
      setAddress(next ?? null);
      setStatus(next ? "connected" : "idle");
    } catch (err: any) {
      const message = err?.message || "连接失败";
      const code = err?.code;
      const rejected =
        code === 4001 ||
        /user rejected|request rejected|用户拒绝|已取消/i.test(message);

      if (rejected) {
        setStatus("idle");
        setError(null);
        return;
      }

      setStatus("error");
      setError(message);
    }
  }, [ethereum]);

  const disconnect = useCallback(() => {
    setAddress(null);
    setStatus("idle");
  }, []);

  useEffect(() => {
    if (!ethereum?.request) return;
    ethereum
      .request({ method: "eth_accounts" })
      .then((accounts) => {
        const next = Array.isArray(accounts) ? accounts[0] : null;
        if (next) {
          setAddress(next);
          setStatus("connected");
        }
      })
      .catch(() => undefined);
  }, [ethereum]);

  useEffect(() => {
    if (!ethereum?.on) return;
    const handleAccounts = (accounts: string[]) => {
      const next = accounts?.[0] ?? null;
      setAddress(next);
      setStatus(next ? "connected" : "idle");
    };
    ethereum.on("accountsChanged", handleAccounts);
    return () => {
      ethereum.removeListener?.("accountsChanged", handleAccounts);
    };
  }, [ethereum]);

  return {
    address,
    status,
    error,
    connect,
    disconnect,
    hasProvider: Boolean(ethereum),
  };
};
