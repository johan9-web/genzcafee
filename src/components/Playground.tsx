import { useEffect, useState } from "react";
import {
  ArrowLeft,
  ArrowUpRight,
  BatteryMedium,
  Candy,
  Check,
  Coffee,
  Flame,
  Laptop,
  Leaf,
  Moon,
  Pause,
  Play,
  RotateCcw,
  Scale,
  Sparkles,
  Crown,
  PartyPopper,
  Stamp,
  Sun,
  Trophy,
  Sunrise,
  Timer,
  Vote,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { Reveal, SectionLabel } from "./Motion";
import { burstConfetti } from "../utils/confetti";
import { getDrink } from "../data/drinks";
import { cn } from "../utils/cn";

/* ————————————————————————— 1 · Drink finder quiz ————————————————————————— */

type QuizAnswers = Partial<Record<"vibe" | "caf" | "sweet", string>>;

const QUIZ_STEPS: {
  key: keyof QuizAnswers;
  question: string;
  options: { value: string; label: string; sub: string; icon: LucideIcon }[];
}[] = [
  {
    key: "vibe",
    question: "First — what's the vibe?",
    options: [
      { value: "grind", label: "Lock-in grind", sub: "deadlines don't scare me", icon: Laptop },
      { value: "slow", label: "Slow morning", sub: "no alarms were harmed", icon: Sunrise },
      { value: "late", label: "Late-night yap", sub: "one more hour, promise", icon: Moon },
      { value: "golden", label: "Golden hour", sub: "romanticise everything", icon: Sun },
    ],
  },
  {
    key: "caf",
    question: "How much caffeine are we talking?",
    options: [
      { value: "full", label: "Full send", sub: "heart rate: up", icon: Zap },
      { value: "half", label: "Half-caf", sub: "balanced, like me", icon: BatteryMedium },
      { value: "none", label: "Skip it", sub: "flavour over fuel", icon: Leaf },
    ],
  },
  {
    key: "sweet",
    question: "And the flavour profile?",
    options: [
      { value: "sweet", label: "Sweet tooth", sub: "dessert, but a drink", icon: Candy },
      { value: "balanced", label: "Balanced", sub: "nothing too loud", icon: Scale },
      { value: "bold", label: "Bold & bitter", sub: "black. almost.", icon: Flame },
    ],
  },
];

const VIBE_TAGLINES: Record<string, string> = {
  grind: "engineered for deep work",
  slow: "sip slow, stay soft",
  late: "night-owl approved",
  golden: "golden hour in a glass",
};

function pickDrink(a: QuizAnswers): string {
  if (a.caf === "none")
    return a.sweet === "sweet" ? "Biscoff Milkshake" : "Aam Panna Cooler";
  if (a.sweet === "sweet")
    return a.caf === "full" ? "Brown Sugar Oat Latte" : "Strawberry Matcha Cloud";
  if (a.sweet === "bold")
    return a.caf === "full" ? "Slow-Steep Cold Brew" : "Dirty Matcha";
  return a.caf === "full" ? "Ceremonial Matcha Latte" : "Classic Cappuccino";
}

function DrinkFinder({ onOrder }: { onOrder: (name: string) => void }) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<QuizAnswers>({});
  const done = step >= QUIZ_STEPS.length;
  const result = done ? getDrink(pickDrink(answers)) : null;

  useEffect(() => {
    if (done) burstConfetti({ count: 70 });
  }, [done]);

  const choose = (value: string) => {
    setAnswers((prev) => ({ ...prev, [QUIZ_STEPS[step].key]: value }));
    setStep((s) => s + 1);
  };

  const reset = () => {
    setStep(0);
    setAnswers({});
  };

  if (done && result) {
    return (
      <div className="animate-pop-in mx-auto max-w-md py-4 text-center">
        <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-ember-deep">
          Your match
        </p>
        <h3 className="mt-4 font-display text-[2rem] font-semibold leading-tight tracking-[-0.02em] sm:text-[2.5rem]">
          {result.name}
        </h3>
        <p className="mt-2 font-serif text-[19px] italic text-ember">
          {VIBE_TAGLINES[answers.vibe ?? "golden"]}
        </p>
        <p className="mt-3 text-[14px] text-muted">{result.blurb}</p>
        <p className="mt-4 inline-block rounded-full bg-espresso px-4 py-1.5 font-display text-[15px] font-semibold text-cream">
          ₹{result.price}
        </p>
        <div className="mt-7 flex flex-col items-center gap-3">
          <button
            type="button"
            onClick={() => onOrder(result.name)}
            className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-ember px-8 py-4 text-[14px] font-semibold text-espresso transition-all duration-300 hover:bg-ember-deep active:scale-[0.98] sm:w-auto"
          >
            Order this one
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
          <button
            type="button"
            onClick={reset}
            className="link-sweep text-[13px] font-medium text-muted hover:text-ink"
          >
            Retake the quiz
          </button>
        </div>
      </div>
    );
  }

  const current = QUIZ_STEPS[step];

  return (
    <div key={step} className="animate-pop-in">
      <div className="flex items-center justify-between gap-4">
        <p className="font-display text-[12px] font-semibold tracking-[0.18em] text-muted">
          0{step + 1} <span className="text-ink/25">/ 03</span>
        </p>
        {step > 0 && (
          <button
            type="button"
            onClick={() => setStep((s) => s - 1)}
            className="inline-flex items-center gap-1.5 text-[12px] font-medium text-muted transition-colors hover:text-ink"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back
          </button>
        )}
      </div>
      <div className="mt-3 h-1 overflow-hidden rounded-full bg-ink/8">
        <div
          className="h-full rounded-full bg-ember transition-all duration-500"
          style={{ width: `${((step + 1) / QUIZ_STEPS.length) * 100}%` }}
        />
      </div>

      <h3 className="mt-6 font-display text-[1.5rem] font-semibold leading-tight tracking-[-0.02em] sm:text-[1.75rem]">
        {current.question}
      </h3>

      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        {current.options.map((option) => (
          <button
            key={option.value}
            type="button"
            onClick={() => choose(option.value)}
            className="group flex items-center gap-4 rounded-2xl border border-ink/10 bg-cream px-5 py-4 text-left transition-all duration-300 hover:-translate-y-0.5 hover:border-ember/60 hover:bg-white hover:shadow-[0_16px_36px_-20px_rgba(34,25,16,0.4)] active:scale-[0.98]"
          >
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-ember/10 text-ember-deep transition-all duration-300 group-hover:bg-ember group-hover:text-espresso">
              <option.icon className="h-5 w-5" />
            </span>
            <span>
              <span className="block font-display text-[15px] font-semibold leading-tight">
                {option.label}
              </span>
              <span className="mt-0.5 block text-[12px] text-muted">
                {option.sub}
              </span>
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}

/* ————————————————————————— 2 · Focus room timer ————————————————————————— */

const FOCUS_MODES = {
  focus: { label: "Focus", minutes: 25 },
  short: { label: "Recharge", minutes: 5 },
  long: { label: "Long break", minutes: 15 },
} as const;
type FocusMode = keyof typeof FOCUS_MODES;

function todayKey() {
  return new Date().toISOString().slice(0, 10);
}

function loadSessions(): number {
  try {
    const raw = localStorage.getItem("thecafe-focus");
    if (!raw) return 0;
    const parsed = JSON.parse(raw) as { date: string; count: number };
    return parsed.date === todayKey() ? parsed.count : 0;
  } catch {
    return 0;
  }
}

function chime() {
  try {
    const Ctor =
      window.AudioContext ??
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;
    const ctx = new Ctor();
    [523.25, 783.99].forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.value = freq;
      const t = ctx.currentTime + i * 0.22;
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.exponentialRampToValueAtTime(0.25, t + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.45);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.5);
    });
    window.setTimeout(() => ctx.close().catch(() => undefined), 1400);
  } catch {
    /* audio unavailable */
  }
}

function FocusRoom() {
  const [mode, setModeState] = useState<FocusMode>("focus");
  const [left, setLeft] = useState(FOCUS_MODES.focus.minutes * 60);
  const [running, setRunning] = useState(false);
  const [sessions, setSessions] = useState<number>(loadSessions);

  const setMode = (m: FocusMode) => {
    setModeState(m);
    setLeft(FOCUS_MODES[m].minutes * 60);
    setRunning(false);
  };

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(
      () => setLeft((l) => Math.max(0, l - 1)),
      1000
    );
    return () => window.clearInterval(id);
  }, [running]);

  useEffect(() => {
    if (!running || left > 0) return;
    setRunning(false);
    chime();
    burstConfetti({ count: 90 });
    if (mode === "focus") {
      const next = sessions + 1;
      setSessions(next);
      try {
        localStorage.setItem(
          "thecafe-focus",
          JSON.stringify({ date: todayKey(), count: next })
        );
      } catch {
        /* storage unavailable */
      }
      const nb: FocusMode = next % 4 === 0 ? "long" : "short";
      setModeState(nb);
      setLeft(FOCUS_MODES[nb].minutes * 60);
    } else {
      setModeState("focus");
      setLeft(FOCUS_MODES.focus.minutes * 60);
    }
  }, [left, running, mode, sessions]);

  const total = FOCUS_MODES[mode].minutes * 60;
  const progress = total > 0 ? 1 - left / total : 0;
  const R = 100;
  const C = 2 * Math.PI * R;
  const mm = String(Math.floor(left / 60)).padStart(2, "0");
  const ss = String(left % 60).padStart(2, "0");
  const dots = sessions > 0 && sessions % 4 === 0 ? 4 : sessions % 4;

  return (
    <div className="mx-auto max-w-md py-2 text-center">
      <div
        className="inline-flex rounded-full border border-ink/10 bg-cream p-1"
        role="group"
        aria-label="Timer mode"
      >
        {(Object.keys(FOCUS_MODES) as FocusMode[]).map((m) => (
          <button
            key={m}
            type="button"
            onClick={() => setMode(m)}
            aria-pressed={mode === m}
            className={cn(
              "rounded-full px-4 py-2 text-[12px] font-semibold transition-all duration-300",
              mode === m
                ? "bg-espresso text-cream shadow"
                : "text-ink/50 hover:text-ink"
            )}
          >
            {FOCUS_MODES[m].label}
          </button>
        ))}
      </div>

      <div className="relative mx-auto mt-8 h-60 w-60 sm:h-64 sm:w-64">
        <svg viewBox="0 0 220 220" className="h-full w-full -rotate-90">
          <circle
            cx="110"
            cy="110"
            r={R}
            fill="none"
            strokeWidth="10"
            className="stroke-ink/8"
          />
          <circle
            cx="110"
            cy="110"
            r={R}
            fill="none"
            strokeWidth="10"
            strokeLinecap="round"
            strokeDasharray={C}
            strokeDashoffset={C * (1 - progress)}
            className="stroke-ember transition-[stroke-dashoffset] duration-1000 ease-linear"
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <p
            className="font-display text-[3rem] font-semibold leading-none tracking-[-0.03em] tabular-nums"
            aria-live="off"
          >
            {mm}:{ss}
          </p>
          <p className="mt-2 text-[11px] font-medium uppercase tracking-[0.22em] text-muted">
            {FOCUS_MODES[mode].label}
          </p>
        </div>
      </div>

      <div className="mt-7 flex items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => setRunning((r) => !r)}
          className={cn(
            "inline-flex items-center gap-2 rounded-full px-8 py-3.5 text-[14px] font-semibold transition-all duration-300 active:scale-[0.97]",
            running
              ? "bg-espresso text-cream hover:bg-ink"
              : "bg-ember text-espresso hover:bg-ember-deep"
          )}
        >
          {running ? (
            <>
              <Pause className="h-4 w-4" /> Pause
            </>
          ) : (
            <>
              <Play className="h-4 w-4" />
              {left < total ? "Resume" : "Start"}
            </>
          )}
        </button>
        <button
          type="button"
          onClick={() => setMode(mode)}
          aria-label="Reset timer"
          className="grid h-12 w-12 place-items-center rounded-full border border-ink/12 text-ink/60 transition-colors hover:border-ink hover:text-ink"
        >
          <RotateCcw className="h-4 w-4" />
        </button>
      </div>

      <div className="mt-7 flex items-center justify-center gap-2">
        {Array.from({ length: 4 }).map((_, i) => (
          <span
            key={i}
            className={cn(
              "h-2 w-2 rounded-full transition-colors duration-500",
              i < dots ? "bg-ember" : "bg-ink/12"
            )}
          />
        ))}
        <span className="ml-2 text-[12px] font-medium text-muted">
          {sessions} session{sessions === 1 ? "" : "s"} today
        </span>
      </div>
      <p className="mt-4 font-serif text-[16px] italic text-muted">
        pairs well with a cold brew. thank us at hour three.
      </p>
    </div>
  );
}

