import { useEffect, useRef } from "react";
import { ArrowRight, Star, X } from "lucide-react";
import { cn } from "../utils/cn";

type OrderModalProps = {
  open: boolean;
  itemName: string | null;
  onClose: () => void;
};

const partners = [
  {
    name: "Swiggy",
    href: "https://www.swiggy.com/",
    bg: "bg-[#fc8019]",
    hover: "hover:bg-[#e8720f]",
    rating: "4.8",
    time: "30–35 min",
  },
  {
    name: "Zomato",
    href: "https://www.zomato.com/",
    bg: "bg-[#e23744]",
    hover: "hover:bg-[#c92a37]",
    rating: "4.7",
    time: "25–30 min",
  },
];

export function OrderModal({ open, itemName, onClose }: OrderModalProps) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    const t = window.setTimeout(() => closeRef.current?.focus(), 60);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      window.clearTimeout(t);
    };
  }, [open, onClose]);

  return (
    <div
      className={cn(
        "fixed inset-0 z-[80] flex items-end justify-center p-4 transition-all duration-300 sm:items-center",
        open ? "visible opacity-100" : "invisible opacity-0"
      )}
      role="dialog"
      aria-modal="true"
      aria-labelledby="order-modal-title"
      aria-hidden={!open}
    >
      <button
        type="button"
        aria-label="Close order options"
        onClick={onClose}
        tabIndex={-1}
        className="absolute inset-0 h-full w-full cursor-default bg-espresso/75 backdrop-blur-sm"
      />

      <div
        className={cn(
          "relative w-full max-w-sm rounded-[1.75rem] border border-ink/10 bg-cream p-7 shadow-2xl transition-all duration-500 sm:max-w-md sm:p-8",
          open ? "translate-y-0 scale-100" : "translate-y-8 scale-95"
        )}
      >
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full border border-ink/10 text-ink/50 transition-colors hover:bg-ink/5 hover:text-ink"
          aria-label="Close"
        >
          <X className="h-4 w-4" />
        </button>

        <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-ember-deep">
          Order online
        </p>

        <h2
          id="order-modal-title"
          ref={titleRef}
          className="mt-4 pr-10 font-display text-[1.5rem] font-semibold leading-tight tracking-[-0.02em]"
        >
          {itemName ? (
            <>
              {itemName}
              <span className="block font-serif text-[1.35rem] font-normal italic tracking-normal text-muted">
                to your door.
              </span>
            </>
          ) : (
            <>
              Your usual,
              <span className="block font-serif text-[1.35rem] font-normal italic tracking-normal text-muted">
                delivered.
              </span>
            </>
          )}
        </h2>

        <div className="mt-7 space-y-2.5">
          {partners.map((partner) => (
            <a
              key={partner.name}
              href={partner.href}
              target="_blank"
              rel="noreferrer"
              className={cn(
                "group flex items-center justify-between gap-4 rounded-2xl px-5 py-4 text-white transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg",
                partner.bg,
                partner.hover
              )}
            >
              <span>
                <span className="block font-display text-[17px] font-bold tracking-[-0.01em]">
                  {partner.name}
                </span>
                <span className="mt-0.5 flex items-center gap-1.5 text-[12px] text-white/85">
                  <Star className="h-3 w-3 fill-current" />
                  {partner.rating}
                  <span>·</span>
                  {partner.time}
                </span>
              </span>
              <ArrowRight className="h-5 w-5 shrink-0 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
          ))}
        </div>

        <p className="mt-6 text-center text-[11px] leading-relaxed text-muted">
          Opens in a new tab · search “The Cafe” in the app
        </p>
      </div>
    </div>
  );
}