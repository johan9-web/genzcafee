import { useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowUpRight, Star } from "lucide-react";
import { Magnetic, SplitText } from "./Motion";
import { Wordmark } from "./Wordmark";

function useOpenStatus() {
  const [status] = useState(() => {
    try {
      const parts = new Intl.DateTimeFormat("en-IN", {
        timeZone: "Asia/Kolkata",
        hour: "numeric",
        hour12: false,
        weekday: "short",
      }).formatToParts(new Date());
      const hour = Number(
        parts.find((part) => part.type === "hour")?.value ?? "12"
      );
      const day = parts.find((part) => part.type === "weekday")?.value ?? "";
      const late = day === "Fri" || day === "Sat";
      const close = late ? 24 : 23;
      if (hour >= 7 && hour < close) {
        return {
          open: true,
          text: late ? "Open now · till 12" : "Open now · till 11",
        };
      }
      return { open: false, text: "Opens 7am" };
    } catch {
      return { open: true, text: "Open till 11" };
    }
  });
  return status;
}

export function Hero() {
  const glowRef = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const status = useOpenStatus();

  useEffect(() => {
    const t = window.setTimeout(() => setReady(true), 100);
    return () => window.clearTimeout(t);
  }, []);

  useEffect(() => {
    const glow = glowRef.current;
    if (!glow) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    const onMove = (e: MouseEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        glow.style.transform = `translate3d(${e.clientX - 260}px, ${e.clientY - 260}px, 0)`;
      });
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section
      id="top"
      className="relative isolate overflow-hidden bg-espresso text-cream"
    >
      {/* Ambient layers */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <img
          src="/images/cafe-interior.jpg"
          alt=""
          className="absolute inset-0 h-full w-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-espresso/75 via-espresso/55 to-espresso" />
        <div className="animate-float-slow absolute -left-40 top-0 h-[32rem] w-[32rem] rounded-full bg-ember/20 blur-[140px]" />
        <div className="animate-float-slower absolute -right-48 bottom-0 h-[28rem] w-[28rem] rounded-full bg-[#8a5a2b]/25 blur-[150px]" />
        <div
          ref={glowRef}
          className="absolute left-0 top-0 hidden h-[520px] w-[520px] rounded-full bg-ember/12 blur-[120px] transition-transform duration-300 ease-out lg:block"
        />
      </div>

      <div className="mx-auto max-w-7xl px-5 pb-16 pt-32 sm:px-8 sm:pb-20 sm:pt-40 lg:pt-44">
        {/* eyebrow */}
        <div className={ready ? "animate-rise" : "opacity-0"}>
          <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] font-medium uppercase tracking-[0.28em] text-cream/45">
            <span className="relative flex h-1.5 w-1.5">
              <span className={`absolute inline-flex h-full w-full animate-ping rounded-full ${status.open ? "bg-lime" : "bg-ember"} opacity-70`} />
              <span className={`relative inline-flex h-1.5 w-1.5 rounded-full ${status.open ? "bg-lime" : "bg-ember"}`} />
            </span>
            Indiranagar · Bengaluru
            <span className="text-cream/20">/</span>
            {status.text}
          </p>
        </div>

        <div className="mt-10 grid items-end gap-12 lg:mt-16 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          {/* Headline */}
          <div>
            <h1 className="font-display text-[clamp(2.25rem,7.5vw,4.5rem)] font-semibold leading-[1] tracking-[-0.035em]">
              <SplitText text="Coffee worth" delay={150} />
              <br />
              <SplitText text="leaving the" delay={300} />
              <br />
              <span className="word-mask">
                <span
                  className="word-inner font-serif font-normal italic tracking-normal text-gradient-shimmer"
                  style={{ animationDelay: "450ms" }}
                >
                  house&nbsp;for.
                </span>
              </span>
            </h1>

            <p
              className={`mt-8 max-w-sm text-[15px] leading-relaxed text-cream/55 sm:text-base ${
                ready ? "animate-rise" : "opacity-0"
              }`}
              style={{ animationDelay: "700ms" }}
            >
              Small-batch coffee in Indiranagar. Come as you are — stay as
              long as you like.
            </p>

            <div
              className={`mt-10 flex flex-wrap items-center gap-x-6 gap-y-4 ${
                ready ? "animate-rise" : "opacity-0"
              }`}
              style={{ animationDelay: "820ms" }}
            >
              <Magnetic>
                <a
                  href="#reserve"
                  className="group inline-flex items-center gap-2 rounded-full bg-ember px-7 py-3.5 text-sm font-semibold text-espresso transition-all duration-300 hover:bg-ember-deep hover:shadow-[0_16px_44px_-14px_rgba(255,107,53,0.75)] active:scale-[0.98]"
                >
                  Book a table
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </Magnetic>
              <a
                href="#menu"
                className="link-sweep text-sm font-medium text-cream/75 transition-colors hover:text-cream"
              >
                See the menu
              </a>
              <a
                href="#order"
                className="text-sm font-medium text-cream/40 transition-colors hover:text-ember"
              >
                or get it delivered
              </a>
            </div>
          </div>

          {/* Visual — with swinging glass chips */}
          <div
            className={`relative ${ready ? "animate-rise" : "opacity-0"}`}
            style={{ animationDelay: "500ms" }}
          >
            <div className="relative">
              <div
                aria-hidden="true"
                className="absolute -inset-8 -z-10 rounded-[3rem] bg-gradient-to-tr from-ember/25 via-transparent to-lime/10 blur-3xl"
              />

              <div className="relative overflow-hidden rounded-[1.75rem] border border-white/10 shadow-[0_40px_90px_-40px_rgba(0,0,0,0.85)] sm:rounded-t-[8rem] sm:rounded-b-[2rem]">
                <img
                  src="/images/hero-latte.jpg"
                  alt="Iced brown sugar oat latte on a travertine counter in morning light"
                  className="h-[19rem] w-full object-cover sm:h-[24rem] lg:h-[27rem]"
                  fetchPriority="high"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-espresso/60 via-transparent to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5">
                  <div>
                    <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-cream/50">
                      House favourite
                    </p>
                    <p className="mt-1 font-display text-base font-semibold leading-snug">
                      Brown sugar oat latte
                    </p>
                  </div>
                  <span className="shrink-0 rounded-full bg-cream/95 px-3 py-1.5 font-display text-sm font-semibold text-ink">
                    &#8377;249
                  </span>
                </div>
              </div>

              {/* Swinging glass chip — left */}
              <div className="glass-dark animate-float-slow absolute -left-3 top-14 rounded-2xl border border-white/15 px-4 py-3 shadow-xl sm:-left-10 sm:top-20">
                <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-cream/45">
                  Brewed with
                </p>
                <p className="mt-0.5 font-display text-[13px] font-semibold text-cream">
                  100% good energy
                </p>
              </div>

              {/* Swinging glass chip — right */}
              <div className="glass-dark animate-float-slower absolute -right-3 bottom-24 rounded-2xl border border-white/15 px-4 py-3 shadow-xl sm:-right-9">
                <div className="flex items-center gap-2.5">
                  <span className="grid h-8 w-8 place-items-center rounded-full bg-lime/20 text-lime">
                    <Star className="h-3.5 w-3.5 fill-current" />
                  </span>
                  <div>
                    <p className="font-display text-[13px] font-semibold leading-none text-cream">
                      4.9 on Google
                    </p>
                    <p className="mt-1 text-[10px] text-cream/50">
                      #1 in Indiranagar
                    </p>
                  </div>
                </div>
              </div>

              {/* Rotating seal */}
              <div className="absolute -right-2 -top-7 sm:-right-7 sm:-top-9">
                <div className="relative grid h-20 w-20 place-items-center rounded-full border border-white/15 bg-espresso/70 backdrop-blur-md sm:h-24 sm:w-24">
                  <svg
                    viewBox="0 0 100 100"
                    className="animate-spin-slow absolute inset-1.5 h-[calc(100%-12px)] w-[calc(100%-12px)]"
                    aria-hidden="true"
                  >
                    <defs>
                      <path
                        id="seal-path"
                        d="M50,50 m-37,0 a37,37 0 1,1 74,0 a37,37 0 1,1 -74,0"
                      />
                    </defs>
                    <text
                      className="fill-cream"
                      style={{
                        fontSize: "8.4px",
                        fontWeight: 600,
                        letterSpacing: "0.2em",
                        fontFamily: "var(--font-display)",
                      }}
                    >
                      <textPath href="#seal-path">
                        STAY A WHILE &#8226; GOOD COFFEE &#8226;
                      </textPath>
                    </text>
                  </svg>
                  <span className="font-serif text-2xl italic text-ember sm:text-3xl">
                    c
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Minimal scroll cue + stat line */}
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-8 gap-y-3 px-5 py-5 sm:px-8">
          <a
            href="#vibe"
            className="group inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.22em] text-cream/40 transition-colors hover:text-cream"
          >
            Scroll
            <ArrowDown className="h-3.5 w-3.5 animate-bounce" />
          </a>
          <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-cream/40">
            2,000+ reviews
          </p>
        </div>
      </div>

      {/* Oversized watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-6 left-1/2 -z-10 hidden -translate-x-1/2 select-none lg:block"
      >
        <Wordmark accent={false} className="scale-[3.4] text-cream/[0.04]" />
      </div>
    </section>
  );
}