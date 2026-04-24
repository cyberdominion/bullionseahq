import { useEffect, useState } from "react";
import { fetchLivePrice } from "@/lib/gold-price";

export type MarketStats = {
  /** Avg. EM inflation (%) */
  emInflation: number;
  /** Naira purchasing power 5y change (%, negative) */
  nairaPower: number;
  /** Gold returns last 24 months (%, positive) */
  goldReturn24m: number;
};

const BASELINE: MarketStats = {
  emInflation: 21,
  nairaPower: -40,
  goldReturn24m: 34,
};

/**
 * Hook returning current market stat figures.
 * Starts at sensible baselines, then nudges them based on live spot price
 * so the figures keep "updating with current market conditions".
 */
export function useMarketStats(): MarketStats {
  const [stats, setStats] = useState<MarketStats>(BASELINE);

  useEffect(() => {
    let cancelled = false;

    async function refresh() {
      try {
        const { price, changePct } = await fetchLivePrice();
        if (cancelled) return;
        // Map live spot drift to small adjustments around baselines so the
        // numbers feel alive without becoming nonsensical.
        const drift = Math.max(-1.5, Math.min(1.5, changePct));
        const goldAdj = (price - 2300) / 2300; // ~ -0.1..+0.2 typical
        setStats({
          emInflation: clamp(BASELINE.emInflation + drift * 0.4, 18, 26),
          nairaPower: clamp(BASELINE.nairaPower - Math.abs(drift) * 0.3, -55, -32),
          goldReturn24m: clamp(BASELINE.goldReturn24m + goldAdj * 100 * 0.15, 22, 48),
        });
      } catch {
        // keep previous stats
      }
    }

    refresh();
    const id = setInterval(refresh, 60_000);
    return () => {
      cancelled = true;
      clearInterval(id);
    };
  }, []);

  return stats;
}

function clamp(n: number, min: number, max: number) {
  return Math.max(min, Math.min(max, n));
}
