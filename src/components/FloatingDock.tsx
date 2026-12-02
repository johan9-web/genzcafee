import { useEffect, useState } from "react";
import { ArrowUp, Dices } from "lucide-react";
import { randomDrink } from "../data/drinks";
import { cn } from "../utils/cn";

export function FloatingDock({
  onSurprise,
}: {
  onSurprise: (name: string) => void;
}) {
  const [past, setPast] = useState(false);
  const [deep, setDeep] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setPast(window.scrollY > 480);
      setDeep(window.scrollY > 900);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const toTop = () => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
  };

  return (
    <div className="fixed bottom-5 right-4 z-[60] flex flex-col items-end gap-2.5 sm:right-6">
      <button
        type="button"
        onClick={toTop}
        aria-label="Back to top"
        tabIndex={deep ? 0 : -1}
        className={cn(
          "glass grid h-11 w-11 place-items-center rounded-full border border-ink/10 text-ink shadow-lg transition-all duration-500 hover:bg-ink hover:text-cream",
          deep
            ? "translate-y-0 opacity-100"
            : "pointer-events-none translate-y-3 opacity-0"
        )}
      >
        <ArrowUp className="h-4 w-4" />
      </button>

      <button
        type="button"
        onClick={() => onSurprise(randomDrink().name)}
        aria-label="Surprise me with a random drink"
        tabIndex={past ? 0 : -1}
        className={cn(
          "group flex items-center gap-2 rounded-full bg-ember py-3 pl-4 pr-5 text-[12px] font-semibold text-espresso shadow-[0_14px_36px_-12px_rgba(255,107,53,0.8)] transition-all duration-500 hover:bg-ember-deep active:scale-95",
          past
            ? "translate-y-0 opacity-100"
            : "pointer-events-none translate-y-3 opacity-0"
        )}
      >
        <Dices className="h-4 w-4 transition-transform duration-500 group-hover:rotate-180" />
        surprise me
      </button>
    </div>
  );
}
