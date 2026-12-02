import { useState } from "react";
import { Plus } from "lucide-react";
import { Reveal, SectionLabel } from "./Motion";
import { cn } from "../utils/cn";

type Category = "Coffee" | "Matcha" | "Coolers" | "Bites";

type Item = {
  id: string;
  name: string;
  description: string;
  price: number;
  category: Category;
  badge?: "Bestseller" | "New" | "Seasonal";
  egg?: boolean;
};

const items: Item[] = [
  { id: "oat-latte", name: "Brown Sugar Oat Latte", description: "Double shot · oat milk · brown sugar", price: 249, category: "Coffee", badge: "Bestseller" },
  { id: "cold-brew", name: "Slow-Steep Cold Brew", description: "18-hour steep · chocolatey · silky", price: 199, category: "Coffee" },
  { id: "cappuccino", name: "Classic Cappuccino", description: "Double shot · velvet microfoam", price: 179, category: "Coffee" },
  { id: "hazelnut-mocha", name: "Hazelnut Mocha", description: "Espresso · hazelnut · dark cocoa", price: 229, category: "Coffee" },
  { id: "espresso-tonic", name: "Espresso Tonic", description: "Double shot · Indian tonic · orange", price: 219, category: "Coffee", badge: "New" },
  { id: "filter", name: "Filter Coffee", description: "Free refills while you work", price: 129, category: "Coffee" },
  { id: "matcha-latte", name: "Ceremonial Matcha Latte", description: "Stone-ground · oat milk · lightly sweet", price: 259, category: "Matcha", badge: "Bestseller" },
  { id: "strawberry-matcha", name: "Strawberry Matcha Cloud", description: "Strawberry cold foam · ceremonial matcha", price: 279, category: "Matcha", badge: "New" },
  { id: "dirty-matcha", name: "Dirty Matcha", description: "Ceremonial matcha · espresso shot", price: 269, category: "Matcha" },
  { id: "biscoff-shake", name: "Biscoff Milkshake", description: "Biscoff · vanilla · oat milk", price: 239, category: "Coolers" },
  { id: "cold-coffee", name: "Cold Coffee Frappe", description: "Blended espresso · jaggery · ice", price: 219, category: "Coolers" },
  { id: "aam-panna", name: "Aam Panna Cooler", description: "Raw mango · mint · sparkling", price: 189, category: "Coolers", badge: "Seasonal" },
  { id: "croissant", name: "Butter Croissant", description: "Baked at sunrise · 27 flaky layers", price: 149, category: "Bites" },
  { id: "egg-toast", name: "Jammy Egg Toast", description: "Sourdough · avo · chilli crunch", price: 229, category: "Bites", badge: "Bestseller", egg: true },
  { id: "pesto-paneer", name: "Pesto Paneer Sandwich", description: "Sourdough · pesto · pickled onion", price: 249, category: "Bites" },
  { id: "choco-cookie", name: "Choco Chunk Cookie", description: "Brown butter · dark chocolate · sea salt", price: 99, category: "Bites" },
  { id: "tiramisu", name: "Tiramisu Cup", description: "Espresso-soaked · mascarpone · cocoa", price: 199, category: "Bites", badge: "New" },
];

const tabs = ["All", "Coffee", "Matcha", "Coolers", "Bites"] as const;
type Tab = (typeof tabs)[number];

export function MenuShowcase({ onOrder }: { onOrder: (name: string) => void }) {
  const [tab, setTab] = useState<Tab>("All");
  const visible = tab === "All" ? items : items.filter((i) => i.category === tab);

  return (
    <section id="menu" className="relative isolate bg-[#14100c] py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionLabel dark>The menu</SectionLabel>
        <Reveal delay={80}>
          <h2 className="mt-6 font-display text-[clamp(2rem,6.5vw,3.5rem)] font-semibold leading-[1.02] tracking-[-0.03em] text-cream">
            No photos. No filters.
            <br />
            <span className="font-serif font-normal italic tracking-normal text-gradient-ember">
              Just the hits.
            </span>
          </h2>
        </Reveal>
        <Reveal delay={140}>
          <p className="mt-6 max-w-sm text-[15px] leading-relaxed text-cream/50">
            Tap order on anything and it comes to your door.
          </p>
        </Reveal>

        {/* Minimal text tabs */}
        <Reveal delay={200}>
          <div
            className="mt-12 flex flex-wrap gap-x-7 gap-y-3 border-b border-white/10 pb-5"
            role="tablist"
            aria-label="Menu categories"
          >
            {tabs.map((t) => (
              <button
                key={t}
                role="tab"
                aria-selected={tab === t}
                onClick={() => setTab(t)}
                className={cn(
                  "relative pb-1 text-[13px] font-medium uppercase tracking-[0.18em] transition-colors",
                  tab === t
                    ? "text-ember"
                    : "text-cream/40 hover:text-cream/70"
                )}
              >
                {t}
                {tab === t && (
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-[21px] left-0 h-px w-full bg-ember"
                  />
                )}
              </button>
            ))}
          </div>
        </Reveal>

        {/* List */}
        <div key={tab} role="tabpanel" aria-label={`${tab} menu`}>
          {visible.map((item, i) => (
            <div
              key={item.id}
              className="animate-pop-in group border-b border-white/10"
              style={{ animationDelay: `${Math.min(i, 12) * 35}ms` }}
            >
              <div className="flex items-baseline gap-3 py-5 sm:gap-4">
                <span
                  role="img"
                  aria-label={item.egg ? "Contains egg" : "Vegetarian"}
                  title={item.egg ? "Contains egg" : "Vegetarian"}
                  className={cn(
                    "mt-1 h-[13px] w-[13px] shrink-0 self-start rounded-[3px] border",
                    item.egg ? "border-[#b5813c]" : "border-[#5da348]"
                  )}
                >
                  <span
                    className={cn(
                      "mt-[4px] ml-[3px] block h-[5px] w-[5px] rounded-full",
                      item.egg ? "bg-[#b5813c]" : "bg-[#5da348]"
                    )}
                  />
                </span>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                    <h3 className="font-display text-[17px] font-semibold tracking-[-0.01em] text-cream sm:text-[19px]">
                      {item.name}
                    </h3>
                    {item.badge && (
                      <span
                        className={cn(
                          "rounded-full px-2 py-0.5 text-[9px] font-bold uppercase tracking-[0.12em]",
                          item.badge === "Bestseller"
                            ? "bg-ember/15 text-ember"
                            : item.badge === "New"
                              ? "bg-lime/15 text-lime"
                              : "bg-white/10 text-cream/50"
                        )}
                      >
                        {item.badge}
                      </span>
                    )}
                    <span
                      aria-hidden="true"
                      className="hidden flex-1 translate-y-[-3px] border-b border-dotted border-white/15 sm:block"
                    />
                  </div>
                  <p className="mt-1 text-[13px] leading-relaxed text-cream/40">
                    {item.description}
                  </p>
                </div>

                <span className="ml-auto shrink-0 font-display text-[17px] font-semibold text-cream sm:ml-0 sm:text-[19px]">
                  ₹{item.price}
                </span>

                <button
                  type="button"
                  onClick={() => onOrder(item.name)}
                  aria-label={`Order ${item.name} online`}
                  className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-white/15 text-cream/60 transition-all duration-300 hover:rotate-90 hover:border-ember hover:bg-ember hover:text-espresso"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

        <Reveal delay={100}>
          <p className="mt-10 text-[11px] font-medium uppercase tracking-[0.2em] text-cream/35">
            Oat milk standard · never an upcharge · pastries while they last
          </p>
        </Reveal>
      </div>
    </section>
  );
}