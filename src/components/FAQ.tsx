import { useState } from "react";
import { Plus } from "lucide-react";
import { Reveal, SectionLabel } from "./Motion";
import { cn } from "../utils/cn";

const faqs = [
  {
    q: "Can I really camp with my laptop all day?",
    a: "Yes — laptops are always welcome and there's no time limit. During finals week we just ask that you share the big tables once you've locked in your spot.",
  },
  {
    q: "Do you have dairy-free options?",
    a: "Oat milk is our default for every drink, with almond and soy also available — never an upcharge. Our matcha and chai are fully plant-based as made.",
  },
  {
    q: "How does the 20% student discount work?",
    a: "Flash any valid student ID at the register and you get 20% off your entire order, every day. Pair it with free filter refills and study sessions basically pay for themselves.",
  },
  {
    q: "What are your hours?",
    a: "7am–11pm Sunday to Thursday, 7am–midnight Friday and Saturday. Croissants drop at 7:30am; the lo-fi playlist kicks in after 9pm.",
  },
  {
    q: "Where are you, and is there parking?",
    a: "123, 12th Main Rd, Indiranagar — a five-minute walk from the metro. Free bike parking out front, and street parking on 100 Feet Road opens up after 8pm.",
  },
  {
    q: "Can I book for a big group?",
    a: "Walk-ins are always welcome. For crews of 6+, DM us on Instagram a day ahead and we'll reserve the big table — free for members, ₹299/hr otherwise.",
  },
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="border-t border-ink/10 bg-cream py-20 sm:py-28">
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <SectionLabel>FAQ</SectionLabel>
        <Reveal delay={80}>
          <h2 className="mt-6 font-display text-[clamp(2rem,6.5vw,3.5rem)] font-semibold leading-[1.02] tracking-[-0.03em]">
            Questions?
            <br />
            <span className="font-serif font-normal italic tracking-normal text-ember">
              Answered.
            </span>
          </h2>
        </Reveal>

        <div className="mt-12 border-t border-ink/12">
          {faqs.map((faq, i) => {
            const open = openIndex === i;
            return (
              <Reveal key={faq.q} delay={i * 50}>
                <div className="border-b border-ink/12">
                  <h3>
                    <button
                      type="button"
                      id={`faq-trigger-${i}`}
                      aria-expanded={open}
                      aria-controls={`faq-panel-${i}`}
                      onClick={() => setOpenIndex(open ? null : i)}
                      className="group flex w-full items-center justify-between gap-6 py-6 text-left"
                    >
                      <span
                        className={cn(
                          "font-display text-[1.05rem] font-semibold leading-snug tracking-[-0.01em] transition-colors duration-300 sm:text-[1.2rem]",
                          open ? "text-ember" : "text-ink group-hover:text-ink/70"
                        )}
                      >
                        {faq.q}
                      </span>
                      <span
                        className={cn(
                          "grid h-8 w-8 shrink-0 place-items-center rounded-full border transition-all duration-500",
                          open
                            ? "rotate-45 border-ember bg-ember text-espresso"
                            : "border-ink/15 text-ink/50 group-hover:border-ember group-hover:text-ember"
                        )}
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </span>
                    </button>
                  </h3>
                  <div
                    id={`faq-panel-${i}`}
                    role="region"
                    aria-labelledby={`faq-trigger-${i}`}
                    className={cn(
                      "grid transition-all duration-500 ease-out",
                      open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                    )}
                  >
                    <div className="overflow-hidden">
                      <p className="max-w-xl pb-7 pr-10 text-[15px] leading-relaxed text-muted">
                        {faq.a}
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}