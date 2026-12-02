import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import {
  CalendarDays,
  Check,
  Clock,
  LoaderCircle,
  MapPin,
  MessageCircle,
  Minus,
  Navigation,
  Plus,
  Users,
} from "lucide-react";
import { Reveal, SectionLabel, SplitText } from "./Motion";
import { cn } from "../utils/cn";
import { burstConfetti } from "../utils/confetti";
import {
  bookingEndpoint,
  bookingsConnected,
  cafeWhatsApp,
} from "../config/cafe";

const occasions = [
  "Study grind",
  "Catch-up",
  "Date night",
  "Birthday",
  "Just vibing",
];

const seatings = [
  "No preference",
  "Window seat",
  "Big table",
  "Cozy corner",
  "Outdoor",
];

type Errors = Partial<Record<"name" | "phone" | "date" | "time", string>>;

type ReservationData = {
  code: string;
  name: string;
  phone: string;
  date: string;
  time: string;
  party: number;
  occasion: string;
  seating: string;
  notes: string;
};

const timeSlots = (() => {
  const slots: string[] = [];
  for (let hour = 8; hour <= 22; hour++) {
    for (const minutes of ["00", "30"]) {
      if (hour === 22 && minutes === "30") continue;
      const period = hour >= 12 ? "PM" : "AM";
      const displayHour = hour % 12 === 0 ? 12 : hour % 12;
      slots.push(`${displayHour}:${minutes} ${period}`);
    }
  }
  return slots;
})();

function toISODate(date: Date) {
  const offset = date.getTimezoneOffset();
  return new Date(date.getTime() - offset * 60000).toISOString().slice(0, 10);
}

function partyCaption(party: number) {
  if (party === 1) return "solo lock-in era";
  if (party === 2) return "dynamic duo";
  if (party <= 4) return "the whole function";
  if (party <= 8) return "big table energy";
  return "okay, party planner";
}

function formatDate(iso: string) {
  if (!iso) return "";
  return new Date(`${iso}T00:00:00`).toLocaleDateString("en-IN", {
    weekday: "short",
    day: "numeric",
    month: "short",
  });
}

/** How the booking reached the cafe: their inbox, the guest's WhatsApp, or nowhere yet. */
type Delivery = "server" | "whatsapp" | "local";

function bookingMessage(r: ReservationData) {
  return [
    "Hi! I'd like to book a table at The Cafe.",
    "",
    `Booking code: ${r.code}`,
    `Name: ${r.name}`,
    `Phone: ${r.phone}`,
    `When: ${formatDate(r.date)} · ${r.time}`,
    `People: ${r.party}`,
    `Occasion: ${r.occasion}`,
    `Seating: ${r.seating}`,
    r.notes ? `Notes: ${r.notes}` : null,
  ]
    .filter((line) => line !== null)
    .join("\n");
}

function whatsAppLink(r: ReservationData) {
  return `https://wa.me/${cafeWhatsApp}?text=${encodeURIComponent(bookingMessage(r))}`;
}

async function postBooking(r: ReservationData) {
  if (!bookingEndpoint) return;
  const res = await fetch(bookingEndpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({
      _subject: `Table booking ${r.code}: ${r.name}, ${r.party} ${r.party === 1 ? "person" : "people"}, ${formatDate(r.date)} ${r.time}`,
      code: r.code,
      name: r.name,
      phone: r.phone,
      date: formatDate(r.date),
      time: r.time,
      party: r.party,
      occasion: r.occasion,
      seating: r.seating,
      notes: r.notes || "-",
    }),
  });
  if (!res.ok) throw new Error(`Booking endpoint responded ${res.status}`);
}

