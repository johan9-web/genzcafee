import { Reveal } from "./Motion";
import { InstagramIcon, TikTokIcon, YoutubeIcon } from "./SocialIcons";
import { Wordmark } from "./Wordmark";

const columns = [
  {
    title: "Explore",
    links: [
      { label: "Vibe", href: "#vibe" },
      { label: "Menu", href: "#menu" },
      { label: "Play", href: "#play" },
      { label: "Order online", href: "#order" },
      { label: "Membership", href: "#membership" },
    ],
  },
  {
    title: "Visit",
    links: [
      { label: "Reserve a table", href: "#reserve" },
      { label: "Get directions", href: "#reserve" },
      { label: "FAQ", href: "#faq" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-espresso text-cream">
      <div className="mx-auto max-w-7xl px-5 pb-10 pt-16 sm:px-8 sm:pt-20">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <Reveal>
              <Wordmark className="text-cream" />
            </Reveal>
            <Reveal delay={80}>
              <p className="mt-6 max-w-[16rem] font-serif text-[22px] italic leading-snug text-cream/60">
                your third place, in Indiranagar.
              </p>
            </Reveal>
            <Reveal delay={140}>
              <div className="mt-8 flex items-center gap-3">
                {[
                  { icon: InstagramIcon, label: "Instagram" },
                  { icon: TikTokIcon, label: "TikTok" },
                  { icon: YoutubeIcon, label: "YouTube" },
                ].map((social) => (
                  <a
                    key={social.label}
                    href="#top"
                    aria-label={social.label}
                    className="grid h-10 w-10 place-items-center rounded-full border border-white/12 text-cream/55 transition-all duration-300 hover:-translate-y-0.5 hover:border-ember/50 hover:text-ember"
                  >
                    <social.icon className="h-[17px] w-[17px]" />
                  </a>
                ))}
              </div>
            </Reveal>
          </div>

          <div className="grid grid-cols-2 gap-8">
            {columns.map((column, i) => (
              <Reveal key={column.title} delay={i * 80}>
                <div>
                  <h3 className="text-[10px] font-semibold uppercase tracking-[0.22em] text-cream/35">
                    {column.title}
                  </h3>
                  <ul className="mt-5 space-y-3.5">
                    {column.links.map((link) => (
                      <li key={link.label}>
                        <a
                          href={link.href}
                          className="link-sweep text-[14px] text-cream/65 transition-colors hover:text-cream"
                        >
                          {link.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-7 text-[11px] font-medium uppercase tracking-[0.16em] text-cream/30 sm:flex-row">
          <p>© 2026 The Cafe</p>
          <p className="flex items-center gap-1.5">
            Brewed in Bengaluru <span className="text-ember">·</span> with
            unreasonable espresso
          </p>
          <div className="flex items-center gap-5">
            <a href="#top" className="link-sweep hover:text-cream">
              Privacy
            </a>
            <a href="#top" className="link-sweep hover:text-cream">
              Terms
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}