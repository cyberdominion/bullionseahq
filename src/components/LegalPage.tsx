import { motion } from "framer-motion";
import type { ReactNode } from "react";

export function LegalPage({
  kicker,
  title,
  subtitle,
  updated,
  children,
}: {
  kicker: string;
  title: string;
  subtitle?: string;
  updated: string;
  children: ReactNode;
}) {
  return (
    <section className="py-16 md:py-24">
      <div className="mx-auto max-w-3xl px-6">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-xs uppercase tracking-[0.3em] text-gold"
        >
          {kicker}
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="font-display mt-4 text-4xl font-bold md:text-5xl"
        >
          {title}
        </motion.h1>
        {subtitle && (
          <p className="mt-4 text-lg text-muted-foreground">{subtitle}</p>
        )}
        <p className="mt-2 text-xs text-muted-foreground">Last updated {updated}</p>

        <div
          className="
            mt-10 space-y-5 text-[15px] leading-relaxed text-muted-foreground
            [&_h2]:font-display [&_h2]:mt-10 [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-foreground
            [&_p]:my-3
            [&_ul]:my-3 [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-1.5
            [&_a]:text-gold [&_a]:underline [&_a]:underline-offset-4 hover:[&_a]:opacity-80
            [&_strong]:text-foreground
          "
        >
          {children}
        </div>
      </div>
    </section>
  );
}
