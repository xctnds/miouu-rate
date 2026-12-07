import { useEffect, useRef, useState } from "react";
import { SUPPORTED_CURRENCIES, type CurrencyCode } from "../constants/currencies";

export type RateStatusState = "loading" | "ready" | "error";

export interface RateStatus {
  state: RateStatusState;
  text: string;
}

export interface ActiveRate {
  from: CurrencyCode;
  to: CurrencyCode;
  rate: number;
  date: string;
}

export type RatePhase = "loading" | "ready" | "error" | "unsupported";

interface CachedRate {
  rate: number;
  date: string;
}

const rateCache = new Map<string, CachedRate>();

export function useExchangeRate(
  from: CurrencyCode,
  to: CurrencyCode
): {
  activeRate: ActiveRate | null;
  status: RateStatus;
  phase: RatePhase;
} {
  const isInitialMountRef = useRef(true);
  const requestIdRef = useRef(0);

  const [state, setState] = useState<{
    activeRate: ActiveRate | null;
    status: RateStatus;
    phase: RatePhase;
  }>(() => ({
    activeRate: null,
    status: { state: "loading", text: "正在查询汇率" },
    phase: "loading"
  }));

  useEffect(() => {
    const currentRequestId = ++requestIdRef.current;

    if (!SUPPORTED_CURRENCIES.has(from) || !SUPPORTED_CURRENCIES.has(to)) {
      setState({
        activeRate: null,
        status: { state: "error", text: "币种暂不支持" },
        phase: "unsupported"
      });
      return;
    }

    if (from === to) {
      setState({
        activeRate: { from, to, rate: 1, date: "" },
        status: { state: "ready", text: "同币种，无需换算" },
        phase: "ready"
      });
      return;
    }

    const cacheKey = `${from}/${to}`;
    const cached = rateCache.get(cacheKey);
    if (cached) {
      setState({
        activeRate: { from, to, ...cached },
        status: { state: "ready", text: `汇率更新至 ${cached.date}` },
        phase: "ready"
      });
      return;
    }

    setState({
      activeRate: null,
      status: { state: "loading", text: "正在查询汇率" },
      phase: "loading"
    });

    const controller = new AbortController();
    let timeoutId = 0;

    const runFetch = async () => {
      timeoutId = window.setTimeout(() => controller.abort(), 10000);
      try {
        const response = await fetch(
          `https://api.frankfurter.dev/v2/rate/${from.toLowerCase()}/${to.toLowerCase()}`,
          { signal: controller.signal, headers: { Accept: "application/json" } }
        );
        if (!response.ok) {
          throw new Error(`Exchange rate service returned ${response.status}`);
        }
        const data: unknown = await response.json();
        if (
          !data ||
          typeof data !== "object" ||
          !("base" in data) ||
          !("quote" in data) ||
          !("rate" in data) ||
          !("date" in data)
        ) {
          throw new Error("Exchange rate service returned invalid data");
        }
        const record = data as {
          base: unknown;
          quote: unknown;
          rate: unknown;
          date: unknown;
        };
        if (
          record.base !== from ||
          record.quote !== to ||
          typeof record.rate !== "number" ||
          !Number.isFinite(record.rate) ||
          record.rate <= 0 ||
          typeof record.date !== "string" ||
          !/^\d{4}-\d{2}-\d{2}$/.test(record.date)
        ) {
          throw new Error("Exchange rate service returned invalid data");
        }

        const rateEntry: CachedRate = { rate: record.rate, date: record.date };
        rateCache.set(cacheKey, rateEntry);
        if (currentRequestId === requestIdRef.current) {
          setState({
            activeRate: { from, to, ...rateEntry },
            status: { state: "ready", text: `汇率更新至 ${rateEntry.date}` },
            phase: "ready"
          });
        }
      } catch (error) {
        if (currentRequestId !== requestIdRef.current) {
          return;
        }
        const isAbort = error instanceof Error && error.name === "AbortError";
        setState({
          activeRate: null,
          status: {
            state: "error",
            text: isAbort ? "汇率查询超时" : "汇率暂不可用"
          },
          phase: "error"
        });
      } finally {
        window.clearTimeout(timeoutId);
      }
    };

    const delay = isInitialMountRef.current ? 0 : 350;
    isInitialMountRef.current = false;

    const debounceId = window.setTimeout(() => {
      void runFetch();
    }, delay);

    return () => {
      window.clearTimeout(debounceId);
      window.clearTimeout(timeoutId);
      controller.abort();
    };
  }, [from, to]);

  return state;
}
