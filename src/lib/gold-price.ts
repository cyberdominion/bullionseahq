// Simulated live XAU/USD price (per troy oz). Replace with GoldAPI/Metals-API later.
const BASE_PRICE = 2385.42;

export type PricePoint = { t: number; price: number };

function seededRandom(seed: number) {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
}

export function generateHistory(days: number, points = 80): PricePoint[] {
  const now = Date.now();
  const span = days * 24 * 60 * 60 * 1000;
  const out: PricePoint[] = [];
  let price = BASE_PRICE * (1 - 0.03 + seededRandom(days) * 0.04);
  for (let i = 0; i < points; i++) {
    const t = now - span + (span * i) / (points - 1);
    const drift = (seededRandom(days * 31 + i) - 0.5) * (BASE_PRICE * 0.012);
    const trend = (i / points) * BASE_PRICE * 0.025;
    price = price + drift + trend / points;
    out.push({ t, price: Math.max(price, BASE_PRICE * 0.85) });
  }
  // ensure last point ~ current
  out[out.length - 1].price = BASE_PRICE + (seededRandom(days * 7) - 0.5) * 8;
  return out;
}

export function getLivePrice(): { price: number; changePct: number } {
  const tick = Math.floor(Date.now() / 4000);
  const noise = (seededRandom(tick) - 0.5) * 6;
  const price = BASE_PRICE + noise;
  const changePct = ((price - BASE_PRICE) / BASE_PRICE) * 100 + 0.42;
  return { price, changePct };
}
