import { ArrowUpRight } from "lucide-react";
import { Magnetic, Reveal, SectionLabel } from "./Motion";
import { cn } from "../utils/cn";

const partners = [
  {
    name: "Swiggy",
    href: "https://www.swiggy.com/",
    rating: "4.8",
    time: "30–35 min",
    bg: "bg-[#fc8019]",
    hoverBg: "group-hover:bg-[#fc8019]",
  },
  {
    name: "Zomato",
    href: "https://www.zomato.com/",
    rating: "4.7",
    time: "25–30 min",
    bg: "bg-[#e23744]",
    hoverBg: "group-hover:bg-[#e23744]",
  },
];

export function OrderOnline() {
  return (
    <section id="order" className="relative bg-cream-deep py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <SectionLabel>Order online</SectionLabel>
            <Reveal delay={80}>
              <h2 className="mt-6 font-display text-[clamp(2rem,6.5vw,3.5rem)] font-semibold leading-[1.02] tracking-[-0.03em]">
                Your couch
                <br />
                <span className="font-serif font-normal italic tracking-normal text-ember">
                  called.
                </span>
              </h2>
            </Reveal>
            <Reveal delay={140}>
              <p className="mt-6 max-w-xs text-[15px] leading-relaxed text-muted">
                Same recipes, packed to travel. Search “The Cafe” in your app.
              </p>
            </Reveal>
            <Reveal delay={200}>
              <p className="mt-8 text-[11px] font-medium uppercase tracking-[0.2em] text-ember-deep">
                Free delivery over ₹299
              </p>
            </Reveal>
          </div>

          <div className="space-y-4 sm:space-y-5">
            {partners.map((partner, i) => (
              <Reveal key={partner.name} delay={i * 120}>
                <Magnetic strength={5} className="block">
                  <a
                    href={partner.href}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center justify-between gap-6 rounded-[1.5rem] border border-ink/10 bg-white/60 px-6 py-7 transition-all duration-500 hover:bg-cream sm:px-9 sm:py-9"
                  >
                    <div className="flex items-center gap-6 sm:gap-8">
                      <span
                        className={cn(
                          "grid h-11 w-11 shrink-0 place-items-center rounded-full font-display text-lg font-bold text-white transition-transform duration-500 group-hover:scale-110 sm:h-14 sm:w-14",
                          partner.bg
                        )}
                        aria-hidden="true"
                      >
                        {partner.name[0]}
                      </span>
                      <div>
                        <h3 className="font-display text-[1.5rem] font-semibold leading-none tracking-[-0.02em] sm:text-[2rem]">
                          {partner.name}
                        </h3>
                        <p className="mt-2 flex items-center gap-2 text-[12px] font-medium text-muted">
                          <span className="text-ember">★</span>
                          {partner.rating}
                          <span className="text-ink/20">·</span>
                          {partner.time}
                        </p>
                      </div>
                    </div>
                    <span
                      className={cn(
                        "grid h-11 w-11 shrink-0 place-items-center rounded-full border border-ink/12 text-ink transition-all duration-500",
                        partner.hoverBg,
                        "group-hover:border-transparent group-hover:text-white"
                      )}
                    >
                      <ArrowUpRight className="h-5 w-5 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </a>
                </Magnetic>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}