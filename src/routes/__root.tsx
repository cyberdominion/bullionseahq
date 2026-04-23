import { Outlet, Link, createRootRoute, HeadContent, Scripts } from "@tanstack/react-router";

import appCss from "../styles.css?url";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Bullion Sea — Protect Your Wealth with Digital Gold" },
      {
        name: "description",
        content:
          "Buy, track, and secure digital gold in seconds. Bullion Sea is the modern way to hedge inflation with real XAU-backed holdings.",
      },
      { property: "og:title", content: "Bullion Sea — Protect Your Wealth with Digital Gold" },
      {
        property: "og:description",
        content: "Protect your wealth with digital gold. Live prices, instant trades, full control.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Bullion Sea — Protect Your Wealth with Digital Gold" },
      { name: "description", content: "Bullion Sea is a digital gold trading platform for wealth protection." },
      { property: "og:description", content: "Bullion Sea is a digital gold trading platform for wealth protection." },
      { name: "twitter:description", content: "Bullion Sea is a digital gold trading platform for wealth protection." },
      { property: "og:image", content: "https://storage.googleapis.com/gpt-engineer-file-uploads/v9c6imw9iqR2Eggp7uxmaG6EF0K3/social-images/social-1776877711627-ChatGPT_Image_Apr_15,_2026,_03_57_16_AM.webp" },
      { name: "twitter:image", content: "https://storage.googleapis.com/gpt-engineer-file-uploads/v9c6imw9iqR2Eggp7uxmaG6EF0K3/social-images/social-1776877711627-ChatGPT_Image_Apr_15,_2026,_03_57_16_AM.webp" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", type: "image/jpeg", href: "/logo.jpg" },
      { rel: "shortcut icon", href: "/logo.jpg" },
      { rel: "apple-touch-icon", href: "/logo.jpg" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Playfair+Display:wght@600;700;800&display=swap",
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  return <Outlet />;
}
