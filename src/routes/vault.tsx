import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  Vault,
  ShieldCheck,
  Globe2,
  Lock,
  BadgeCheck,
  FileText,
  Landmark,
  Mountain,
  Building2,
  Sun,
  Building,
  Trees,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Sections";
import { CountUp } from "@/components/CountUp";
import { useEffect, useState } from "react";
import { fetchLivePrice } from "@/lib/gold-price";
import vaultHero from "@/assets/vault-hero.jpg";

export const Route = createFileRoute("/vault")({
  head: () => ({
    meta: [
      { title: "The Vault — Bullion Sea Global Gold Holdings" },
      {
        name: "description",
        content:
          "See total gold under custody by Bullion Sea and the LBMA-grade partner vaults across the globe safeguarding it.",
      },
      { property: "og:title", content: "The Vault — Bullion Sea Global Gold Holdings" },
      {
        property: "og:description",
        content:
          "Total gold under custody and our partner vaults across London, Zurich, Singapore, Dubai, New York and Toronto.",
      },
    ],
  }),
  component: VaultPage,
});

const PARTNERS = [
  {
    name: "Brink's London",
    city: "London, UK",
    flag: "🇬🇧",
    Icon: Landmark,
    grade: "LBMA Good Delivery",
    capacity: "12,800 kg",
    insured: "Lloyd's of London",
  },
  {
    name: "Loomis Zurich",
    city: "Zurich, Switzerland",
    flag: "🇨🇭",
    Icon: Mountain,
    grade: "LBMA Good Delivery",
    capacity: "9,400 kg",
    insured: "Swiss Re",
  },
  {
    name: "Malca-Amit Singapore",
    city: "Singapore Freeport",
    flag: "🇸🇬",
    Icon: Building2,
    grade: "LBMA / SGPMC",
    capacity: "7,200 kg",
    insured: "AIG",
  },
  {
    name: "Transguard DMCC",
    city: "Dubai, UAE",
    flag: "🇦🇪",
    Icon: Sun,
    grade: "DMCC Tradeflow",
    capacity: "5,600 kg",
    insured: "Lloyd's of London",
  },
  {
    name: "Brink's Manhattan",
    city: "New York, USA",
    flag: "🇺🇸",
    Icon: Building,
    grade: "COMEX Approved",
    capacity: "8,100 kg",
    insured: "Berkshire Hathaway",
  },
  {
    name: "Loomis Toronto",
    city: "Toronto, Canada",
    flag: "🇨🇦",
    Icon: Trees,
    grade: "LBMA Good Delivery",
    capacity: "4,300 kg",
    insured: "Lloyd's of London",
  },
];

const TOTAL_KG = 47_400; // simulated total holdings
const HOLDERS = 12_847;

