import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Sections";
import { LegalPage } from "@/components/LegalPage";
import { ShieldCheck, Lock, KeyRound, Eye, ServerCog, AlertTriangle } from "lucide-react";

export const Route = createFileRoute("/security")({
  head: () => ({
    meta: [
      { title: "Security — Bullion Sea" },
      {
        name: "description",
        content:
          "How Bullion Sea protects your gold and your account: allocated custody, encryption, MFA, audits and incident response.",
      },
      { property: "og:title", content: "Security — Bullion Sea" },
      {
        property: "og:description",
        content: "Allocated custody, encryption, MFA and continuous audits.",
      },
    ],
  }),
  component: SecurityPage,
});

function SecurityPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main className="pt-24">
        <LegalPage
          kicker="Trust"
          title="Security"
          subtitle="How we protect your gold and your account."
          updated="April 2026"
        >
          <div className="not-prose mb-10 grid gap-4 md:grid-cols-3">
            {[
              { Icon: ShieldCheck, t: "Allocated bullion", b: "1:1 backed in LBMA vaults." },
              { Icon: Lock, t: "Encryption at rest", b: "AES-256 across all stores." },
              { Icon: KeyRound, t: "MFA + biometrics", b: "Required for withdrawals." },
              { Icon: Eye, t: "24/7 monitoring", b: "SOC anomaly detection." },
              { Icon: ServerCog, t: "Penetration tested", b: "Quarterly third-party tests." },
              { Icon: AlertTriangle, t: "Incident response", b: "Public post-mortems within 72h." },
            ].map(({ Icon, t, b }) => (
              <div key={t} className="rounded-xl border border-border bg-card/40 p-4">
                <Icon className="h-5 w-5 text-gold" />
                <div className="mt-2 font-semibold">{t}</div>
                <div className="text-sm text-muted-foreground">{b}</div>
              </div>
            ))}
          </div>

          <h2>Asset security</h2>
          <p>
            All client gold is held as <strong>allocated bullion</strong> in segregated
            accounts at LBMA Good Delivery vaults operated by Brink's, Loomis,
            Malca-Amit and Transguard. Gold is never lent, leased or rehypothecated.
            Holdings are reconciled daily and audited each quarter by Bureau Veritas.
            Full replacement-value insurance is provided by Lloyd's of London,
            Swiss Re, AIG and Berkshire Hathaway.
          </p>

          <h2>Account security</h2>
          <ul>
            <li>Passwords stored as Argon2id hashes; never logged.</li>
            <li>Mandatory MFA (TOTP, WebAuthn or biometric) for all withdrawals.</li>
            <li>Device fingerprinting and step-up auth on suspicious activity.</li>
            <li>Withdrawal allow-listing with a 24-hour cool-down on new addresses.</li>
          </ul>

          <h2>Infrastructure</h2>
          <ul>
            <li>TLS 1.3 in transit, AES-256 at rest.</li>
            <li>Isolated production environment; least-privilege IAM with hardware keys.</li>
            <li>Continuous secret scanning, dependency audits and SAST in CI.</li>
            <li>Quarterly penetration tests by an independent CREST-certified firm.</li>
          </ul>

          <h2>Disclosure</h2>
          <p>
            Found a vulnerability? Email{" "}
            <a href="mailto:security@bullionsea.app">security@bullionsea.app</a>. We
            acknowledge reports within 24 hours and operate a coordinated disclosure
            program with bounties up to USD 10,000.
          </p>
        </LegalPage>
      </main>
      <Footer />
    </div>
  );
}
