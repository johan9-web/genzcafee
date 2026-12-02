import { useState } from "react";
import { Check } from "lucide-react";
import { Reveal, SectionLabel } from "./Motion";
import { cn } from "../utils/cn";

type Billing = "monthly" | "semester";

const tiers = [
  {
    name: "The Regular",
    tagline: "For drop-in days.",
    monthly: 0,
    features: ["Pay-as-you-go", "Free wifi", "Birthday drink"],
    cta: "Just walk in",
  },
  {
    name: "Cafe Club",
    tagline: "For the daily ritual.",
    monthly: 299,
    featured: true,
    features: [
      "10% off every order",
      "Free size upgrades",
      "1 guest pass a month",
      "₹99 happy-hour lattes",
    ],
    cta: "Join the club",
  },
  {
    name: "Study Hall",
    tagline: "For the lock-in era.",
    monthly: 699,
    features: [
      "Unlimited filter coffee",
      "20% off all food",
      "Reserved desk, Mon–Fri",
      "2 guest passes a month",
    ],
    cta: "Claim a desk",
  },
];

export function Pricing() {
  const [billing, setBilling] = useState<Billing>("monthly");

  return (
    <section id="membership" className="border-t border-ink/10 bg-cream py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <SectionLabel>Membership</SectionLabel>
            <Reveal delay={80}>
              <h2 className="mt-6 font-display text-[clamp(2rem,6.5vw,3.5rem)] font-semibold leading-[1.02] tracking-[-0.03em]">
                Regular status,
                <br />
                <span className="font-serif font-normal italic tracking-normal text-ember">
                  unlocked.
                </span>
              </h2>
            </Reveal>
          </div>

          <Reveal delay={140}>
            <div
              className="inline-flex items-center rounded-full border border-ink/12 bg-white/60 p-1"
              role="group"
              aria-label="Billing period"
            >
              {(["monthly", "semester"] as Billing[]).map((period) => (
                <button
                  key={period}
                  type="button"
                  onClick={() => setBilling(period)}
                  aria-pressed={billing === period}
                  className={cn(
                    "flex items-center gap-2 rounded-full px-5 py-2 text-[13px] font-semibold capitalize transition-all duration-300",
                    billing === period
                      ? "bg-ink text-cream"
                      : "text-ink/50 hover:text-ink"
                  )}
                >
                  {period}
                  {period === "semester" && (
                    <span
                      className={cn(
                        "rounded-full px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wide",
                        billing === "semester"
                          ? "bg-lime text-espresso"
                          : "bg-lime/60 text-espresso/70"
                      )}
                    >
                      −20%
                    </span>
                  )}
                </button>
              ))}
            </div>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-px overflow-hidden rounded-[1.75rem] border border-ink/12 bg-ink/12 lg:grid-cols-3">
          {tiers.map((tier, i) => {
            const price =
              billing === "monthly" ? tier.monthly : Math.round(tier.monthly * 0.8);
            return (
              <Reveal key={tier.name} delay={i * 100} className="h-full">
                <div
                  className={cn(
                    "flex h-full flex-col p-7 sm:p-9",
                    tier.featured ? "bg-espresso text-cream" : "bg-cream"
                  )}
                >
                  {tier.featured && (
                    <span className="mb-5 inline-flex w-fit rounded-full bg-ember px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-espresso">
                      Most popular
                    </span>
                  )}
                  <h3 className="font-display text-[1.35rem] font-semibold tracking-[-0.02em]">
                    {tier.name}
                  </h3>
                  <p
                    className={cn(
                      "mt-1.5 text-[13px]",
                      tier.featured ? "text-cream/50" : "text-muted"
                    )}
                  >
                    {tier.tagline}
                  </p>

                  <div className="mt-7 flex items-end gap-2">
                    <span
                      key={`${tier.name}-${billing}`}
                      className="animate-pop-in font-display text-[3rem] font-semibold leading-none tracking-[-0.03em]"
                    >
                      ₹{price}
                    </span>
                    <span
                      className={cn(
                        "pb-1 text-[12px]",
                        tier.featured ? "text-cream/45" : "text-muted"
                      )}
                    >
                      {tier.monthly === 0
                        ? "forever"
                        : billing === "monthly"
                          ? "/mo"
                          : "/mo · semester"}
                    </span>
                  </div>

                  <ul className="mt-8 flex-1 space-y-3">
                    {tier.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3">
                        <span
                          className={cn(
                            "mt-1 h-1 w-1 shrink-0 rounded-full",
                            tier.featured ? "bg-ember" : "bg-ember/70"
                          )}
                        />
                        <span
                          className={cn(
                            "text-[14px] leading-relaxed",
                            tier.featured ? "text-cream/80" : "text-ink/70"
                          )}
                        >
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <a
                    href="#reserve"
                    className={cn(
                      "mt-9 inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-[13px] font-semibold transition-all duration-300 active:scale-[0.98]",
                      tier.featured
                        ? "bg-ember text-espresso hover:bg-ember-deep"
                        : "border border-ink/15 text-ink hover:border-ink hover:bg-ink hover:text-cream"
                    )}
                  >
                    {tier.cta}
                    <Check className="h-3.5 w-3.5" strokeWidth={3} />
                  </a>
                </div>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={160}>
          <p className="mt-8 text-[11px] font-medium uppercase tracking-[0.2em] text-muted">
            Cancel anytime · Student ID saves an extra 10%
          </p>
        </Reveal>
      </div>
    </section>
  );
}