export function Reservation() {
  const today = useMemo(() => toISODate(new Date()), []);
  const maxDate = useMemo(() => {
    const d = new Date();
    d.setDate(d.getDate() + 60);
    return toISODate(d);
  }, []);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [party, setParty] = useState(2);
  const [occasion, setOccasion] = useState("Just vibing");
  const [seating, setSeating] = useState("No preference");
  const [notes, setNotes] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [confirmed, setConfirmed] = useState<
    (ReservationData & { delivery: Delivery }) | null
  >(null);
  const [sending, setSending] = useState(false);
  const [sendError, setSendError] = useState<string | null>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  // The confirmation is much shorter than the form, so bring it into view
  // instead of leaving the guest scrolled past it.
  useEffect(() => {
    if (!confirmed || !cardRef.current) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    cardRef.current.scrollIntoView({
      behavior: reduce ? "auto" : "smooth",
      block: "start",
    });
  }, [confirmed]);

  const validate = (): Errors => {
    const next: Errors = {};
    if (name.trim().length < 2) next.name = "we need your name";
    if (!/^[6-9]\d{9}$/.test(phone.replace(/\s/g, ""))) {
      next.phone = "drop a valid 10-digit number";
    }
    if (!date) next.date = "pick a day";
    if (!time) {
      next.time = "what time?";
    } else if (date === today) {
      const [rawHour, rest] = time.split(":");
      const [minutes, period] = rest.split(" ");
      let hour = Number(rawHour) % 12;
      if (period === "PM") hour += 12;
      const slot = new Date();
      slot.setHours(hour, Number(minutes), 0, 0);
      if (slot.getTime() < Date.now() + 30 * 60000) {
        next.time = "that slot's gone";
      }
    }
    return next;
  };

  const buildReservation = (): ReservationData => ({
    code: `TC-${Math.random().toString(36).slice(2, 6).toUpperCase()}`,
    name: name.trim(),
    phone: phone.replace(/\s/g, ""),
    date,
    time,
    party,
    occasion,
    seating,
    notes: notes.trim(),
  });

  const finish = (reservation: ReservationData, delivery: Delivery) => {
    try {
      const existing = JSON.parse(
        localStorage.getItem("thecafe-reservations") ?? "[]"
      );
      localStorage.setItem(
        "thecafe-reservations",
        JSON.stringify([...existing, reservation])
      );
    } catch {
      /* storage unavailable */
    }
    setSendError(null);
    setConfirmed({ ...reservation, delivery });
    burstConfetti({ count: 150 });
  };

  // Opened straight from the click so browsers don't treat it as a popup.
  const sendOnWhatsApp = (reservation: ReservationData) => {
    window.open(whatsAppLink(reservation), "_blank", "noopener,noreferrer");
    finish(reservation, "whatsapp");
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (sending) return;
    const next = validate();
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    const reservation = buildReservation();

    if (!bookingEndpoint) {
      if (cafeWhatsApp) sendOnWhatsApp(reservation);
      else finish(reservation, "local");
      return;
    }

    setSending(true);
    setSendError(null);
    try {
      await postBooking(reservation);
      finish(reservation, "server");
    } catch {
      setSendError(
        cafeWhatsApp
          ? "couldn't reach us just now. send it on WhatsApp instead?"
          : "couldn't send your booking. give it another go."
      );
    } finally {
      setSending(false);
    }
  };

  const reset = () => {
    setConfirmed(null);
    setSendError(null);
    setName("");
    setPhone("");
    setDate("");
    setTime("");
    setParty(2);
    setOccasion("Just vibing");
    setSeating("No preference");
    setNotes("");
    setErrors({});
  };

  const label =
    "mb-2 block text-[10px] font-semibold uppercase tracking-[0.2em] text-muted";
  const field =
    "w-full rounded-xl border border-ink/12 bg-cream px-4 py-3.5 text-[15px] text-ink transition-colors placeholder:text-ink/30 focus:border-ember focus:outline-none";
  const errorText = "mt-1.5 text-[12px] font-medium text-ember-deep";

  return (
    <section
      id="reserve"
      className="relative border-t border-ink/10 bg-cream-deep py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionLabel>Reserve</SectionLabel>
        <Reveal delay={80}>
          <h2 className="mt-6 font-display text-[clamp(2rem,6.5vw,3.5rem)] font-semibold leading-[1.02] tracking-[-0.03em]">
            <SplitText text="Lock in" delay={100} />{" "}
            <span className="font-serif font-normal italic tracking-normal text-ember">
              your spot.
            </span>
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          {/* Map + details */}
          <Reveal>
            <div className="flex h-full flex-col">
              <div className="relative min-h-[15rem] overflow-hidden rounded-[1.5rem] border border-ink/10 sm:min-h-[18rem]">
                <iframe
                  title="The Cafe location — Indiranagar, Bengaluru"
                  src="https://www.google.com/maps?q=Indiranagar%2C%20Bengaluru%2C%20Karnataka&output=embed"
                  className="absolute inset-0 h-full w-full grayscale-[0.4] contrast-[1.05]"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>

              <div className="mt-8 space-y-6">
                <div className="flex items-start gap-4">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-ember" />
                  <div>
                    <p className="text-[15px] font-medium leading-snug">
                      123, 12th Main Rd
                    </p>
                    <p className="mt-0.5 text-[14px] text-muted">
                      Indiranagar, Bengaluru 560038
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-ember" />
                  <div>
                    <p className="text-[15px] font-medium leading-snug">
                      7am — 11pm
                    </p>
                    <p className="mt-0.5 text-[14px] text-muted">
                      Midnight on Fri & Sat
                    </p>
                  </div>
                </div>
              </div>

              <a
                href="https://www.google.com/maps/dir/?api=1&destination=Indiranagar%2C%20Bengaluru"
                target="_blank"
                rel="noreferrer"
                className="group mt-8 inline-flex items-center justify-center gap-2 rounded-full border border-ink/15 px-6 py-3.5 text-[13px] font-semibold transition-all duration-300 hover:border-ink hover:bg-ink hover:text-cream"
              >
                <Navigation className="h-4 w-4" />
                Pull up with Google Maps
              </a>
            </div>
          </Reveal>

          {/* Form / confirmation */}
          <Reveal delay={120}>
            <div
              ref={cardRef}
              className="rounded-[1.5rem] border border-ink/12 bg-cream p-6 sm:p-9"
            >
              {confirmed ? (
                <div
                  className="animate-pop-in flex flex-col items-center py-8 text-center"
                  role="status"
                  aria-live="polite"
                >
                  <span className="grid h-14 w-14 place-items-center rounded-full bg-lime text-espresso">
                    <Check className="h-7 w-7" strokeWidth={2.5} />
                  </span>
                  <h3 className="mt-6 font-display text-[1.75rem] font-semibold tracking-[-0.02em]">
                    {confirmed.delivery === "whatsapp"
                      ? "Almost there."
                      : "You're locked in."}
                  </h3>
                  <p className="mt-2 max-w-xs text-[15px] leading-relaxed text-muted">
                    {confirmed.delivery === "whatsapp" ? (
                      <>
                        Hit send in WhatsApp so we get your table for{" "}
                        {confirmed.party}. We'll confirm right there.
                      </>
                    ) : (
                      <>
                        Table for {confirmed.party} under {confirmed.name}. See
                        you soon.
                      </>
                    )}
                  </p>

                  {confirmed.delivery === "whatsapp" && (
                    <a
                      href={whatsAppLink(confirmed)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-ink px-6 py-3.5 text-[13px] font-semibold text-cream transition-all duration-300 hover:bg-ember hover:text-espresso"
                    >
                      <MessageCircle className="h-4 w-4" />
                      Open WhatsApp
                    </a>
                  )}

                  <div className="mt-8 w-full max-w-xs border-t border-ink/12 pt-6">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-muted">
                      Booking code
                    </p>
                    <p className="mt-1.5 font-display text-[2.25rem] font-bold leading-none tracking-[0.1em]">
                      {confirmed.code}
                    </p>
                    <dl className="mt-7 space-y-3 text-left">
                      {[
                        ["When", `${formatDate(confirmed.date)} · ${confirmed.time}`],
                        ["Squad", `${confirmed.party} ${confirmed.party === 1 ? "person" : "people"}`],
                        ["Vibe", confirmed.occasion],
                        ["Spot", confirmed.seating],
                      ].map(([key, value]) => (
                        <div
                          key={key}
                          className="flex items-baseline justify-between gap-4 border-b border-dotted border-ink/15 pb-2"
                        >
                          <dt className="text-[11px] font-medium uppercase tracking-[0.16em] text-muted">
                            {key}
                          </dt>
                          <dd className="text-[14px] font-medium">{value}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>

                  <p className="mt-6 text-[12px] text-muted">
                    Show this code at the counter for a free cookie.
                  </p>
                  {confirmed.delivery === "server" && cafeWhatsApp && (
                    <a
                      href={`https://wa.me/${cafeWhatsApp}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex items-center gap-1.5 text-[12px] font-medium text-muted transition-colors hover:text-ink"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      Need to change it? Message us on WhatsApp
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={reset}
                    className="mt-7 text-[13px] font-semibold text-ember-deep link-sweep"
                  >
                    Book another table
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate>
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <h3 className="font-display text-[1.5rem] font-semibold tracking-[-0.02em]">
                      Reserve a table
                    </h3>
                    <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-muted">
                      <CalendarDays className="h-3.5 w-3.5 text-ember" />
                      Free · instant
                    </span>
                  </div>

                  <div className="mt-8 grid gap-6 sm:grid-cols-2">
                    <div>
                      <label htmlFor="res-name" className={label}>
                        Name
                      </label>
                      <input
                        id="res-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="what do we call you?"
                        autoComplete="name"
                        aria-invalid={Boolean(errors.name)}
                        className={cn(field, errors.name && "border-ember-deep")}
                      />
                      {errors.name && <p className={errorText}>{errors.name}</p>}
                    </div>

                    <div>
                      <label htmlFor="res-phone" className={label}>
                        Phone
                      </label>
                      <input
                        id="res-phone"
                        type="tel"
                        inputMode="numeric"
                        value={phone}
                        onChange={(e) =>
                          setPhone(e.target.value.replace(/[^\d\s]/g, ""))
                        }
                        placeholder="10 digits"
                        autoComplete="tel"
                        aria-invalid={Boolean(errors.phone)}
                        className={cn(field, errors.phone && "border-ember-deep")}
                      />
                      {errors.phone && (
                        <p className={errorText}>{errors.phone}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="res-date" className={label}>
                        Day
                      </label>
                      <input
                        id="res-date"
                        type="date"
                        value={date}
                        min={today}
                        max={maxDate}
                        onChange={(e) => setDate(e.target.value)}
                        aria-invalid={Boolean(errors.date)}
                        className={cn(field, errors.date && "border-ember-deep")}
                      />
                      {errors.date && <p className={errorText}>{errors.date}</p>}
                    </div>

                    <div>
                      <label htmlFor="res-time" className={label}>
                        Time
                      </label>
                      <select
                        id="res-time"
                        value={time}
                        onChange={(e) => setTime(e.target.value)}
                        aria-invalid={Boolean(errors.time)}
                        className={cn(
                          field,
                          !time && "text-ink/30",
                          errors.time && "border-ember-deep"
                        )}
                      >
                        <option value="" disabled>
                          choose a slot
                        </option>
                        {timeSlots.map((slot) => (
                          <option key={slot} value={slot}>
                            {slot}
                          </option>
                        ))}
                      </select>
                      {errors.time && <p className={errorText}>{errors.time}</p>}
                    </div>
                  </div>

                  {/* Party size */}
                  <fieldset className="mt-7">
                    <legend className={cn(label, "flex items-center gap-2")}>
                      <Users className="h-3.5 w-3.5 text-ember" />
                      How many pulling up?
                    </legend>
                    <div className="flex items-center justify-between gap-4 rounded-xl border border-ink/12 bg-cream px-5 py-4">
                      <button
                        type="button"
                        onClick={() => setParty((p) => Math.max(1, p - 1))}
                        disabled={party <= 1}
                        className="grid h-9 w-9 place-items-center rounded-full border border-ink/12 transition-colors hover:border-ink hover:bg-ink hover:text-cream disabled:opacity-25 disabled:hover:bg-transparent disabled:hover:text-ink disabled:hover:border-ink/12"
                        aria-label="Fewer people"
                      >
                        <Minus className="h-4 w-4" />
                      </button>
                      <div className="text-center">
                        <p className="font-display text-[1.75rem] font-semibold leading-none">
                          {party}
                          <span className="ml-2 text-[13px] font-medium text-muted">
                            {party === 1 ? "person" : "people"}
                          </span>
                        </p>
                        <p className="mt-1.5 font-serif text-[15px] italic text-ember">
                          {partyCaption(party)}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setParty((p) => Math.min(12, p + 1))}
                        disabled={party >= 12}
                        className="grid h-9 w-9 place-items-center rounded-full border border-ink/12 transition-colors hover:border-ink hover:bg-ink hover:text-cream disabled:opacity-25 disabled:hover:bg-transparent disabled:hover:text-ink disabled:hover:border-ink/12"
                        aria-label="More people"
                      >
                        <Plus className="h-4 w-4" />
                      </button>
                    </div>
                  </fieldset>

                  {/* Occasion */}
                  <fieldset className="mt-7">
                    <legend className={label}>
                      What's the occasion?
                    </legend>
                    <div className="flex flex-wrap gap-2">
                      {occasions.map((option) => (
                        <button
                          key={option}
                          type="button"
                          aria-pressed={occasion === option}
                          onClick={() => setOccasion(option)}
                          className={cn(
                            "rounded-full border px-4 py-2 text-[13px] font-medium transition-all duration-300",
                            occasion === option
                              ? "border-ink bg-ink text-cream"
                              : "border-ink/12 text-ink/60 hover:border-ink/35 hover:text-ink"
                          )}
                        >
                          {option}
                        </button>
                      ))}
                    </div>
                  </fieldset>

                  <div className="mt-7">
                    <label htmlFor="res-seating" className={label}>
                      Pick your spot
                    </label>
                    <select
                      id="res-seating"
                      value={seating}
                      onChange={(e) => setSeating(e.target.value)}
                      className={field}
                    >
                      {seatings.map((option) => (
                        <option key={option}>{option}</option>
                      ))}
                    </select>
                  </div>

                  <div className="mt-7">
                    <label htmlFor="res-notes" className={label}>
                      Anything else? <span className="text-ink/30">(optional)</span>
                    </label>
                    <textarea
                      id="res-notes"
                      rows={2}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="birthdays, laptops, that one friend who's always late…"
                      className={cn(field, "resize-none")}
                    />
                  </div>

                  <button
                    type="submit"
                    aria-busy={sending}
                    className={cn(
                      "group mt-9 inline-flex w-full items-center justify-center gap-2 rounded-full bg-ink px-8 py-4 text-[14px] font-semibold text-cream transition-all duration-300 hover:bg-ember hover:text-espresso active:scale-[0.99]",
                      sending && "pointer-events-none opacity-70"
                    )}
                  >
                    {sending ? (
                      <>
                        Sending your booking
                        <LoaderCircle className="h-4 w-4 animate-spin" />
                      </>
                    ) : bookingEndpoint || !cafeWhatsApp ? (
                      <>
                        Reserve my table
                        <Check className="h-4 w-4 transition-transform duration-300 group-hover:scale-125" />
                      </>
                    ) : (
                      <>
                        Reserve via WhatsApp
                        <MessageCircle className="h-4 w-4 transition-transform duration-300 group-hover:scale-125" />
                      </>
                    )}
                  </button>

                  {sendError && (
                    <div
                      role="alert"
                      className="mt-4 flex flex-col items-center gap-2 text-center"
                    >
                      <p className={cn(errorText, "mt-0")}>{sendError}</p>
                      {cafeWhatsApp && (
                        <button
                          type="button"
                          onClick={() => sendOnWhatsApp(buildReservation())}
                          className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-ember-deep link-sweep"
                        >
                          <MessageCircle className="h-4 w-4" />
                          Send on WhatsApp
                        </button>
                      )}
                    </div>
                  )}

                  <p className="mt-4 text-center text-[12px] text-muted">
                    No card needed · cancel up to 2 hours before
                  </p>

                  {import.meta.env.DEV && !bookingsConnected && (
                    <p className="mt-4 rounded-xl border border-dashed border-ember/50 px-4 py-3 text-center text-[12px] text-ember-deep">
                      Dev only: bookings aren't connected yet, so they only
                      save in this browser. Set VITE_CAFE_WHATSAPP or
                      VITE_BOOKING_ENDPOINT in .env.local.
                    </p>
                  )}
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}