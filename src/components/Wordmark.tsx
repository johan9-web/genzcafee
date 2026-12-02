import { cn } from "../utils/cn";

export function Wordmark({
  className,
  accent = true,
}: {
  className?: string;
  accent?: boolean;
}) {
  return (
    <a
      href="#top"
      aria-label="The Cafe — back to top"
      className={cn("group inline-flex items-baseline", className)}
    >
      <span className="font-display text-[15px] font-medium tracking-tight sm:text-[17px]">
        the&nbsp;
      </span>
      <span className="font-serif text-[21px] italic leading-none transition-transform duration-500 group-hover:-translate-y-px sm:text-[25px]">
        cafe
      </span>
      <span
        className={cn(
          "font-display text-[15px] font-medium sm:text-[17px]",
          accent ? "text-ember" : "text-current"
        )}
      >
        .
      </span>
    </a>
  );
}
