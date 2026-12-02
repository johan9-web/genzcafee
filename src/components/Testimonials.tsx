import { Star } from "lucide-react";
import { Reveal, SectionLabel } from "./Motion";

const rowOne = [
  { text: "the cold brew cured my 8am. not sponsored, just obsessed.", name: "Maya R." },
  { text: "came for the matcha, stayed 6 hours. no notes.", name: "Jordan K." },
  { text: "the outlet-to-seat ratio here is life changing.", name: "Sam T." },
  { text: "my personality is 40% their oat latte.", name: "Taylor B." },
];

const rowTwo = [
  { text: "wifi faster than my apartment. rude, but thanks.", name: "Alex W." },
  { text: "baristas remembered my order on day two.", name: "Priya S." },
  { text: "the only place the group chat agrees on.", name: "Marcus L." },
  { text: "happy hour latte + croissant = love language.", name: "Jess D." },
];

function Card({ quote }: { quote: { text: string; name: string } }) {
  return (
    <figure className="w-[17rem] shrink-0 border-b border-ink/10 pb-5 sm:w-[21rem]">
      <div className="flex items-center gap-1" aria-label="5 out of 5 stars">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star key={i} className="h-3 w-3 fill-ember text-ember" />
        ))}
      </div>
      <blockquote className="mt-4 font-serif text-[20px] italic leading-snug text-ink/85">
        “{quote.text}”
      </blockquote>
      <figcaption className="mt-4 text-[11px] font-medium uppercase tracking-[0.18em] text-muted">
        {quote.name}
      </figcaption>
    </figure>
  );
}

function Row({ quotes, reverse }: { quotes: typeof rowOne; reverse?: boolean }) {
  return (
    <div className="marquee-pause flex overflow-hidden">
      <div
        className={`flex shrink-0 gap-12 pr-12 ${
          reverse ? "animate-marquee-reverse" : "animate-marquee"
        }`}
      >
        {[...quotes, ...quotes].map((q, i) => (
          <Card key={`${q.name}-${i}`} quote={q} />
        ))}
      </div>
    </div>
  );
}

export function Testimonials() {
  return (
    <section className="border-t border-ink/10 bg-cream py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <SectionLabel>Word on the street</SectionLabel>
            <Reveal delay={80}>
              <h2 className="mt-6 font-display text-[clamp(2rem,6.5vw,3.5rem)] font-semibold leading-[1.02] tracking-[-0.03em]">
                Locals don't
                <span className="font-serif font-normal italic tracking-normal text-ember">
                  {" "}
                  gatekeep.
                </span>
              </h2>
            </Reveal>
          </div>
          <Reveal delay={140}>
            <p className="flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.2em] text-muted">
              <span className="text-ember">★</span> 4.9 · 2,000+ reviews
            </p>
          </Reveal>
        </div>
      </div>

      <Reveal delay={200}>
        <div className="relative mt-14 space-y-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-14 bg-gradient-to-r from-cream to-transparent sm:w-28"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-14 bg-gradient-to-l from-cream to-transparent sm:w-28"
          />
          <Row quotes={rowOne} />
          <Row quotes={rowTwo} reverse />
        </div>
      </Reveal>
    </section>
  );
}