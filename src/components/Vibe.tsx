import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Volume2, VolumeX } from "lucide-react";
import { Reveal, SplitText } from "./Motion";

const moments = [
  { src: "/images/vibe-friends.jpg", caption: "the function, but coffee" },
  { src: "/images/vibe-latte-art.jpg", caption: "poured with care" },
  { src: "/videos/cafe-moment.mp4", caption: "live from the bar", video: true },
  { src: "/images/vibe-night.jpg", caption: "after dark" },
  { src: "/images/vibe-barista.jpg", caption: "your barista" },
  { src: "/images/menu-croissant.jpg", caption: "27 layers" },
];

const reduced =
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function Moment({
  moment,
  index,
}: {
  moment: (typeof moments)[number];
  index: number;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);

  const toggle = () => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setMuted(v.muted);
  };

  return (
    <figure
      className={`group relative w-[15.5rem] shrink-0 overflow-hidden rounded-2xl sm:w-[19rem] ${
        index % 2 === 1 ? "translate-y-6 sm:translate-y-8" : ""
      }`}
    >
      {moment.video ? (
        <>
          <video
            ref={videoRef}
            src={moment.src}
            autoPlay={!reduced}
            muted
            loop
            playsInline
            preload="metadata"
            className="h-[19rem] w-full object-cover transition-transform duration-700 group-hover:scale-105 sm:h-[23rem]"
          />
          <button
            type="button"
            onClick={toggle}
            className="absolute right-3.5 top-3.5 grid h-8 w-8 place-items-center rounded-full bg-espresso/60 text-cream backdrop-blur transition-colors hover:bg-espresso"
            aria-label={muted ? "Unmute video" : "Mute video"}
          >
            {muted ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
          </button>
        </>
      ) : (
        <img
          src={moment.src}
          alt={moment.caption}
          loading="lazy"
          className="h-[19rem] w-full object-cover transition-transform duration-700 group-hover:scale-105 sm:h-[23rem]"
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-espresso/85 via-espresso/10 to-transparent" />
      <figcaption className="absolute inset-x-0 bottom-0 p-4">
        <p className="font-serif text-[19px] italic leading-tight text-cream">
          {moment.caption}
        </p>
      </figcaption>
    </figure>
  );
}

export function Vibe() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || reduced) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) video.play().catch(() => undefined);
        else video.pause();
      },
      { threshold: 0.15 }
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="vibe" className="relative isolate bg-espresso">
      {/* Cinematic video band */}
      <div className="relative min-h-[70vh] sm:min-h-[80vh]">
        <video
          ref={videoRef}
          className="absolute inset-0 h-full w-full object-cover"
          src="/videos/latte-pour.mp4"
          poster="/images/vibe-latte-art.jpg"
          autoPlay={!reduced}
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-espresso/70" />
        <div className="absolute inset-0 bg-gradient-to-t from-espresso via-espresso/40 to-espresso/60" />

        <div className="relative mx-auto flex min-h-[70vh] max-w-7xl flex-col items-center justify-center px-5 py-24 text-center sm:min-h-[80vh] sm:px-8">
          <Reveal>
            <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-cream/45">
              Live from Indiranagar
            </p>
          </Reveal>
          <h2 className="mt-7 max-w-3xl font-display text-[clamp(2.2rem,8vw,4.5rem)] font-semibold leading-[0.98] tracking-[-0.03em] text-cream">
            <SplitText text="Come feel it" delay={100} />
            <br />
            <span className="font-serif font-normal italic tracking-normal text-gradient-ember">
              in person.
            </span>
          </h2>
          <Reveal delay={280}>
            <a
              href="#reserve"
              className="group mt-10 inline-flex items-center gap-2 rounded-full bg-cream px-8 py-4 text-sm font-semibold text-espresso transition-all duration-300 hover:scale-[1.03] hover:bg-ember active:scale-[0.98]"
            >
              Reserve a table
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </Reveal>
        </div>
      </div>

      {/* Moments ribbon */}
      <div className="relative pb-16 pt-4 sm:pb-24">
        <div className="marquee-pause flex overflow-hidden">
          <div className="animate-marquee flex shrink-0 gap-4 px-2">
            {[...moments, ...moments].map((moment, i) => (
              <Moment key={i} moment={moment} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}