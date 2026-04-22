import { PriceTicker } from "./PriceTicker";

export function Navbar() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border/60 bg-background/70 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <a href="#top" className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-md bg-gradient-gold shadow-gold">
            <span className="font-display text-lg font-bold text-primary-foreground">B</span>
          </div>
          <span className="font-display text-lg font-semibold tracking-tight">
            Bullion <span className="text-gradient-gold">Sea</span>
          </span>
        </a>
        <nav className="hidden items-center gap-8 md:flex">
          <a href="#why" className="text-sm text-muted-foreground hover:text-foreground transition">
            Why Gold
          </a>
          <a
            href="#features"
            className="text-sm text-muted-foreground hover:text-foreground transition"
          >
            Features
          </a>
          <a
            href="#preview"
            className="text-sm text-muted-foreground hover:text-foreground transition"
          >
            Product
          </a>
        </nav>
        <div className="flex items-center gap-3">
          <div className="hidden md:block">
            <PriceTicker />
          </div>
          <a
            href="https://bullionsea.lovable.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex rounded-full border border-gold/40 px-4 py-2 text-sm font-semibold text-foreground hover:bg-gold/10 transition"
          >
            Trading Desk
          </a>
          <a
            href="#waitlist"
            className="rounded-full bg-gradient-gold px-4 py-2 text-sm font-semibold text-primary-foreground shadow-gold hover:opacity-90 transition"
          >
            Join Waitlist
          </a>
        </div>
      </div>
    </header>
  );
}
