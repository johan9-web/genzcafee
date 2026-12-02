import { useCallback, useEffect, useState } from "react";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { Stats } from "./components/Stats";
import { GroupChat } from "./components/GroupChat";
import { Vibe } from "./components/Vibe";
import { Why } from "./components/Why";
import { MenuShowcase } from "./components/MenuShowcase";
import { OrderOnline } from "./components/OrderOnline";
import { Testimonials } from "./components/Testimonials";
import { Pricing } from "./components/Pricing";
import { Reservation } from "./components/Reservation";
import { FAQ } from "./components/FAQ";
import { CTA } from "./components/CTA";
import { Footer } from "./components/Footer";
import { OrderModal } from "./components/OrderModal";
import { Ticker } from "./components/Ticker";
import { Playground } from "./components/Playground";
import { FloatingDock } from "./components/FloatingDock";

export default function App() {
  const [orderItem, setOrderItem] = useState<string | null>(null);
  const [orderOpen, setOrderOpen] = useState(false);
  const [progress, setProgress] = useState(0);

  const openOrder = useCallback((itemName: string) => {
    setOrderItem(itemName);
    setOrderOpen(true);
  }, []);

  const closeOrder = useCallback(() => setOrderOpen(false), []);

  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const doc = document.documentElement;
        const scrollable = doc.scrollHeight - doc.clientHeight;
        setProgress(scrollable > 0 ? (doc.scrollTop / scrollable) * 100 : 0);
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="min-h-screen bg-cream">
      <a
        href="#main"
        className="fixed left-4 top-4 z-[95] -translate-y-24 rounded-full bg-espresso px-5 py-2.5 text-sm font-semibold text-cream transition-transform focus:translate-y-0"
      >
        Skip to content
      </a>

      {/* Scroll progress */}
      <div
        aria-hidden="true"
        className="fixed inset-x-0 top-0 z-[55] h-[2px] bg-transparent"
      >
        <div
          className="h-full bg-ember transition-[width] duration-150 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="grain-overlay" aria-hidden="true" />

      <Navbar />
      <main id="main">
        <Hero />
        <Stats />
        <Ticker
          items={[
            "oat milk standard",
            "open till late",
            "free wifi",
            "baked at sunrise",
            "student 20% off",
            "good vibes only",
          ]}
        />
        <GroupChat />
        <Vibe />
        <Why />
        <Playground onOrder={openOrder} />
        <MenuShowcase onOrder={openOrder} />
        <OrderOnline />
        <Testimonials />
        <Pricing />
        <Ticker
          dark
          reverse
          items={[
            "book ahead",
            "walk-ins welcome",
            "big table energy",
            "free cookie with code",
            "show up hungry",
          ]}
        />
        <Reservation />
        <FAQ />
        <CTA />
      </main>
      <Footer />
      <FloatingDock onSurprise={openOrder} />
      <OrderModal open={orderOpen} itemName={orderItem} onClose={closeOrder} />
    </div>
  );
}