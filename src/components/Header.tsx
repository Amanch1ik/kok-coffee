"use client";
import { AnimatePresence, motion } from "framer-motion";
import { Menu as MenuIcon, ShoppingBag, X } from "lucide-react";
import { useEffect, useState } from "react";
import { useCart } from "@/lib/cart";
import { useI18n } from "@/lib/i18n";
import type { Lang } from "@/lib/menu";
import { site } from "@/lib/site";
import { Logo, ease } from "./ui";

const langs: { id: Lang; label: string }[] = [
  { id: "ru", label: "RU" },
  { id: "kg", label: "KG" },
  { id: "en", label: "EN" },
];

export function LangSwitch({ dark }: { dark?: boolean }) {
  const { lang, setLang, t } = useI18n();
  return (
    <div role="group" aria-label={t.a11y.lang} className={`relative flex rounded-full p-1 ${dark ? "bg-cream/10" : "bg-ink/5"}`}>
      {langs.map((l) => (
        <button
          key={l.id}
          onClick={() => setLang(l.id)}
          aria-pressed={lang === l.id}
          className={`relative z-10 rounded-full px-2.5 py-1 text-[11px] font-semibold tracking-wider transition-colors ${
            lang === l.id ? (dark ? "text-ink" : "text-cream") : dark ? "text-cream/70 hover:text-cream" : "text-ink/60 hover:text-ink"
          }`}
        >
          {lang === l.id && (
            <motion.span
              layoutId={dark ? "lang-pill-dark" : "lang-pill"}
              className={`absolute inset-0 -z-10 rounded-full ${dark ? "bg-cream" : "bg-ink"}`}
              transition={{ type: "spring", stiffness: 500, damping: 38 }}
            />
          )}
          {l.label}
        </button>
      ))}
    </div>
  );
}

export function CartButton({ className = "" }: { className?: string }) {
  const { count, setOpen } = useCart();
  const { t } = useI18n();
  return (
    <button
      onClick={() => setOpen(true)}
      aria-label={`${t.cart.open} (${count})`}
      className={`group relative grid size-11 place-items-center rounded-full bg-ink text-cream transition-transform duration-500 ease-out-expo hover:scale-105 active:scale-95 ${className}`}
    >
      <ShoppingBag className="size-[18px]" strokeWidth={1.6} />
      <AnimatePresence>
        {count > 0 && (
          <motion.span
            key={count}
            initial={{ scale: 0.4, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.4, opacity: 0 }}
            transition={{ type: "spring", stiffness: 600, damping: 22 }}
            className="absolute -right-1 -top-1 grid min-w-5 h-5 place-items-center rounded-full bg-olive px-1 text-[10px] font-bold text-cream ring-2 ring-cream"
          >
            {count}
          </motion.span>
        )}
      </AnimatePresence>
    </button>
  );
}

export default function Header() {
  const { t } = useI18n();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const links = [
    ["about", t.nav.about],
    ["menu", t.nav.menu],
    ["popular", t.nav.popular],
    ["gallery", t.nav.gallery],
    ["reviews", t.nav.reviews],
    ["contacts", t.nav.contacts],
  ] as const;

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const k = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [open]);

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-cream">
        {t.a11y.skip}
      </a>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-700 ease-out-expo ${
          scrolled ? "bg-cream/80 py-3 shadow-[0_1px_0_var(--color-line)] backdrop-blur-xl" : "py-5"
        }`}
      >
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-6 px-5 md:px-10">
          <a href="#top" aria-label="KÖK COFFEE" className="text-ink">
            <Logo className="text-xl" />
          </a>

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-8">
              {links.map(([id, label]) => (
                <li key={id}>
                  <a href={`#${id}`} className="group relative text-[13px] font-medium text-ink/80 transition-colors hover:text-ink">
                    {label}
                    <span className="absolute -bottom-1 left-0 h-px w-full origin-right scale-x-0 bg-olive transition-transform duration-500 ease-out-expo group-hover:origin-left group-hover:scale-x-100" />
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <div className="hidden sm:block">
              <LangSwitch />
            </div>
            <CartButton />
            <button
              onClick={() => setOpen(true)}
              aria-label={t.a11y.menuOpen}
              aria-expanded={open}
              className="grid size-11 place-items-center rounded-full border border-line lg:hidden"
            >
              <MenuIcon className="size-[18px]" strokeWidth={1.6} />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-modal="true"
            className="fixed inset-0 z-[70] flex flex-col bg-ink text-cream lg:hidden"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.8, ease }}
          >
            <div className="flex items-center justify-between px-5 py-5">
              <Logo className="text-xl" />
              <button onClick={() => setOpen(false)} aria-label={t.a11y.menuClose} className="grid size-11 place-items-center rounded-full border border-cream/20">
                <X className="size-[18px]" strokeWidth={1.6} />
              </button>
            </div>
            <nav className="flex flex-1 flex-col justify-center px-6">
              <ul className="space-y-1">
                {links.map(([id, label], i) => (
                  <li key={id} className="overflow-hidden">
                    <motion.a
                      href={`#${id}`}
                      onClick={() => setOpen(false)}
                      initial={{ y: "110%" }}
                      animate={{ y: 0 }}
                      transition={{ duration: 0.9, ease, delay: 0.25 + i * 0.06 }}
                      className="flex items-baseline gap-4 py-1 font-serif text-[13vw] leading-[1.05] sm:text-6xl"
                    >
                      <span className="font-sans text-xs tracking-widest text-gold/80">{String(i + 1).padStart(2, "0")}</span>
                      {label}
                    </motion.a>
                  </li>
                ))}
              </ul>
            </nav>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
              className="flex items-end justify-between gap-4 border-t border-cream/10 px-6 py-6 text-sm text-cream/70"
            >
              <div>
                <a href={site.phoneHref} className="block">{site.phone}</a>
                <a href={`https://instagram.com/${site.instagram}`} target="_blank" rel="noopener noreferrer">@{site.instagram}</a>
              </div>
              <LangSwitch dark />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
