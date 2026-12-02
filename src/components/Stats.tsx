import { CountUp, Reveal } from "./Motion";

const stats = [
  { value: 4.9, decimals: 1, suffix: "", label: "average rating" },
  { value: 12, decimals: 0, suffix: "k+", label: "students fuelled" },
  { value: 38, decimals: 0, suffix: "k", label: "cups poured this year" },
  { value: 11, decimals: 0, suffix: "pm", label: "open till" },
];

export function Stats() {
  return (
    <section aria-label="The Cafe by the numbers">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-20">
        <div className="grid grid-cols-2 gap-y-10 border-y border-ink/10 py-10 sm:py-12 lg:grid-cols-4">
          {stats.map((stat, i) => (
            <Reveal
              key={stat.label}
              delay={i * 80}
              className={
                i > 0 ? "lg:border-l lg:border-ink/10 lg:pl-8" : undefined
              }
            >
              <div className="px-1 lg:px-0">
                <p className="font-display text-[2.6rem] font-semibold leading-none tracking-[-0.03em] text-ink sm:text-[3.25rem]">
                  <CountUp
                    value={stat.value}
                    decimals={stat.decimals}
                    suffix={stat.suffix}
                  />
                </p>
                <p className="mt-2.5 text-[11px] font-medium uppercase tracking-[0.18em] text-muted">
                  {stat.label}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}