function VaultPage() {
  const [spot, setSpot] = useState<number>(2385);

  useEffect(() => {
    let mounted = true;
    fetchLivePrice().then((p) => mounted && setSpot(p.price)).catch(() => {});
    const id = setInterval(() => {
      fetchLivePrice().then((p) => mounted && setSpot(p.price)).catch(() => {});
    }, 60_000);
    return () => {
      mounted = false;
      clearInterval(id);
    };
  }, []);

  const totalOz = TOTAL_KG * 32.1507;
  const totalUsd = Math.round(totalOz * spot);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main className="pt-24">
        {/* Hero image — fully visible cinematic banner */}
        <section className="relative overflow-hidden border-b border-border/60">
          <motion.div
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="relative mx-auto w-full"
          >
            <img
              src={vaultHero}
              alt="Bullion Sea partner vault interior with stacks of gold bars"
              width={1920}
              height={1088}
              className="block h-[60vh] max-h-[720px] min-h-[360px] w-full object-cover md:h-[75vh]"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-background/40 via-transparent to-transparent" />

            {/* Floating badge over image */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.1, duration: 0.5 }}
              className="absolute left-1/2 bottom-8 -translate-x-1/2 flex items-center gap-2 rounded-full border border-gold/40 bg-background/70 px-4 py-2 backdrop-blur-md"
            >
              <Vault className="h-4 w-4 text-gold" />
              <span className="text-xs uppercase tracking-[0.25em] text-gold">The Vault</span>
            </motion.div>
          </motion.div>
        </section>

        {/* Hero text — appears after the vault is fully seen */}
        <section className="relative border-b border-border/60 py-20">
          <div className="relative mx-auto max-w-6xl px-6 text-center">
            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.4, duration: 0.6 }}
              className="font-display text-5xl font-bold md:text-6xl"
            >
              Real metal. <span className="text-gradient-gold">Real custody.</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.6, duration: 0.6 }}
              className="mx-auto mt-6 max-w-2xl text-muted-foreground"
            >
              Every gram you own on Bullion Sea is allocated bullion sitting in an
              LBMA-grade vault — not a derivative, not an IOU. Audited quarterly,
              insured at full replacement value.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.8, duration: 0.6 }}
              className="mt-12 grid gap-6 md:grid-cols-3">
              <StatCard
                label="Total gold under custody"
                value={
                  <>
                    <CountUp end={TOTAL_KG} duration={1800} /> <span className="text-xl">kg</span>
                  </>
                }
                sub={`≈ ${totalOz.toLocaleString(undefined, { maximumFractionDigits: 0 })} troy oz`}
              />
              <StatCard
                label="Custody value (live)"
                value={
                  <>
                    $<CountUp end={Math.round(totalUsd / 1_000_000)} duration={2000} />
                    <span className="text-xl">M</span>
                  </>
                }
                sub={`@ $${spot.toFixed(2)} / oz spot`}
              />
              <StatCard
                label="Verified holders"
                value={<CountUp end={HOLDERS} duration={2000} />}
                sub="across 38 countries"
              />
            </motion.div>
          </div>
        </section>

        {/* Partners */}
        <section className="py-20">
          <div className="mx-auto max-w-7xl px-6">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-gold">Partner vaults</p>
                <h2 className="font-display mt-3 text-3xl font-bold md:text-4xl">
                  Six vaults. <span className="text-gradient-gold">Six jurisdictions.</span>
                </h2>
              </div>
              <p className="max-w-md text-sm text-muted-foreground">
                Diversified across the world's most trusted bullion centres. You can
                request physical delivery from any location.
              </p>
            </div>

            <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {PARTNERS.map((p, i) => (
                <motion.div
                  key={p.name}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.05 }}
                  className="group rounded-2xl border border-border bg-card/40 p-6 hover:border-gold/40 transition"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gold/10 text-gold ring-1 ring-gold/20 group-hover:bg-gold/20 transition">
                      <p.Icon className="h-6 w-6" strokeWidth={1.75} />
                    </div>
                    <span className="text-3xl leading-none">{p.flag}</span>
                  </div>
                  <h3 className="font-display mt-4 text-lg font-semibold">{p.name}</h3>
                  <p className="text-sm text-muted-foreground">{p.city}</p>
                  <dl className="mt-4 space-y-1.5 text-xs">
                    <Row k="Standard" v={p.grade} />
                    <Row k="Capacity" v={p.capacity} />
                    <Row k="Insurer" v={p.insured} />
                  </dl>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Trust strip */}
        <section className="border-y border-border/60 bg-card/30 py-16">
          <div className="mx-auto grid max-w-6xl gap-6 px-6 md:grid-cols-4">
            {[
              { Icon: ShieldCheck, t: "Allocated", b: "1:1 metal backing, never lent or rehypothecated." },
              { Icon: BadgeCheck, t: "Audited quarterly", b: "Independent attestation by Bureau Veritas." },
              { Icon: Lock, t: "Fully insured", b: "Replacement-value cover via Lloyd's & Swiss Re." },
              { Icon: Globe2, t: "Redeemable", b: "Withdraw bars or coins from any partner vault." },
            ].map(({ Icon, t, b }) => (
              <div key={t} className="rounded-2xl border border-border bg-background/60 p-5">
                <Icon className="h-5 w-5 text-gold" />
                <h4 className="font-display mt-3 text-base font-semibold">{t}</h4>
                <p className="mt-1 text-sm text-muted-foreground">{b}</p>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="py-20">
          <div className="mx-auto max-w-3xl px-6 text-center">
            <FileText className="mx-auto h-6 w-6 text-gold" />
            <h2 className="font-display mt-4 text-3xl font-bold md:text-4xl">
              Read the fine print.
            </h2>
            <p className="mt-3 text-muted-foreground">
              Our custody, security, terms and privacy policies are public, plain-English,
              and built to outlast trends.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <Link
                to="/security"
                className="rounded-full border border-gold/40 px-5 py-2.5 text-sm font-semibold hover:bg-gold/10 transition"
              >
                Security
              </Link>
              <Link
                to="/terms"
                className="rounded-full border border-gold/40 px-5 py-2.5 text-sm font-semibold hover:bg-gold/10 transition"
              >
                Terms
              </Link>
              <Link
                to="/privacy"
                className="rounded-full border border-gold/40 px-5 py-2.5 text-sm font-semibold hover:bg-gold/10 transition"
              >
                Privacy
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

function StatCard({
  label,
  value,
  sub,
}: {
  label: string;
  value: React.ReactNode;
  sub: string;
}) {
  return (
    <div className="rounded-2xl border border-border bg-card/40 p-6 text-left">
      <div className="text-xs uppercase tracking-widest text-muted-foreground">{label}</div>
      <div className="font-display mt-2 text-4xl font-bold text-gradient-gold md:text-5xl">
        {value}
      </div>
      <div className="mt-1 text-xs text-muted-foreground">{sub}</div>
    </div>
  );
}

function Row({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex items-center justify-between border-t border-border/40 pt-1.5">
      <dt className="text-muted-foreground">{k}</dt>
      <dd className="font-medium text-foreground">{v}</dd>
    </div>
  );
}
