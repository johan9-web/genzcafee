import { useState } from "react";
import { Plus } from "lucide-react";
import { Reveal, SectionLabel } from "./Motion";
import { cn } from "../utils/cn";

const reasons = [
  {
    n: "01",
    title: "Wifi that works",
    text: "800 Mbps and no login portal from 2009. Video calls that don't freeze, uploads that don't buffer.",
    img: "/images/vibe-latte-art.jpg",
    alt: "Barista pouring latte art",
  },
  {
    n: "02",
    title: "Open till late",
    text: "Till 11pm Sunday to Thursday, midnight on weekends. Deadline season has a home.",
    img: "/images/vibe-night.jpg",
    alt: "The Cafe glowing at night",
  },
  {
    n: "03",
    title: "Oat milk, standard",
    text: "Every drink comes oat by default — almond and soy too. No upcharge, ever, on any of them.",
    img: "/images/menu-matcha.jpg",
    alt: "Iced ceremonial matcha latte",
  },
  {
    n: "04",
    title: "Outlets everywhere",
    text: "A power point at every single seat. Your 2% battery era is officially over.",
    img: "/images/vibe-friends.jpg",
    alt: "Friends sharing a table at The Cafe",
  },
  {
    n: "05",
    title: "Student discount",
    text: "20% off your whole order, every day. Flash your ID — your wallet will thank you.",
    img: "/images/vibe-barista.jpg",
    alt: "Barista working the espresso machine",
  },
  {
    n: "06",
    title: "Stay as long as you like",
    text: "No laptop bans, no time limits, no side-eye at hour three. This is your third place.",
    img: "/images/cafe-interior.jpg",
    alt: "Sunlit interior of The Cafe",
  },
];

export function Why() {
  const [preview, setPreview] = useState(0);
  const [expanded, setExpanded] = useState<number | null>(null);

  return (
    <section id="why" className="bg-cream py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionLabel>Why it hits different</SectionLabel>
        <Reveal delay={80}>
          <h2 className="mt-6 max-w-2xl font-display text-[clamp(2rem,6.5vw,3.5rem)] font-semibold leading-[1.02] tracking-[-0.03em]">
            Six reasons your
            <br />
            group chat
            <span className="font-serif font-normal italic tracking-normal text-ember">
              {" "}
              agrees.
            </span>
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-10 lg:grid-cols-[1.25fr_0.75fr] lg:gap-16">
          {/* Index list */}
          <ul className="border-t border-ink/12">
            {reasons.map((reason, i) => {
              const open = expanded === i;
              return (
                <Reveal as="li" key={reason.n} delay={i * 60}>
                  <div className="border-b border-ink/12">
                    <button
                      type="button"
                      onMouseEnter={() => setPreview(i)}
                      onFocus={() => setPreview(i)}
                      onClick={() => setExpanded(open ? null : i)}
                      aria-expanded={open}
                      aria-controls={`why-panel-${i}`}
                      className="group flex w-full items-center gap-5 py-6 text-left sm:gap-7"
                    >
                      <span className="font-display text-[11px] font-semibold tracking-[0.14em] text-muted transition-colors group-hover:text-ember">
                        {reason.n}
                      </span>
                      <span
                        className={cn(
                          "flex-1 font-display text-[1.35rem] font-semibold leading-tight tracking-[-0.02em] transition-all duration-500 sm:text-[1.75rem]",
                          open
                            ? "text-ember"
                            : "text-ink group-hover:translate-x-2 group-hover:text-ink"
                        )}
                      >
                        {reason.title}
                      </span>
                      <span
                        className={cn(
                          "grid h-9 w-9 shrink-0 place-items-center rounded-full border transition-all duration-500",
                          open
                            ? "rotate-45 border-ember bg-ember text-espresso"
                            : "border-ink/15 text-ink/50 group-hover:border-ember group-hover:text-ember"
                        )}
                      >
                        <Plus className="h-4 w-4" />
                      </span>
                    </button>

                    {/* Expandable detail */}
                    <div
                      id={`why-panel-${i}`}
                      className={cn(
                        "grid transition-all duration-500 ease-out",
                        open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                      )}
                    >
                      <div className="overflow-hidden">
                        <div className="pb-7 pl-0 pr-2 sm:pl-[3.4rem]">
                          <p className="max-w-md text-[15px] leading-relaxed text-muted">
                            {reason.text}
                          </p>
                          <div className="mt-5 overflow-hidden rounded-2xl lg:hidden">
                            <img
                              src={reason.img}
                              alt={reason.alt}
                              loading="lazy"
                              className="h-56 w-full object-cover"
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </ul>

          {/* Sticky preview (desktop) */}
          <div className="hidden lg:block">
            <div className="sticky top-28">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[1.75rem] border border-ink/10 bg-cream-deep">
                {reasons.map((reason, i) => (
                  <img
                    key={reason.n}
                    src={reason.img}
                    alt={reason.alt}
                    loading="lazy"
                    aria-hidden={i !== preview}
                    className={cn(
                      "absolute inset-0 h-full w-full object-cover transition-all duration-700",
                      i === preview
                        ? "scale-100 opacity-100"
                        : "scale-105 opacity-0"
                    )}
                  />
                ))}
                <div className="absolute inset-0 bg-gradient-to-t from-espresso/55 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6">
                  <p className="font-display text-2xl font-semibold leading-none text-cream">
                    {reasons[preview].n}
                  </p>
                  <p className="font-serif text-xl italic text-cream/85">
                    {reasons[preview].title}
                  </p>
                </div>
              </div>
              <p className="mt-4 text-[11px] font-medium uppercase tracking-[0.2em] text-muted">
                Hover a row to preview
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}