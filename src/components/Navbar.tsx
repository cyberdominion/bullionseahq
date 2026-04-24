import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { PriceTicker } from "./PriceTicker";
import logo from "@/assets/logo-bg.jpg";

export function Navbar() {
  const [open, setOpen] = useState(false);

  const closeMenu = () => setOpen(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border/60 bg-background/70 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 sm:py-4">
        <a href="#top" className="flex items-center gap-2 shrink-0">
          <img
            src={logo}
            alt="Bullion Sea logo"
            width={40}
            height={40}
            className="h-10 w-10 rounded-full object-cover"
          />
          <span className="font-display text-base sm:text-lg font-semibold tracking-tight">
            Bullion <span className="text-gradient-gold">Sea</span>
          </span>
        </a>

        <nav className="hidden lg:flex items-center gap-8">
          <a href="/#why" className="text-sm text-muted-foreground hover:text-foreground transition">
            Why Gold
          </a>
          <a
            href="/#features"
            className="text-sm text-muted-foreground hover:text-foreground transition"
          >
            Features
          </a>
          <a
            href="/#preview"
            className="text-sm text-muted-foreground hover:text-foreground transition"
          >
            Product
          </a>
          <Link
            to="/vault"
            className="text-sm text-muted-foreground hover:text-foreground transition"
            activeProps={{ className: "text-sm text-foreground" }}
          >
            Vault
          </Link>
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <div className="hidden xl:block">
            <PriceTicker />
          </div>
          <a
            href="https://bullionsea.lovable.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-flex rounded-full border border-gold/40 px-4 py-2 text-sm font-semibold text-foreground hover:bg-gold/10 transition"
          >
            Trading Desk
          </a>
          <a
            href="#waitlist"
            className="hidden sm:inline-flex rounded-full bg-gradient-gold px-4 py-2 text-sm font-semibold text-primary-foreground shadow-gold hover:opacity-90 transition"
          >
            Join Waitlist
          </a>
          <button
            type="button"
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="inline-flex lg:hidden h-9 w-9 items-center justify-center rounded-md border border-border/60 text-foreground hover:bg-muted/40 transition"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="lg:hidden border-t border-border/60 bg-background/95 backdrop-blur-xl">
          <div className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-3 sm:px-6">
            <a
              href="/#why"
              onClick={closeMenu}
              className="rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-muted/40 hover:text-foreground transition"
            >
              Why Gold
            </a>
            <a
              href="/#features"
              onClick={closeMenu}
              className="rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-muted/40 hover:text-foreground transition"
            >
              Features
            </a>
            <a
              href="/#preview"
              onClick={closeMenu}
              className="rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-muted/40 hover:text-foreground transition"
            >
              Product
            </a>
            <Link
              to="/vault"
              onClick={closeMenu}
              className="rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-muted/40 hover:text-foreground transition"
            >
              Vault
            </Link>
            <a
              href="https://bullionsea.lovable.app/"
              target="_blank"
              rel="noopener noreferrer"
              onClick={closeMenu}
              className="md:hidden rounded-md px-3 py-2 text-sm font-semibold text-foreground hover:bg-muted/40 transition"
            >
              Trading Desk ↗
            </a>
            <a
              href="#waitlist"
              onClick={closeMenu}
              className="sm:hidden mt-1 inline-flex justify-center rounded-full bg-gradient-gold px-4 py-2 text-sm font-semibold text-primary-foreground shadow-gold"
            >
              Join Waitlist
            </a>
            <div className="xl:hidden mt-2 px-1">
              <PriceTicker />
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
