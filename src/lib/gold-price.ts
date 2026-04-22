// Live XAU/USD price using free public APIs with graceful fallback.
// Primary: data-asg.goldprice.org (no key, CORS-enabled)
// Fallback: simulated tick so the UI never breaks.

const FALLBACK_PRICE = 2385.42;

export type PricePoint = { t: number; price: number };

function seededRandom(seed: number) {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
}

let cached: { price: number; changePct: number; ts: number } | null = null;

export async function fetchLivePrice(): Promise<{ price: number; changePct: number }> {
  // Cache for 30s to avoid hammering the API
  if (cached && Date.now() - cached.ts < 30_000) {
    return { price: cached.price, changePct: cached.changePct };
  }
  try {
    const res = await fetch("https://data-asg.goldprice.org/dbXRates/USD", {
      headers: { Accept: "application/json" },
    });
    if (res.ok) {
      const json = (await res.json()) as {
        items?: Array<{ xauPrice: number; chgXau: number; pcXau: number }>;
      };
      const item = json.items?.[0];
      if (item && typeof item.xauPrice === "number") {
        cached = { price: item.xauPrice, changePct: item.pcXau ?? 0, ts: Date.now() };
        return { price: item.xauPrice, changePct: item.pcXau ?? 0 };
      }
    }
  } catch {
    // ignore — fall through to simulated
  }
  return getSimulatedPrice();
}

export function getSimulatedPrice(): { price: number; changePct: number } {
  const base = cached?.price ?? FALLBACK_PRICE;
  const tick = Math.floor(Date.now() / 4000);
  const noise = (seededRandom(tick) - 0.5) * 6;
  const price = base + noise;
  const changePct = cached?.changePct ?? 0.42;
  return { price, changePct };
}

export function generateHistory(days: number, points = 80): PricePoint[] {
  const now = Date.now();
  const span = days * 24 * 60 * 60 * 1000;
  const out: PricePoint[] = [];
  const currentPrice = cached?.price ?? FALLBACK_PRICE;
  const isLongHorizon = days > 3650;

  // Approximate historical starting prices for realistic multi-year charts.
  // Gold: ~$1050 (10y ago, 2015), ~$1280 (5y ago, 2020), ~$35 (1970s for ALL).
  let startPrice: number;
  if (isLongHorizon) startPrice = 35;
  else if (days >= 365 * 10) startPrice = 1050;
  else if (days >= 365 * 5) startPrice = 1280;
  else if (days >= 365) startPrice = currentPrice * 0.82;
  else startPrice = currentPrice * (1 - 0.03 + seededRandom(days) * 0.04);

  let price = startPrice;
  const totalGrowth = currentPrice - startPrice;
  const volatilityScale = isLongHorizon ? 0.04 : days >= 365 * 5 ? 0.025 : days >= 365 ? 0.018 : 0.012;
  for (let i = 0; i < points; i++) {
    const t = now - span + (span * i) / (points - 1);
    const volatility = isLongHorizon ? price * volatilityScale : currentPrice * volatilityScale;
    const drift = (seededRandom(days * 31 + i) - 0.5) * volatility;
    const trendStep = totalGrowth / points;
    price = price + drift + trendStep;
    out.push({ t, price: Math.max(price, startPrice * 0.7) });
  }
  out[out.length - 1].price = currentPrice + (seededRandom(days * 7) - 0.5) * 8;
  return out;
}
