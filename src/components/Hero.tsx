import { motion } from "framer-motion";
import goldHero from "@/assets/gold-hero.jpg";
import { PriceTicker } from "./PriceTicker";

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden pt-32 pb-24 md:pt-40 md:pb-32"
      style={{ backgroundImage: "var(--gradient-hero)" }}
    >
      <div className="absolute inset-0 grid-bg opacity-40 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 md:grid-cols-2">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="md:hidden mb-6"
          >
            <PriceTicker />
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="font-display text-5xl font-bold leading-[1.05] tracking-tight md:text-7xl"
          >
            Protect Your Wealth with{" "}
            <span className="text-gradient-gold">Digital Gold</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mt-6 max-w-xl text-lg text-muted-foreground"
          >
            Buy, track and secure real gold in seconds. Bullion Sea is the modern hedge against
            inflation — built for emerging markets, priced in grams.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-8 flex flex-wrap gap-3"
          >
            <a
              href="#waitlist"
              className="rounded-full bg-gradient-gold px-6 py-3 text-sm font-semibold text-primary-foreground shadow-gold hover:opacity-90 transition"
            >
              Join the Waitlist
            </a>
            <a
              href="#preview"
              className="rounded-full border border-gold/40 px-6 py-3 text-sm font-semibold text-foreground hover:bg-gold/10 transition"
            >
              Try the Demo →
            </a>
          </motion.div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-10 flex items-center gap-6 text-xs text-muted-foreground"
          >
            <div>
              <div className="font-mono text-2xl font-semibold text-foreground">$2.4B+</div>
              <div>Gold tracked</div>
            </div>
            <div className="h-8 w-px bg-border" />
            <div>
              <div className="font-mono text-2xl font-semibold text-foreground">99.99%</div>
              <div>Pure bullion</div>
            </div>
            <div className="h-8 w-px bg-border" />
            <div>
              <div className="font-mono text-2xl font-semibold text-foreground">24/7</div>
              <div>Live markets</div>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <div className="absolute -inset-8 rounded-full bg-gold/20 blur-3xl" />
          <img
            src={goldHero}
            alt="Stack of pure gold bars"
            width={1536}
            height={1024}
            className="relative rounded-2xl border border-gold/20 shadow-elegant"
          />
        </motion.div>
      </div>
    </section>
  );
}
