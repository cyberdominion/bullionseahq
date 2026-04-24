import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Sections";
import { LegalPage } from "@/components/LegalPage";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy — Bullion Sea" },
      {
        name: "description",
        content:
          "What data Bullion Sea collects, how it's used, who it's shared with, and the rights you have over it.",
      },
      { property: "og:title", content: "Privacy Policy — Bullion Sea" },
      {
        property: "og:description",
        content: "What we collect, why we collect it, and the rights you have.",
      },
    ],
  }),
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main className="pt-24">
        <LegalPage
          kicker="Privacy"
          title="Privacy Policy"
          subtitle="What we collect, why we collect it, and the rights you have."
          updated="April 2026"
        >
          <h2>1. Who we are</h2>
          <p>
            Bullion Sea Ltd. ("Bullion Sea", "we") is the data controller for the
            personal data you share with us. We are registered in England with our
            DPO reachable at{" "}
            <a href="mailto:privacy@bullionsea.app">privacy@bullionsea.app</a>.
          </p>

          <h2>2. What we collect</h2>
          <ul>
            <li><strong>Identity:</strong> name, date of birth, government ID, selfie (KYC).</li>
            <li><strong>Contact:</strong> email, phone, postal address.</li>
            <li><strong>Financial:</strong> bank/wallet details, transaction history.</li>
            <li><strong>Device:</strong> IP address, device fingerprint, app diagnostics.</li>
          </ul>

          <h2>3. Why we collect it</h2>
          <ul>
            <li>To open and operate your account (contractual necessity).</li>
            <li>To meet KYC, AML and sanctions obligations (legal obligation).</li>
            <li>To prevent fraud and secure the platform (legitimate interest).</li>
            <li>To send service updates (contractual) and marketing (consent).</li>
          </ul>

          <h2>4. Who we share it with</h2>
          <p>
            We share data only with vetted processors who help us deliver the
            service: KYC providers (Onfido), payment rails (Stripe, local PSPs),
            cloud infrastructure, vault custodians, auditors, and law enforcement
            when legally compelled. We never sell your data.
          </p>

          <h2>5. International transfers</h2>
          <p>
            Where data leaves your region, we rely on Standard Contractual Clauses
            and supplementary safeguards as required by GDPR and UK GDPR.
          </p>

          <h2>6. Retention</h2>
          <p>
            KYC and transaction records are kept for 7 years after account closure
            to comply with anti-money-laundering rules. Marketing data is deleted
            within 30 days of consent withdrawal.
          </p>

          <h2>7. Your rights</h2>
          <p>
            You may request access, correction, deletion, portability, or restriction
            of your personal data, and you may object to processing or withdraw
            consent at any time. Contact{" "}
            <a href="mailto:privacy@bullionsea.app">privacy@bullionsea.app</a>. You
            can also lodge a complaint with your local data protection authority.
          </p>

          <h2>8. Cookies</h2>
          <p>
            We use strictly necessary cookies for session and security, and
            analytics cookies only with your consent. You can manage preferences
            from the cookie banner at any time.
          </p>

          <h2>9. Changes</h2>
          <p>
            We'll notify you of material changes by email at least 30 days before
            they take effect.
          </p>
        </LegalPage>
      </main>
      <Footer />
    </div>
  );
}
