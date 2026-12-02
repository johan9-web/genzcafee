import { useState } from "react";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { Magnetic, Reveal } from "./Motion";
import { Wordmark } from "./Wordmark";

const ADDRESS = "123, 12th Main Rd, Indiranagar, Bengaluru 560038";

export function CTA() {
  const [copied, setCopied] = useState(false);

  const copyAddress = async () => {
    try {
      await navigator.clipboard.writeText(ADDRESS);
    } catch {
      /* clipboard unavailable */
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <section id="visit" className="relative overflow-hidden bg-espresso py-24 sm:py-36">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="animate-float-slow absolute -left-32 top-10 h-[30rem] w-[30rem] rounded-full bg-ember/22 blur-[140px]" />
        <div className="animate-float-slower absolute -right-32 bottom-0 h-[26rem] w-[26rem] rounded-full bg-lime/12 blur-[140px]" />
      </div>

      {/* Oversized watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center select-none"
      >
        <Wordmark
          accent={false}
          className="scale-[2.2] text-cream/[0.045] sm:scale-[3] lg:scale-[3.8]"
        />
      </div>

      <div className="relative mx-auto max-w-3xl px-5 text-center sm:px-8">
        <Reveal>
          <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-cream/40">
            Indiranagar · Bengaluru
          </p>
        </Reveal>

        <Reveal delay={100}>
          <h2 className="mt-8 font-display text-[clamp(2.25rem,7.5vw,4.25rem)] font-semibold leading-[1] tracking-[-0.035em] text-cream">
            Come
            <br />
            <span className="font-serif font-normal italic tracking-normal text-gradient-shimmer">
              as you are.
            </span>
          </h2>
        </Reveal>

        <Reveal delay={200}>
          <p className="mx-auto mt-8 max-w-xs text-[15px] leading-relaxed text-cream/50">
            Book ahead or just walk in. Either way, your usual is about to
            become a usual.
          </p>
        </Reveal>

        <Reveal delay={280}>
          <div className="mt-11 flex flex-wrap items-center justify-center gap-x-6 gap-y-4">
            <Magnetic>
              <a
                href="#reserve"
                className="group inline-flex items-center gap-2 rounded-full bg-ember px-8 py-4 text-sm font-semibold text-espresso transition-all duration-300 hover:bg-ember-deep hover:shadow-[0_18px_44px_-14px_rgba(255,107,53,0.75)] active:scale-[0.98]"
              >
                Reserve a table
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </Magnetic>
            <a
              href="https://www.google.com/maps/dir/?api=1&destination=Indiranagar%2C%20Bengaluru"
              target="_blank"
              rel="noreferrer"
              className="link-sweep text-sm font-medium text-cream/70 transition-colors hover:text-cream"
            >
              Get directions
            </a>
          </div>
        </Reveal>

        <Reveal delay={360}>
          <button
            type="button"
            onClick={copyAddress}
            className="mt-10 inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.18em] text-cream/35 transition-colors hover:text-cream/70"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-lime" />
                Copied
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                {ADDRESS}
              </>
            )}
          </button>
        </Reveal>
      </div>
    </section>
  );
}