import { useMemo, useState } from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import { generateHistory } from "@/lib/gold-price";
import { motion } from "framer-motion";

const RANGES = [
  { label: "7D", days: 7 },
  { label: "30D", days: 30 },
  { label: "1Y", days: 365 },
  { label: "5Y", days: 365 * 5 },
  { label: "10Y", days: 365 * 10 },
  { label: "ALL", days: 365 * 50 },
] as const;

export function GoldChart() {
  const [range, setRange] = useState<(typeof RANGES)[number]>(RANGES[1]);
  const data = useMemo(
    () =>
      generateHistory(range.days, range.days > 3650 ? 200 : 80).map((p) => ({
        ...p,
        date: new Date(p.t).toLocaleDateString(
          undefined,
          range.days > 365
            ? { year: "numeric", month: "short" }
            : { month: "short", day: "numeric" },
        ),
      })),
    [range],
  );

  const first = data[0].price;
  const last = data[data.length - 1].price;
  const change = ((last - first) / first) * 100;
  const up = change >= 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="rounded-2xl border border-border bg-card/40 p-6 backdrop-blur shadow-elegant"
    >
      <div className="flex flex-wrap items-end justify-between gap-4 mb-4">
        <div>
          <div className="text-xs uppercase tracking-widest text-muted-foreground">
            Gold spot price
          </div>
          <div className="mt-1 flex items-baseline gap-3">
            <span className="font-display text-3xl font-bold text-foreground tabular-nums">
              ${last.toFixed(2)}
            </span>
            <span
              className={`font-mono text-sm tabular-nums ${up ? "text-success" : "text-destructive"}`}
            >
              {up ? "+" : ""}
              {change.toFixed(2)}%
            </span>
          </div>
        </div>
        <div className="flex gap-1 rounded-full border border-border bg-background/60 p-1">
          {RANGES.map((r) => (
            <button
              key={r.label}
              onClick={() => setRange(r)}
              className={`rounded-full px-3 py-1 text-xs font-medium transition ${
                range.label === r.label
                  ? "bg-gold text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {r.label}
            </button>
          ))}
        </div>
      </div>

      <div className="h-72 w-full">
        <ResponsiveContainer>
          <AreaChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="goldFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="oklch(0.78 0.13 85)" stopOpacity={0.45} />
                <stop offset="100%" stopColor="oklch(0.78 0.13 85)" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid stroke="oklch(0.3 0.01 85 / 0.3)" vertical={false} />
            <XAxis
              dataKey="date"
              stroke="oklch(0.6 0.01 85)"
              tick={{ fontSize: 11 }}
              tickLine={false}
              axisLine={false}
              minTickGap={32}
            />
            <YAxis
              stroke="oklch(0.6 0.01 85)"
              tick={{ fontSize: 11 }}
              tickLine={false}
              axisLine={false}
              domain={["dataMin - 10", "dataMax + 10"]}
              tickFormatter={(v) => `$${Math.round(v)}`}
            />
            <Tooltip
              contentStyle={{
                background: "oklch(0.18 0.005 80)",
                border: "1px solid oklch(0.78 0.13 85 / 0.4)",
                borderRadius: 12,
                fontSize: 12,
              }}
              labelStyle={{ color: "oklch(0.7 0.015 85)" }}
              formatter={(v) => [`$${Number(v).toFixed(2)}`, "XAU/USD"]}
            />
            <Area
              type="monotone"
              dataKey="price"
              stroke="oklch(0.85 0.13 88)"
              strokeWidth={2}
              fill="url(#goldFill)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
}
