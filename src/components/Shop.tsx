"use client";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Check, Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useCart } from "@/lib/cart";
import { useI18n } from "@/lib/i18n";
import { categories, fmt, menu, type Category, type MenuItem } from "@/lib/menu";
import { site } from "@/lib/site";
import { Eyebrow, Reveal, SplitHeading, ease } from "./ui";

function AddButton({ item, compact, onDark }: { item: MenuItem; compact?: boolean; onDark?: boolean }) {
  const { add } = useCart();
  const { t, lang } = useI18n();
  const [done, setDone] = useState(false);
  useEffect(() => {
    if (!done) return;
    const id = setTimeout(() => setDone(false), 1400);
    return () => clearTimeout(id);
  }, [done]);

  return (
    <button
      onClick={() => {
        add(item.id);
        setDone(true);
      }}
      aria-label={`${t.menu.add}: ${item.name[lang]}`}
      className={`group/btn relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full font-semibold transition-colors duration-500 ${
        done ? "bg-olive text-cream" : onDark ? "bg-gold text-ink hover:bg-cream" : "bg-ink text-cream hover:bg-olive"
      } ${compact ? "size-11" : "h-11 px-5 text-[13px]"}`}
    >
      <AnimatePresence mode="wait" initial={false}>
        {done ? (
          <motion.span key="d" initial={{ y: 14, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -14, opacity: 0 }} className="flex items-center gap-2">
            <Check className="size-4" />
            {!compact && t.menu.added}
          </motion.span>
        ) : (
          <motion.span key="a" initial={{ y: 14, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -14, opacity: 0 }} className="flex items-center gap-2">
            <Plus className="size-4 transition-transform duration-500 group-hover/btn:rotate-90" />
            {!compact && t.menu.add}
          </motion.span>
        )}
      </AnimatePresence>
    </button>
  );
}

function MenuCard({ item }: { item: MenuItem }) {
  const { lang } = useI18n();
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.6, ease }}
      className="group flex flex-col"
    >
      <div className="relative aspect-[4/5] overflow-hidden rounded-[24px] bg-cream-2 shadow-[0_30px_60px_-40px_rgb(11_23_51/0.45)] transition-shadow duration-700 group-hover:shadow-[0_40px_70px_-35px_rgb(11_23_51/0.55)]">
        <Image
          src={item.img}
          alt={item.name[lang]}
          fill
          sizes="(max-width:640px) 92vw, (max-width:1024px) 46vw, 24vw"
          className="object-cover transition-transform duration-[1.4s] ease-out-expo group-hover:scale-[1.06]"
        />
        <div className="pointer-events-none absolute inset-0 rounded-[24px] ring-1 ring-inset ring-ink/5" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/40 via-transparent to-transparent opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
        {item.tag && (
          <span className="absolute left-4 top-4 rounded-full bg-ink/85 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-gold backdrop-blur">
            {item.tag[lang]}
          </span>
        )}
        <div className="absolute bottom-4 right-4 translate-y-2 opacity-100 transition-all duration-500 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100 md:group-focus-within:opacity-100">
          <AddButton item={item} compact />
        </div>
      </div>
      <div className="mt-5 flex items-start justify-between gap-4 border-t border-line pt-4">
        <div>
          <h3 className="font-serif text-[1.65rem] font-medium leading-tight">{item.name[lang]}</h3>
          <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{item.desc[lang]}</p>
          {item.volume && <p className="mt-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-ink/55">{item.volume}</p>}
        </div>
        <p className="shrink-0 whitespace-nowrap pt-1.5 font-serif text-xl font-medium italic tabular-nums text-olive">{fmt(item.price, lang)}</p>
      </div>
    </motion.article>
  );
}

