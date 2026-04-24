import { useEffect, useRef, useState } from "react";

type Props = {
  /** Final numeric target, e.g. 21, -40, 34 */
  end: number;
  /** Animation duration in ms */
  duration?: number;
  /** Decimals to render */
  decimals?: number;
  /** Prefix like "+" (auto-applied for positive when showSign) */
  prefix?: string;
  /** Suffix like "%" */
  suffix?: string;
  /** If true, render +/− sign (− for negatives) */
  showSign?: boolean;
  /** Restart animation when this key changes */
  restartKey?: string | number;
};

/**
 * Animates a number from 0 → end on mount (and when restartKey changes).
 * Used for hero / stat figures that should "run to" their value on page load
 * and then update when underlying market data changes.
 */
export function CountUp({
  end,
  duration = 1800,
  decimals = 0,
  prefix = "",
  suffix = "",
  showSign = false,
  restartKey,
}: Props) {
  const [value, setValue] = useState(0);
  const frame = useRef<number | null>(null);

  useEffect(() => {
    const start = performance.now();
    const from = 0;
    const to = end;
    const ease = (t: number) => 1 - Math.pow(1 - t, 3); // easeOutCubic

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      setValue(from + (to - from) * ease(t));
      if (t < 1) frame.current = requestAnimationFrame(tick);
    };
    frame.current = requestAnimationFrame(tick);
    return () => {
      if (frame.current) cancelAnimationFrame(frame.current);
    };
  }, [end, duration, restartKey]);

  const sign = showSign ? (value >= 0 ? "+" : "−") : "";
  const abs = Math.abs(value).toFixed(decimals);

  return (
    <span className="tabular-nums">
      {prefix}
      {sign}
      {abs}
      {suffix}
    </span>
  );
}
