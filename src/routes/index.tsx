import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import {
  Problem,
  WhyGold,
  Features,
  ProductPreview,
  Waitlist,
  Footer,
} from "@/components/Sections";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main>
        <Hero />
        <Problem />
        <WhyGold />
        <Features />
        <ProductPreview />
        <Waitlist />
      </main>
      <Footer />
    </div>
  );
}