export function MenuSection() {
  const { t, lang } = useI18n();
  const [cat, setCat] = useState<Category | "all">("all");
  const items = cat === "all" ? menu : menu.filter((m) => m.cat === cat);

  return (
    <section id="menu" className="bg-cream-2/60 py-24 md:py-36">
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <Reveal><Eyebrow>{t.menu.eyebrow}</Eyebrow></Reveal>
            <h2 className="mt-6 font-serif text-[clamp(3.5rem,11vw,10rem)] font-medium leading-[0.85] tracking-[-0.04em]">
              <SplitHeading key={t.menu.title} lines={[t.menu.title]} />
            </h2>
          </div>
          <Reveal delay={0.1}><p className="max-w-xs text-[15px] leading-relaxed text-ink-soft">{t.menu.sub}</p></Reveal>
        </div>

        {/* filters */}
        <div className="sticky top-[68px] z-30 -mx-5 mt-12 bg-cream-2/80 px-5 py-3 backdrop-blur-xl md:static md:mx-0 md:bg-transparent md:px-0 md:backdrop-blur-none">
          <div role="tablist" aria-label={t.menu.title} className="no-scrollbar flex gap-2 overflow-x-auto">
            {categories.map((c) => {
              const active = cat === c.id;
              const n = c.id === "all" ? menu.length : menu.filter((m) => m.cat === c.id).length;
              return (
                <button
                  key={c.id}
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCat(c.id)}
                  className={`relative shrink-0 rounded-full border px-5 py-2.5 text-[13px] font-semibold transition-colors duration-300 ${
                    active ? "border-ink text-cream" : "border-line text-ink/70 hover:border-ink/40 hover:text-ink"
                  }`}
                >
                  {active && (
                    <motion.span layoutId="cat-pill" className="absolute inset-0 -z-0 rounded-full bg-ink" transition={{ type: "spring", stiffness: 420, damping: 36 }} />
                  )}
                  <span className="relative">
                    {c.label[lang]} <sup className="ml-0.5 text-[9px] opacity-60">{n}</sup>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <motion.div layout className="mt-10 grid grid-cols-1 gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {items.map((item) => (
              <MenuCard key={item.id} item={item} />
            ))}
          </AnimatePresence>
        </motion.div>
        {items.length === 0 && <p className="mt-10 text-ink-soft">{t.menu.empty}</p>}
      </div>
    </section>
  );
}

