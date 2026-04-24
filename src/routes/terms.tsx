import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Sections";
import { LegalPage } from "@/components/LegalPage";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms of Service — Bullion Sea" },
      {
        name: "description",
        content:
          "The terms governing your use of Bullion Sea — accounts, gold purchases, custody, fees, withdrawals and dispute resolution.",
      },
      { property: "og:title", content: "Terms of Service — Bullion Sea" },
      {
        property: "og:description",
        content: "The terms that govern your Bullion Sea account and holdings.",
      },
    ],
  }),
  component: TermsPage,
});

function TermsPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main className="pt-24">
        <LegalPage
          kicker="Legal"
          title="Terms of Service"
          subtitle="Plain-English terms that govern your use of Bullion Sea."
          updated="April 2026"
        >
          <h2>1. Eligibility</h2>
          <p>
            You must be at least 18 years old and able to enter a binding contract
            in your jurisdiction. Bullion Sea is unavailable to residents of
            sanctioned countries listed by OFAC, the UN or the EU.
          </p>

          <h2>2. Your account</h2>
          <p>
            You are responsible for keeping your credentials and MFA factors safe.
            We will never ask you for your password, recovery codes or seed phrase.
            All activity under your account is presumed authorised by you.
          </p>

          <h2>3. Buying and selling gold</h2>
          <p>
            Orders execute against the live XAU/USD spot price plus a transparent
            spread, disclosed before you confirm. Purchased gold is allocated to
            your account within seconds and stored as described in our{" "}
            <a href="/security">Security policy</a>.
          </p>

          <h2>4. Fees</h2>
          <ul>
            <li>Transaction spread: 0.49% (waived for Founding Members).</li>
            <li>Custody: 0% for the first 12 months, 0.5%/yr thereafter.</li>
            <li>Physical delivery: at cost, quoted before confirmation.</li>
          </ul>

          <h2>5. Withdrawals and redemption</h2>
          <p>
            You may sell your gold to fiat at any time, or request physical
            delivery of LBMA-standard bars or coins from any partner vault. Delivery
            is subject to local customs and KYC verification.
          </p>

          <h2>6. Risk disclosure</h2>
          <p>
            The price of gold can go down as well as up. Past performance does not
            guarantee future results. Bullion Sea is not investment advice.
          </p>

          <h2>7. Termination</h2>
          <p>
            You may close your account at any time after withdrawing your holdings.
            We may suspend accounts where required by law or to investigate
            suspected fraud, money laundering or sanctions violations.
          </p>

          <h2>8. Governing law</h2>
          <p>
            These terms are governed by the laws of England and Wales. Disputes
            will be resolved in the courts of London, except where local consumer
            law gives you a non-waivable right to bring a claim elsewhere.
          </p>

          <h2>9. Contact</h2>
          <p>
            Questions? Email{" "}
            <a href="mailto:legal@bullionsea.app">legal@bullionsea.app</a>.
          </p>
        </LegalPage>
      </main>
      <Footer />
    </div>
  );
}
