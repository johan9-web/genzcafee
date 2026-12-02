import { useEffect, useState } from "react";
import { Battery, Signal, Wifi } from "lucide-react";
import { Reveal, SectionLabel } from "./Motion";
import { cn } from "../utils/cn";

type Message = {
  from: string;
  text: string;
  me?: boolean;
  time: string;
  tone: string;
};

const script: Message[] = [
  {
    from: "maya",
    text: "where are we studying?? 📚",
    time: "4:02",
    tone: "#f4a261",
  },
  {
    from: "you",
    text: "the cafe. obvi.",
    time: "4:02",
    me: true,
    tone: "#d9f99d",
  },
  {
    from: "jordan",
    text: "oat latte szn, don't start without me 🤎",
    time: "4:03",
    tone: "#cbb28d",
  },
  {
    from: "sam",
    text: "saved the big table. pull up 📍",
    time: "4:04",
    tone: "#e76f51",
  },
];

function initials(name: string) {
  return name === "you" ? "YOU" : name[0].toUpperCase();
}

export function GroupChat() {
  const [typed, setTyped] = useState(0);

  // Stagger the messages in, like a live conversation
  useEffect(() => {
    const timers = script.map((_, i) =>
      window.setTimeout(() => setTyped(i + 1), 900 + i * 900)
    );
    return () => timers.forEach(window.clearTimeout);
  }, []);

  return (
    <section
      id="chat"
      className="border-t border-ink/10 bg-cream py-20 sm:py-28"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20">
        {/* Copy */}
        <div>
          <SectionLabel>The group chat</SectionLabel>
          <Reveal delay={80}>
            <h2 className="mt-6 font-display text-[clamp(2rem,6.5vw,3.5rem)] font-semibold leading-[1.02] tracking-[-0.03em]">
              Where every plan
              <br />
              <span className="font-serif font-normal italic tracking-normal text-ember">
                gets made.
              </span>
            </h2>
          </Reveal>
          <Reveal delay={140}>
            <p className="mt-6 max-w-xs text-[14px] leading-relaxed text-muted sm:max-w-sm sm:text-[15px]">
              Big tables, enough outlets for the whole roster, and zero side-eye
              when you stay till closing.
            </p>
          </Reveal>

          <div className="mt-9 flex flex-wrap gap-x-8 gap-y-4">
            {[
              ["12", "seats"],
              ["800", "Mbps"],
              ["11pm", "close"],
            ].map(([value, label], i) => (
              <Reveal key={label} delay={180 + i * 60}>
                <div>
                  <p className="font-display text-[1.5rem] font-semibold leading-none tracking-[-0.02em]">
                    {value}
                  </p>
                  <p className="mt-1.5 text-[10px] font-medium uppercase tracking-[0.18em] text-muted">
                    {label}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Phone mockup */}
        <Reveal delay={120}>
          <div className="relative mx-auto w-full max-w-[22rem] sm:max-w-[24rem]">
            <div
              aria-hidden="true"
              className="animate-float-slow absolute -inset-6 -z-10 rounded-[3rem] bg-gradient-to-br from-ember/15 via-transparent to-lime/25 blur-2xl"
            />

            <div className="overflow-hidden rounded-[2.25rem] border border-ink/12 bg-cream-deep shadow-[0_36px_80px_-34px_rgba(34,25,16,0.45)]">
              {/* Status bar */}
              <div className="flex items-center justify-between bg-cream-deep px-6 pb-2 pt-4">
                <span className="font-display text-[11px] font-semibold text-ink/60">
                  4:04 PM
                </span>
                <div className="flex items-center gap-1.5 text-ink/50">
                  <Signal className="h-3 w-3" />
                  <Wifi className="h-3 w-3" />
                  <Battery className="h-3.5 w-3.5" />
                </div>
              </div>

              {/* Chat header */}
              <div className="flex items-center gap-3 border-b border-ink/10 bg-cream-deep px-5 pb-3.5 pt-2">
                <div className="flex -space-x-2">
                  {script
                    .filter((m) => !m.me)
                    .map((m) => (
                      <span
                        key={m.from}
                        className="grid h-7 w-7 place-items-center rounded-full border-2 border-cream-deep font-display text-[10px] font-bold text-espresso"
                        style={{ background: m.tone }}
                        aria-hidden="true"
                      >
                        {initials(m.from)}
                      </span>
                    ))}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate font-display text-[14px] font-semibold tracking-[-0.01em]">
                    the squad 💯
                  </p>
                  <p className="text-[11px] text-muted">
                    {typed >= script.length ? "sam, jordan, maya" : "typing…"}
                  </p>
                </div>
              </div>

              {/* Messages */}
              <div className="space-y-3.5 px-4 py-5 sm:px-5">
                {script.map((msg, i) => {
                  const shown = typed > i;
                  return (
                    <div
                      key={i}
                      className={cn(
                        "flex items-end gap-2.5 transition-all duration-500",
                        msg.me && "flex-row-reverse",
                        shown
                          ? "translate-y-0 opacity-100"
                          : "translate-y-3 opacity-0"
                      )}
                    >
                      <span
                        className="grid h-7 w-7 shrink-0 place-items-center rounded-full font-display text-[10px] font-bold text-espresso"
                        style={{ background: msg.tone }}
                        aria-hidden="true"
                      >
                        {initials(msg.from)}
                      </span>
                      <div
                        className={cn(
                          "max-w-[74%] rounded-2xl px-3.5 py-2.5 shadow-sm",
                          msg.me
                            ? "rounded-br-md bg-espresso text-cream"
                            : "rounded-bl-md border border-ink/10 bg-cream text-ink/85"
                        )}
                      >
                        {!msg.me && (
                          <span className="mb-0.5 block text-[10px] font-semibold uppercase tracking-[0.12em] text-muted">
                            {msg.from}
                          </span>
                        )}
                        <p className="text-[13.5px] leading-snug">{msg.text}</p>
                        <p
                          className={cn(
                            "mt-1 text-[9px]",
                            msg.me ? "text-cream/40" : "text-ink/35"
                          )}
                        >
                          {msg.time}
                        </p>
                      </div>
                    </div>
                  );
                })}

                {/* Typing indicator */}
                <div className="flex items-center gap-2.5">
                  <span
                    className="grid h-7 w-7 shrink-0 place-items-center rounded-full font-display text-[10px] font-bold text-espresso"
                    style={{ background: "#f4a261" }}
                    aria-hidden="true"
                  >
                    M
                  </span>
                  <div className="inline-flex items-center gap-1.5 rounded-2xl rounded-bl-md border border-ink/10 bg-cream px-3.5 py-3">
                    {[0, 1, 2].map((dot) => (
                      <span
                        key={dot}
                        className="h-1.5 w-1.5 animate-bounce rounded-full bg-muted"
                        style={{
                          animationDelay: `${dot * 0.15}s`,
                          animationDuration: "1s",
                        }}
                      />
                    ))}
                  </div>
                </div>
              </div>

              {/* Composer */}
              <div className="flex items-center gap-3 border-t border-ink/10 bg-cream-deep px-5 py-4">
                <div className="flex-1 rounded-full border border-ink/10 bg-cream px-4 py-2.5 text-[13px] text-ink/35">
                  message the squad
                </div>
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-ember font-display text-[13px] font-bold text-espresso">
                  ↑
                </span>
              </div>
            </div>

            <p className="mt-5 text-center text-[10px] font-medium uppercase tracking-[0.22em] text-muted">
              Every table. Every outlet. All day.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
