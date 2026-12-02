import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { cn } from "../utils/cn";
import { Wordmark } from "./Wordmark";

const leftLinks = [
  { label: "Vibe", href: "#vibe" },
  { label: "Menu", href: "#menu" },
];

const rightLinks = [
  { label: "Play", href: "#play" },
  { label: "Order online", href: "#order" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="mx-auto max-w-7xl px-4 pt-3 sm:px-8 sm:pt-4">
        <div
          className={cn(
            "flex items-center gap-2 rounded-full border px-3 py-2 transition-all duration-500 sm:px-4 sm:py-2.5",
            scrolled
              ? "glass border-ink/10 shadow-[0_10px_36px_-16px_rgba(34,25,16,0.3)]"
              : "border-white/10 bg-white/[0.04] backdrop-blur-md"
          )}
        >
          {/* Left rail */}
          <div className="flex flex-1 items-center gap-1">
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className={cn(
                "grid h-9 w-9 place-items-center rounded-full border transition-colors lg:hidden",
                scrolled
                  ? "border-ink/10 text-ink hover:bg-ink/5"
                  : "border-white/15 text-cream hover:bg-white/10"
              )}
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={open ? "Close menu" : "Open menu"}
            >
              {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
            <nav
              className="hidden items-center gap-1 lg:flex"
              aria-label="Primary"
            >
              {leftLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "rounded-full px-3.5 py-1.5 text-[13px] font-medium tracking-wide transition-colors",
                    scrolled
                      ? "text-ink/60 hover:bg-ink/5 hover:text-ink"
                      : "text-cream/60 hover:bg-white/10 hover:text-cream"
                  )}
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          {/* Centered wordmark */}
          <Wordmark className={scrolled ? "text-ink" : "text-cream"} />

          {/* Right rail */}
          <div className="flex flex-1 items-center justify-end gap-1.5">
            <nav
              className="hidden items-center gap-1 lg:flex"
              aria-label="Secondary"
            >
              {rightLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "rounded-full px-3.5 py-1.5 text-[13px] font-medium tracking-wide transition-colors",
                    scrolled
                      ? "text-ink/60 hover:bg-ink/5 hover:text-ink"
                      : "text-cream/60 hover:bg-white/10 hover:text-cream"
                  )}
                >
                  {link.label}
                </a>
              ))}
            </nav>
            <a
              href="#reserve"
              className={cn(
                "group inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-[13px] font-semibold transition-all duration-300",
                scrolled
                  ? "bg-ink text-cream hover:bg-ember hover:text-espresso"
                  : "bg-cream text-espresso hover:bg-ember"
              )}
            >
              Book
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </div>

        {/* Mobile drawer */}
        <div
          id="mobile-nav"
          className={cn(
            "overflow-hidden rounded-3xl border shadow-xl transition-all duration-500 lg:hidden",
            scrolled
              ? "glass border-ink/10"
              : "border-white/10 bg-espresso/90 backdrop-blur-xl",
            open ? "mt-2 max-h-80 opacity-100" : "max-h-0 border-transparent opacity-0"
          )}
        >
          <nav
            className="flex flex-col gap-0.5 p-3"
            aria-label="Mobile navigation"
          >
            {[...leftLinks, ...rightLinks, { label: "Reserve", href: "#reserve" }, { label: "Membership", href: "#membership" }].map(
              (link) => (
                <a
                  key={link.href + link.label}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "rounded-2xl px-4 py-3 text-[15px] font-medium transition-colors",
                    scrolled
                      ? "text-ink/75 hover:bg-ink/5 hover:text-ink"
                      : "text-cream/75 hover:bg-white/10 hover:text-cream"
                  )}
                >
                  {link.label}
                </a>
              )
            )}
          </nav>
        </div>
      </div>
    </header>
  );
}

export { Wordmark };