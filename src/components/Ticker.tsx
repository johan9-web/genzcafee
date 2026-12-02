import { cn } from "../utils/cn";

export function Ticker({
  items,
  dark = false,
  reverse = false,
  className,
}: {
  items: string[];
  dark?: boolean;
  reverse?: boolean;
  className?: string;
}) {
  const doubled = [...items, ...items];
  return (
    <div
      aria-hidden="true"
      className={cn(
        "overflow-hidden border-y py-3.5",
        dark ? "border-white/10 bg-espresso" : "border-ink/10 bg-cream",
        className
      )}
    >
      <div className="marquee-pause flex overflow-hidden">
        <div
          className={cn(
            "flex shrink-0 items-center",
            reverse ? "animate-marquee-reverse" : "animate-marquee"
          )}
        >
          {doubled.map((item, i) => (
            <span
              key={i}
              className={cn(
                "flex items-center text-[11px] font-medium uppercase tracking-[0.24em]",
                dark ? "text-cream/45" : "text-ink/45"
              )}
            >
              <span className="whitespace-nowrap px-7">{item}</span>
              <span className="text-ember">✦</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
