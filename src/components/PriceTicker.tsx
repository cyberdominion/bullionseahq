import { useEffect, useState } from "react";
import { getLivePrice } from "@/lib/gold-price";
import { motion } from "framer-motion";

export function PriceTicker() {
  const [{ price, changePct }, setData] = useState(getLivePrice());

  useEffect(() => {
    const id = setInterval(() => setData(getLivePrice()), 4000);
    return () => clearInterval(id);
  }, []);

  const up = changePct >= 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      className="inline-flex items-center gap-3 rounded-full border border-gold/30 bg-card/60 px-4 py-2 backdrop-blur"
    >
      <span className="relative flex h-2 w-2">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold opacity-60" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-gold" />
      </span>
      <span className="text-xs uppercase tracking-widest text-muted-foreground">XAU/USD</span>
      <span className="font-mono text-sm font-semibold text-foreground tabular-nums">
        ${price.toFixed(2)}
      </span>
      <span
        className={`font-mono text-xs tabular-nums ${up ? "text-success" : "text-destructive"}`}
      >
        {up ? "▲" : "▼"} {Math.abs(changePct).toFixed(2)}%
      </span>
    </motion.div>
  );
}