export function Popular() {
  const { t, lang } = useI18n();
  const items = menu.filter((m) => m.popular);
  const track = useRef<HTMLDivElement>(null);
  const scroll = (d: number) => track.current?.scrollBy({ left: d * track.current.clientWidth * 0.7, behavior: "smooth" });

  return (
    <section id="popular" className="overflow-hidden bg-ink py-24 text-cream md:py-36">
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <Reveal><Eyebrow light>{t.popular.eyebrow}</Eyebrow></Reveal>
            <h2 className="mt-6 font-serif text-[clamp(2.8rem,7vw,6.5rem)] font-medium leading-[0.92] tracking-[-0.035em]">
              <SplitHeading key={t.popular.title} lines={[<em key="e" className="italic">{t.popular.title}</em>]} />
            </h2>
            <Reveal delay={0.1}><p className="mt-4 text-cream/60">{t.popular.sub}</p></Reveal>
          </div>
          <div className="flex gap-3">
            <button onClick={() => scroll(-1)} aria-label="Previous" className="grid size-12 place-items-center rounded-full border border-gold/40 transition-colors hover:bg-gold hover:text-ink">
              <ArrowLeft className="size-4" />
            </button>
            <button onClick={() => scroll(1)} aria-label="Next" className="grid size-12 place-items-center rounded-full border border-gold/40 transition-colors hover:bg-gold hover:text-ink">
              <ArrowRight className="size-4" />
            </button>
          </div>
        </div>
      </div>

      <div
        ref={track}
        className="no-scrollbar mt-14 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-4 md:px-10 xl:px-[max(2.5rem,calc((100vw-1440px)/2+2.5rem))]"
      >
        {items.map((item, i) => (
          <Reveal key={item.id} delay={i * 0.06} className="w-[78vw] shrink-0 snap-start sm:w-[46vw] lg:w-[30vw] xl:w-[400px]">
            <article className="group">
              <div className="relative aspect-[3/4] overflow-hidden rounded-[28px]">
                <Image src={item.img} alt={item.name[lang]} fill sizes="(max-width:640px) 78vw, 400px" className="object-cover transition-transform duration-[1.6s] ease-out-expo group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/10 to-transparent" />
                <div className="pointer-events-none absolute inset-0 rounded-[28px] ring-1 ring-inset ring-gold/20" />
                <span className="absolute left-6 top-5 font-serif text-6xl italic text-gold/90">{String(i + 1).padStart(2, "0")}</span>
                <div className="absolute inset-x-6 bottom-6 flex items-end justify-between gap-4">
                  <div>
                    <h3 className="font-serif text-3xl font-medium md:text-4xl">{item.name[lang]}</h3>
                    <p className="mt-1 text-sm font-semibold tracking-wide text-gold tabular-nums">{fmt(item.price, lang)}</p>
                  </div>
                  <AddButton item={item} compact onDark />
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function CartDrawer() {
  const { lines, total, open, setOpen, add, dec, remove, clear } = useCart();
  const { t, lang } = useI18n();

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const k = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", k);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", k);
    };
  }, [open, setOpen]);

  const order = [
    t.cart.greeting,
    ...lines.map((l) => `• ${l.item.name[lang]} × ${l.qty} — ${fmt(l.item.price * l.qty, lang)}`),
    `${t.cart.total}: ${fmt(total, lang)}`,
  ].join("\n");
  const wa = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(order)}`;

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            className="fixed inset-0 z-[80] bg-ink/40 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
          />
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label={t.cart.title}
            className="fixed inset-y-0 right-0 z-[90] flex w-full max-w-md flex-col bg-cream shadow-2xl"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.7, ease }}
          >
            <div className="flex items-center justify-between border-b border-line px-6 py-5">
              <h2 className="font-serif text-3xl font-medium">{t.cart.title}</h2>
              <button onClick={() => setOpen(false)} aria-label={t.cart.close} className="grid size-11 place-items-center rounded-full border border-line transition-colors hover:bg-ink hover:text-cream">
                <X className="size-4" />
              </button>
            </div>

            {lines.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
                <div className="grid size-20 place-items-center rounded-full bg-cream-2">
                  <ShoppingBag className="size-7 text-olive" strokeWidth={1.3} />
                </div>
                <p className="mt-6 font-serif text-3xl">{t.cart.empty}</p>
                <p className="mt-2 max-w-xs text-sm text-ink-soft">{t.cart.emptySub}</p>
                <a href="#menu" onClick={() => setOpen(false)} className="mt-8 rounded-full bg-ink px-6 py-3 text-sm font-semibold text-cream transition-colors hover:bg-olive">
                  {t.cart.toMenu}
                </a>
              </div>
            ) : (
              <>
                <ul className="flex-1 space-y-5 overflow-y-auto px-6 py-6">
                  <AnimatePresence initial={false}>
                    {lines.map((l) => (
                      <motion.li
                        key={l.id}
                        layout
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 30, height: 0 }}
                        transition={{ duration: 0.45, ease }}
                        className="flex gap-4"
                      >
                        <div className="relative size-20 shrink-0 overflow-hidden rounded-2xl">
                          <Image src={l.item.img} alt="" fill sizes="80px" className="object-cover" />
                        </div>
                        <div className="flex flex-1 flex-col justify-between">
                          <div className="flex items-start justify-between gap-2">
                            <p className="font-serif text-xl leading-tight">{l.item.name[lang]}</p>
                            <button onClick={() => remove(l.id)} aria-label="Remove" className="text-ink/40 transition-colors hover:text-ink">
                              <Trash2 className="size-4" />
                            </button>
                          </div>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center rounded-full border border-line">
                              <button onClick={() => dec(l.id)} aria-label="−" className="grid size-8 place-items-center"><Minus className="size-3.5" /></button>
                              <span className="w-6 text-center text-sm font-semibold tabular-nums">{l.qty}</span>
                              <button onClick={() => add(l.id)} aria-label="+" className="grid size-8 place-items-center"><Plus className="size-3.5" /></button>
                            </div>
                            <p className="text-sm font-semibold tabular-nums">{fmt(l.item.price * l.qty, lang)}</p>
                          </div>
                        </div>
                      </motion.li>
                    ))}
                  </AnimatePresence>
                </ul>
                <div className="border-t border-line px-6 py-6">
                  <div className="flex items-baseline justify-between">
                    <span className="text-sm text-ink-soft">{t.cart.total}</span>
                    <motion.span key={total} initial={{ y: -6, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="font-serif text-4xl font-medium tabular-nums">
                      {fmt(total, lang)}
                    </motion.span>
                  </div>
                  <a
                    href={wa}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 flex h-14 items-center justify-center gap-2 rounded-full bg-ink text-sm font-semibold text-cream transition-colors duration-500 hover:bg-olive"
                  >
                    {t.cart.checkout} <ArrowRight className="size-4" />
                  </a>
                  <button onClick={clear} className="mt-3 w-full py-2 text-xs font-semibold uppercase tracking-[0.2em] text-ink/50 hover:text-ink">
                    {t.cart.clear}
                  </button>
                </div>
              </>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