/* ————————————————————————— 3 · This or that vote ————————————————————————— */

const VOTE_BASE = { coffee: 1843, matcha: 1654 };

function VoteBattle() {
  const [vote, setVote] = useState<"coffee" | "matcha" | null>(() => {
    try {
      return (localStorage.getItem("thecafe-vote") as "coffee" | "matcha") ?? null;
    } catch {
      return null;
    }
  });

  const cast = (v: "coffee" | "matcha") => {
    if (!vote) burstConfetti({ count: 60 });
    setVote(v);
    try {
      localStorage.setItem("thecafe-vote", v);
    } catch {
      /* storage unavailable */
    }
  };

  const coffee = VOTE_BASE.coffee + (vote === "coffee" ? 1 : 0);
  const matcha = VOTE_BASE.matcha + (vote === "matcha" ? 1 : 0);
  const total = coffee + matcha;
  const coffeePct = Math.round((coffee / total) * 100);

  const cards = [
    {
      id: "coffee" as const,
      name: "Cold Brew Crew",
      tag: "bold, smooth, unbothered",
      img: "/images/menu-coldbrew.jpg",
    },
    {
      id: "matcha" as const,
      name: "Matcha Mafia",
      tag: "green, clean, elite",
      img: "/images/menu-matcha.jpg",
    },
  ];

  return (
    <div>
      <div className="grid gap-4 sm:grid-cols-2">
        {cards.map((card) => {
          const active = vote === card.id;
          return (
            <button
              key={card.id}
              type="button"
              onClick={() => cast(card.id)}
              aria-pressed={active}
              className={cn(
                "group overflow-hidden rounded-2xl border bg-cream text-left transition-all duration-300 hover:-translate-y-1 active:scale-[0.98]",
                active
                  ? "border-ember shadow-[0_20px_44px_-24px_rgba(255,107,53,0.6)] ring-2 ring-ember/60"
                  : "border-ink/10 hover:border-ink/25"
              )}
            >
              <div className="relative h-40 overflow-hidden sm:h-44">
                <img
                  src={card.img}
                  alt={card.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                {active && (
                  <span className="absolute right-3 top-3 grid h-8 w-8 place-items-center rounded-full bg-ember text-espresso shadow-lg">
                    <Check className="h-4 w-4" strokeWidth={3} />
                  </span>
                )}
              </div>
              <div className="p-5">
                <p className="font-display text-[18px] font-semibold tracking-[-0.01em]">
                  {card.name}
                </p>
                <p className="mt-1 text-[13px] text-muted">{card.tag}</p>
              </div>
            </button>
          );
        })}
      </div>

      {vote ? (
        <div className="animate-pop-in mt-7 space-y-4">
          {[
            { label: "Cold brew", pct: coffeePct, count: coffee, hot: coffeePct >= 50 },
            { label: "Matcha", pct: 100 - coffeePct, count: matcha, hot: coffeePct < 50 },
          ].map((row) => (
            <div key={row.label}>
              <div className="flex items-baseline justify-between text-[13px]">
                <span className="font-semibold">{row.label}</span>
                <span className="text-muted">
                  {row.pct}% · {row.count.toLocaleString("en-IN")}
                </span>
              </div>
              <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-ink/8">
                <div
                  className={cn(
                    "h-full rounded-full transition-[width] duration-1000 ease-out",
                    row.hot ? "bg-ember" : "bg-latte"
                  )}
                  style={{ width: `${row.pct}%` }}
                />
              </div>
            </div>
          ))}
          <p className="pt-1 text-center text-[12px] text-muted">
            {total.toLocaleString("en-IN")} votes in · tap a card to switch sides
          </p>
        </div>
      ) : (
        <p className="mt-7 text-center font-serif text-[18px] italic text-muted">
          tap a side to reveal the score. no pressure.
        </p>
      )}
    </div>
  );
}

/* ————————————————————————— 4 · Stamp card ————————————————————————— */

function loadStamps(): string[] {
  try {
    const parsed = JSON.parse(localStorage.getItem("thecafe-stamps") ?? "[]");
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function StampCard() {
  const [stamps, setStamps] = useState<string[]>(loadStamps);
  const now = new Date();
  const iso = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;

  const count = Math.min(stamps.length, 8);
  const doneToday = stamps.includes(iso);
  const unlocked = count >= 8;

  const collect = () => {
    if (doneToday) return;
    const next = [...stamps, iso];
    setStamps(next);
    try {
      localStorage.setItem("thecafe-stamps", JSON.stringify(next));
    } catch {
      /* storage unavailable */
    }
    burstConfetti({ count: next.length >= 8 ? 140 : 80 });
  };

  const restart = () => {
    setStamps([]);
    try {
      localStorage.removeItem("thecafe-stamps");
    } catch {
      /* storage unavailable */
    }
  };

  return (
    <div className="mx-auto max-w-md py-2 text-center">
      <div className="grid grid-cols-3 gap-2.5">
        {Array.from({ length: 9 }).map((_, i) => {
          if (i === 4) {
            return (
              <div
                key={i}
                className={cn(
                  "grid aspect-square place-items-center rounded-2xl border transition-all duration-500",
                  unlocked
                    ? "border-ember bg-ember text-espresso shadow-[0_16px_36px_-16px_rgba(255,107,53,0.7)]"
                    : "border-dashed border-ink/20 bg-cream text-ink/30"
                )}
              >
                <Coffee className="h-7 w-7" />
              </div>
            );
          }
          const stampIndex = i > 4 ? i - 1 : i;
          const filled = stampIndex < count;
          return (
            <div
              key={i}
              className={cn(
                "grid aspect-square place-items-center rounded-2xl border font-display text-[15px] font-semibold transition-all duration-500",
                filled
                  ? "rotate-3 border-espresso bg-espresso text-ember"
                  : "border-ink/10 bg-cream text-ink/25"
              )}
            >
              {filled ? <Check className="h-6 w-6" strokeWidth={3} /> : stampIndex + 1}
            </div>
          );
        })}
      </div>

      {unlocked ? (
        <div className="animate-pop-in mt-6 rounded-2xl border border-ember/40 bg-ember/8 p-5">
          <p className="font-display text-[17px] font-semibold">
            Free drink unlocked.
          </p>
          <p className="mt-1 text-[13px] text-muted">
            Flash this screen at the counter. You've earned it.
          </p>
          <button
            type="button"
            onClick={restart}
            className="link-sweep mt-3 text-[12px] font-medium text-muted hover:text-ink"
          >
            Start a new card
          </button>
        </div>
      ) : (
        <>
          <p className="mt-6 text-[13px] font-medium text-muted">
            {count} of 8 stamps · {8 - count} more for a free drink
          </p>
          <button
            type="button"
            onClick={collect}
            disabled={doneToday}
            className={cn(
              "mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full px-8 py-4 text-[14px] font-semibold transition-all duration-300 active:scale-[0.98]",
              doneToday
                ? "cursor-default bg-ink/8 text-ink/40"
                : "bg-espresso text-cream hover:bg-ember hover:text-espresso"
            )}
          >
            <Stamp className="h-4 w-4" />
            {doneToday ? "Stamped. See you tomorrow." : "Stamp me in"}
          </button>
          <p className="mt-3 text-[11px] text-muted">
            One stamp a day · saved on this device
          </p>
        </>
      )}
    </div>
  );
}

/* ————————————————————————— Shell ————————————————————————— */

/* ————————————————————————— 5 · Find your buddy (gauntlet) ————————————————————————— */

type Contender = { name: string; tag: string; price: number; img: string };

const CONTENDERS: Contender[] = [
  { name: "Brown Sugar Oat Latte", tag: "the crowd favourite", price: 249, img: "/images/hero-latte.jpg" },
  { name: "Slow-Steep Cold Brew", tag: "bold, smooth, unbothered", price: 199, img: "/images/menu-coldbrew.jpg" },
  { name: "Ceremonial Matcha Latte", tag: "green & calm", price: 259, img: "/images/menu-matcha.jpg" },
  { name: "Classic Cappuccino", tag: "silky, like art", price: 179, img: "/images/vibe-latte-art.jpg" },
  { name: "Butter Croissant", tag: "27 layers of flake", price: 149, img: "/images/menu-croissant.jpg" },
  { name: "Jammy Egg Toast", tag: "the savoury icon", price: 229, img: "/images/menu-toast.jpg" },
  { name: "Cold Coffee Frappe", tag: "night-owl fuel", price: 219, img: "/images/vibe-night.jpg" },
];

function FighterCard({
  item,
  badge,
  onPick,
}: {
  item: Contender;
  badge: string;
  onPick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onPick}
      aria-label={`Pick ${item.name}`}
      className="group block w-full overflow-hidden rounded-2xl border border-ink/10 bg-cream text-left transition-all duration-300 hover:-translate-y-1 hover:border-ember/60 hover:shadow-[0_20px_44px_-24px_rgba(34,25,16,0.45)] active:scale-[0.98]"
    >
      <div className="relative h-36 overflow-hidden sm:h-44">
        <img
          src={item.img}
          alt={item.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-espresso/85 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-cream backdrop-blur">
          <Crown className="h-3 w-3 text-ember" />
          {badge}
        </span>
      </div>
      <div className="p-4 sm:p-5">
        <p className="font-display text-[16px] font-semibold leading-tight sm:text-[18px]">
          {item.name}
        </p>
        <p className="mt-1 text-[12.5px] text-muted">
          {item.tag} · ₹{item.price}
        </p>
      </div>
    </button>
  );
}

function BuddyGauntlet({ onOrder }: { onOrder: (name: string) => void }) {
  const [champ, setChamp] = useState(0);
  const [next, setNext] = useState(1);
  const [round, setRound] = useState(1);
  const [done, setDone] = useState(false);

  const totalRounds = CONTENDERS.length - 1;

  useEffect(() => {
    if (done) burstConfetti({ count: 170 });
  }, [done]);

  const pick = (side: "champ" | "next") => {
    if (done) return;
    if (side === "next") setChamp(next);
    if (next >= CONTENDERS.length - 1) {
      setDone(true);
      return;
    }
    setNext(next + 1);
    setRound(round + 1);
  };

  const restart = () => {
    setChamp(0);
    setNext(1);
    setRound(1);
    setDone(false);
  };

  if (done) {
    const winner = CONTENDERS[champ];
    return (
      <div className="animate-pop-in mx-auto max-w-md py-4 text-center">
        <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-ember text-espresso shadow-[0_16px_40px_-12px_rgba(255,107,53,0.8)]">
          <PartyPopper className="h-8 w-8" />
        </span>
        <p className="mt-6 text-[11px] font-medium uppercase tracking-[0.24em] text-ember-deep">
          You got your buddy
        </p>
        <div className="relative mx-auto mt-6 h-44 w-44 overflow-hidden rounded-full border-4 border-ember/70 shadow-xl">
          <img
            src={winner.img}
            alt={winner.name}
            className="h-full w-full object-cover"
          />
        </div>
        <h3 className="mt-6 font-display text-[1.9rem] font-semibold leading-tight tracking-[-0.02em]">
          {winner.name}
        </h3>
        <p className="mt-1.5 font-serif text-[18px] italic text-ember">
          {winner.tag}
        </p>
        <p className="mt-3 inline-block rounded-full bg-espresso px-4 py-1.5 font-display text-[15px] font-semibold text-cream">
          ₹{winner.price}
        </p>
        <div className="mt-7 flex flex-col items-center gap-3">
          <button
            type="button"
            onClick={() => onOrder(winner.name)}
            className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-ember px-8 py-4 text-[14px] font-semibold text-espresso transition-all duration-300 hover:bg-ember-deep active:scale-[0.98] sm:w-auto"
          >
            Order now
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
          <button
            type="button"
            onClick={restart}
            className="link-sweep text-[13px] font-medium text-muted hover:text-ink"
          >
            Run it back
          </button>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="font-display text-[12px] font-semibold tracking-[0.18em] text-muted">
          ROUND {String(round).padStart(2, "0")}{" "}
          <span className="text-ink/25">/ 0{totalRounds}</span>
        </p>
        <div className="flex gap-1.5" aria-hidden="true">
          {Array.from({ length: totalRounds }).map((_, i) => (
            <span
              key={i}
              className={cn(
                "h-1.5 w-5 rounded-full transition-colors duration-500",
                i < round ? "bg-ember" : "bg-ink/10"
              )}
            />
          ))}
        </div>
      </div>

      <div className="relative mt-6 grid items-center gap-4 sm:grid-cols-2">
        <div key={champ} className="animate-pop-in">
          <FighterCard
            item={CONTENDERS[champ]}
            badge={round > 1 ? "Defending" : "Champ"}
            onPick={() => pick("champ")}
          />
        </div>
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 z-10 hidden h-12 w-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-espresso font-display text-[13px] font-bold text-cream shadow-lg sm:grid"
        >
          VS
        </span>
        <div key={next} className="animate-pop-in">
          <FighterCard
            item={CONTENDERS[next]}
            badge="Challenger"
            onPick={() => pick("next")}
          />
        </div>
      </div>

      <p className="mt-6 text-center font-serif text-[17px] italic text-muted">
        pick one. winner stays. loser goes home.
      </p>
    </div>
  );
}

const TABS = [
  { id: "finder", label: "Find your drink", icon: Sparkles },
  { id: "focus", label: "Focus room", icon: Timer },
  { id: "vote", label: "This or that", icon: Vote },
  { id: "stamps", label: "Stamp card", icon: Stamp },
  { id: "buddy", label: "Find your buddy", icon: Trophy },
] as const;

type TabId = (typeof TABS)[number]["id"];

export function Playground({ onOrder }: { onOrder: (name: string) => void }) {
  const [tab, setTab] = useState<TabId>("finder");

  return (
    <section
      id="play"
      className="relative overflow-hidden border-t border-ink/10 bg-cream py-20 sm:py-28"
    >
      {/* Playful stickers */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-4 top-14 hidden rotate-[-8deg] rounded-full border border-ink/10 bg-white/70 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-muted shadow-sm md:block"
      >
        No wrong answers
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-6 top-24 hidden rotate-[6deg] rounded-full bg-lime/70 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-espresso shadow-sm md:block"
      >
        Free to play
      </div>

      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionLabel>The playground</SectionLabel>
        <Reveal delay={80}>
          <h2 className="mt-6 font-display text-[clamp(2rem,6.5vw,3.5rem)] font-semibold leading-[1.02] tracking-[-0.03em]">
            Stay a while.
            <br />
            <span className="font-serif font-normal italic tracking-normal text-ember">
              Play a little.
            </span>
          </h2>
        </Reveal>
        <Reveal delay={140}>
          <p className="mt-6 max-w-sm text-[14px] leading-relaxed text-muted sm:text-[15px]">
            Four tiny games to kill time with. Find your drink, lock in a focus
            session, pick a side.
          </p>
        </Reveal>

        <Reveal delay={200}>
          <div
            className="scrollbar-none -mx-5 mt-10 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:px-0"
            role="tablist"
            aria-label="Playground games"
          >
            {TABS.map((t) => (
              <button
                key={t.id}
                role="tab"
                aria-selected={tab === t.id}
                onClick={() => setTab(t.id)}
                className={cn(
                  "flex shrink-0 items-center gap-2 rounded-full border px-5 py-2.5 text-[13px] font-semibold transition-all duration-300",
                  tab === t.id
                    ? "border-espresso bg-espresso text-cream shadow-md"
                    : "border-ink/12 bg-white/60 text-ink/60 hover:border-ink/30 hover:text-ink"
                )}
              >
                <t.icon className="h-4 w-4" />
                {t.label}
              </button>
            ))}
          </div>
        </Reveal>

        <Reveal delay={120}>
          <div
            key={tab}
            role="tabpanel"
            className="animate-pop-in mt-6 rounded-[1.75rem] border border-ink/10 bg-white/70 p-6 shadow-[0_24px_60px_-36px_rgba(34,25,16,0.35)] sm:p-10"
          >
            {tab === "finder" && <DrinkFinder onOrder={onOrder} />}
            {tab === "focus" && <FocusRoom />}
            {tab === "vote" && <VoteBattle />}
            {tab === "stamps" && <StampCard />}
            {tab === "buddy" && <BuddyGauntlet onOrder={onOrder} />}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
