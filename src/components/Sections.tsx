import { motion } from "framer-motion";
import { GoldChart } from "./GoldChart";
import dashboardMock from "@/assets/dashboard-mock.jpg";
import logo from "@/assets/logo-bg.jpg";
import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { Link } from "@tanstack/react-router";
import { joinWaitlist } from "@/lib/waitlist";
import { Vault, ShieldCheck, Globe2, Landmark } from "lucide-react";
import { CountUp } from "./CountUp";
import { useMarketStats } from "@/lib/market-stats";

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.6 },
};

export function Problem() {
  const stats = useMarketStats();
  const items = [
    {
      end: stats.emInflation,
      label: "Avg. EM inflation in 2024",
      decimals: 0,
      suffix: "%",
      showSign: false,
    },
    {
      end: stats.nairaPower,
      label: "Naira purchasing power, 5y",
      decimals: 0,
      suffix: "%",
      showSign: true,
    },
    {
      end: stats.goldReturn24m,
      label: "Gold returns, last 24 months",
      decimals: 0,
      suffix: "%",
      showSign: true,
    },
  ];
  return (
    <section className="border-y border-border/60 bg-card/30 py-24">
      <div className="mx-auto max-w-5xl px-6 text-center">
        <motion.p {...fadeUp} className="text-xs uppercase tracking-[0.3em] text-gold">
          The problem
        </motion.p>
        <motion.h2
          {...fadeUp}
          transition={{ duration: 0.6, delay: 0.05 }}
          className="font-display mt-4 text-4xl font-bold md:text-5xl"
        >
          Your money is losing value <span className="text-gradient-gold">every single day.</span>
        </motion.h2>
        <motion.p
          {...fadeUp}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mt-6 text-lg text-muted-foreground"
        >
          Inflation in emerging markets is eating savings at double-digit rates. Local currencies
          devalue overnight. Banks pay you 2% while real costs rise 20%. There's a 5,000-year-old
          answer.
        </motion.p>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {items.map((s, i) => (
            <motion.div
              key={s.label}
              {...fadeUp}
              transition={{ duration: 0.5, delay: 0.1 + i * 0.05 }}
              className="rounded-2xl border border-border bg-background/60 p-8"
            >
              <div className="font-display text-5xl font-bold text-gradient-gold">
                <CountUp
                  end={s.end}
                  decimals={s.decimals}
                  suffix={s.suffix}
                  showSign={s.showSign}
                  restartKey={Math.round(s.end * 10)}
                />
              </div>
              <div className="mt-2 text-sm text-muted-foreground">{s.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function WhyGold() {
  const items = [
    {
      title: "Store of value",
      body: "Gold has held purchasing power across 50+ centuries and every fiat collapse in history.",
      Icon: Landmark,
    },
    {
      title: "Inflation hedge",
      body: "When currencies weaken, gold strengthens. The mathematics of scarcity work in your favor.",
      Icon: ShieldCheck,
    },
    {
      title: "Borderless wealth",
      body: "Owned digitally, redeemable globally. Carry your savings without crossing a border.",
      Icon: Globe2,
    },
    {
      title: "Zero counterparty risk",
      body: "Allocated bullion in vaulted custody. Not an IOU — actual metal in your name.",
      Icon: Vault,
    },
  ];
  return (
    <section id="why" className="py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-12 md:grid-cols-2 md:items-end">
          <div>
            <motion.p {...fadeUp} className="text-xs uppercase tracking-[0.3em] text-gold">
              Why gold
            </motion.p>
            <motion.h2
              {...fadeUp}
              transition={{ duration: 0.6, delay: 0.05 }}
              className="font-display mt-4 text-4xl font-bold md:text-5xl"
            >
              The asset that <span className="text-gradient-gold">outlives empires.</span>
            </motion.h2>
          </div>
          <motion.p
            {...fadeUp}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-muted-foreground"
          >
            Central banks bought 1,037 tons of gold in 2023 — the second-highest in history. They
            know something you should too.
          </motion.p>
        </div>
        <div className="mt-12">
          <GoldChart />
        </div>
        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {items.map((it, i) => (
            <motion.div
              key={it.title}
              {...fadeUp}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className="rounded-2xl border border-border bg-card/40 p-6 hover:border-gold/40 transition"
            >
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-gold/10 text-gold">
                <it.Icon className="h-5 w-5" />
              </div>
              <h3 className="font-display text-xl font-semibold">{it.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{it.body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Features() {
  const feats = [
    {
      kicker: "01 / Buy",
      title: "Buy gold in grams",
      body: "Start with $1. Buy fractional bullion at live spot prices, with transparent fees and instant settlement.",
    },
    {
      kicker: "02 / Track",
      title: "Watch your wealth grow",
      body: "Real-time XAU/USD pricing, beautiful charts, and a portfolio view that updates by the second.",
    },
    {
      kicker: "03 / Secure",
      title: "Vaulted, audited, yours",
      body: "Allocated storage in LBMA-grade vaults. Insured, audited, and redeemable for physical delivery.",
    },
  ];
  return (
    <section id="features" className="border-y border-border/60 bg-card/30 py-24">
      <div className="mx-auto max-w-7xl px-6">
        <motion.h2
          {...fadeUp}
          className="font-display max-w-3xl text-4xl font-bold md:text-5xl"
        >
          Everything you need to own gold,{" "}
          <span className="text-gradient-gold">nothing you don't.</span>
        </motion.h2>
        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {feats.map((f, i) => (
            <motion.div
              key={f.title}
              {...fadeUp}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className="group relative overflow-hidden rounded-2xl border border-border bg-background/60 p-8 hover:border-gold/40 transition"
            >
              <div className="absolute -right-12 -top-12 h-32 w-32 rounded-full bg-gold/10 blur-3xl group-hover:bg-gold/20 transition" />
              <div className="relative">
                <div className="font-mono text-xs text-gold">{f.kicker}</div>
                <h3 className="font-display mt-4 text-2xl font-semibold">{f.title}</h3>
                <p className="mt-3 text-sm text-muted-foreground">{f.body}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ProductPreview() {
  return (
    <section id="preview" className="py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-12 md:grid-cols-2 md:items-center">
          <div>
            <motion.p {...fadeUp} className="text-xs uppercase tracking-[0.3em] text-gold">
              The product
            </motion.p>
            <motion.h2
              {...fadeUp}
              transition={{ duration: 0.6, delay: 0.05 }}
              className="font-display mt-4 text-4xl font-bold md:text-5xl"
            >
              A trading desk in your <span className="text-gradient-gold">pocket.</span>
            </motion.h2>
            <motion.p
              {...fadeUp}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="mt-6 text-muted-foreground"
            >
              Designed by people who have actually traded markets. Every interaction is one tap.
              Every number is real-time. Every gram is yours.
            </motion.p>
            <ul className="mt-6 space-y-3 text-sm">
              {[
                "Live XAU/USD with sub-second updates",
                "Buy & sell at one-click market price",
                "Full transaction history & exports",
                "Multi-currency wallet (USD, NGN, KES, GHS)",
              ].map((t) => (
                <li key={t} className="flex items-start gap-3">
                  <span className="mt-1 text-gold">◆</span>
                  <span className="text-muted-foreground">{t}</span>
                </li>
              ))}
            </ul>
            <a
              href="https://bullionsea.lovable.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-gradient-gold px-6 py-3 text-sm font-semibold text-primary-foreground shadow-gold hover:opacity-90 transition"
            >
              Go to Trading Desk
              <span aria-hidden>→</span>
            </a>
          </div>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="absolute -inset-6 rounded-3xl bg-gold/15 blur-3xl" />
            <img
              src={dashboardMock}
              alt="Bullion Sea dashboard preview"
              width={1280}
              height={896}
              loading="lazy"
              className="relative rounded-2xl border border-gold/20 shadow-elegant"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export function Waitlist() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const join = useServerFn(joinWaitlist);

  return (
    <section id="waitlist" className="py-24">
      <div className="mx-auto max-w-3xl px-6 text-center">
        <motion.div
          {...fadeUp}
          className="rounded-3xl border border-gold/30 bg-gradient-to-br from-card to-background p-12 shadow-elegant"
        >
          <p className="text-xs uppercase tracking-[0.3em] text-gold">Early access</p>
          <h2 className="font-display mt-4 text-4xl font-bold md:text-5xl">
            Be among the first <span className="text-gradient-gold">1,000 holders.</span>
          </h2>
          <p className="mt-4 text-muted-foreground">
            Skip the line. Founding members get zero fees for life and exclusive vault access.
          </p>

          {submitted ? (
            <div className="mt-8 rounded-full border border-success/40 bg-success/10 px-6 py-3 text-sm text-success">
              ✓ You're on the list. Check your inbox for a confirmation.
            </div>
          ) : (
            <form
              onSubmit={async (e) => {
                e.preventDefault();
                if (!email.includes("@")) return;
                setLoading(true);
                setError(null);
                try {
                  const result = await join({ data: { email } });
                  if (result.ok) setSubmitted(true);
                  else setError(result.error ?? "Something went wrong");
                } catch (err) {
                  console.error(err);
                  setError("Network error. Try again.");
                } finally {
                  setLoading(false);
                }
              }}
              className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-center"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@inbox.com"
                className="w-full rounded-full border border-border bg-background/80 px-5 py-3 text-sm placeholder:text-muted-foreground focus:border-gold focus:outline-none sm:w-80"
              />
              <button
                type="submit"
                disabled={loading}
                className="rounded-full bg-gradient-gold px-6 py-3 text-sm font-semibold text-primary-foreground shadow-gold hover:opacity-90 transition disabled:opacity-60"
              >
                {loading ? "Reserving…" : "Reserve my spot"}
              </button>
            </form>
          )}
          {error && (
            <p className="mt-4 text-sm text-destructive">{error}</p>
          )}
        </motion.div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-border/60 py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 text-sm text-muted-foreground md:flex-row">
        <div className="flex items-center gap-2">
          <img src={logo} alt="Bullion Sea logo" width={24} height={24} className="h-6 w-6 rounded-full object-cover" />
          <span>© {new Date().getFullYear()} Bullion Sea. All gold reserved.</span>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-6">
          <Link to="/vault" className="hover:text-foreground transition">
            Vault
          </Link>
          <Link to="/security" className="hover:text-foreground transition">
            Security
          </Link>
          <Link to="/terms" className="hover:text-foreground transition">
            Terms
          </Link>
          <Link to="/privacy" className="hover:text-foreground transition">
            Privacy
          </Link>
        </div>
      </div>
    </footer>
  );
}
