"use client";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { useI18n } from "@/lib/i18n";
import { Logo, ease } from "./ui";

const PANELS = 5;

/** Full-screen navy curtain: intro on first paint + wipe on in-page navigation. */
export default function Transitions() {
  const reduce = useReducedMotion();
  const { t } = useI18n();
  const [intro, setIntro] = useState(true);
  const [wiping, setWiping] = useState(false);

  // intro curtain
  useEffect(() => {
    if (reduce) return;
    document.body.style.overflow = "hidden";
    const id = setTimeout(() => {
      setIntro(false);
      document.body.style.overflow = "";
    }, 1500);
    return () => {
      clearTimeout(id);
      document.body.style.overflow = "";
    };
  }, [reduce]);

  // intercept in-page anchors → wipe, jump, reveal
  useEffect(() => {
    if (reduce) return;
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.button !== 0) return;
      const a = (e.target as HTMLElement | null)?.closest?.("a");
      if (!a) return;
      const href = a.getAttribute("href");
      if (!href || !href.startsWith("#") || href === "#") return;
      const target = document.querySelector(href);
      if (!target) return;

      e.preventDefault();
      setWiping(true);

      window.setTimeout(() => {
        const top = (target as HTMLElement).getBoundingClientRect().top + window.scrollY - (href === "#top" ? 0 : 72);
        window.scrollTo({ top, behavior: "instant" as ScrollBehavior });
        history.replaceState(null, "", href);
        setWiping(false);
      }, 620);
    };

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [reduce]);

  if (reduce) return null;

  return (
    <>
      {/* intro */}
      <AnimatePresence>
        {intro && (
          <motion.div className="pointer-events-none fixed inset-0 z-[120]" exit={{ transition: { duration: 0 } }}>
            <motion.div
              className="absolute inset-0 bg-ink"
              initial={{ y: 0 }}
              exit={{ y: "-102%" }}
              transition={{ duration: 1.1, ease }}
            />
            <motion.div
              className="absolute inset-0 grid place-items-center text-cream"
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, y: -40, transition: { duration: 0.5, ease } }}
              transition={{ duration: 0.8, ease }}
            >
              <div className="flex flex-col items-center gap-5">
                <Logo className="text-3xl md:text-5xl" />
                <motion.span
                  className="block h-px bg-cream/40"
                  initial={{ width: 0 }}
                  animate={{ width: 120 }}
                  transition={{ duration: 1.2, ease }}
                />
                <span className="text-[10px] font-semibold uppercase tracking-[0.42em] text-cream/50">
                  {t.hero.eyebrow}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* navigation wipe */}
      <div className="pointer-events-none fixed inset-0 z-[110] flex" aria-hidden>
        {Array.from({ length: PANELS }).map((_, i) => (
          <motion.span
            key={i}
            className="h-full flex-1 bg-ink"
            initial={{ scaleY: 0 }}
            animate={{ scaleY: wiping ? 1 : 0 }}
            style={{ originY: wiping ? 1 : 0 }}
            transition={{ duration: 0.5, ease, delay: (wiping ? i : PANELS - 1 - i) * 0.045 }}
          />
        ))}
      </div>
    </>
  );
}

/** Thin progress bar bound to scroll. */
export function ScrollProgress() {
  const [p, setP] = useState(0);
  useEffect(() => {
    const on = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      setP(h > 0 ? window.scrollY / h : 0);
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
    };
  }, []);
  return (
    <div className="fixed inset-x-0 top-0 z-[100] h-[2px] bg-transparent" aria-hidden>
      <div className="h-full origin-left bg-olive transition-transform duration-150" style={{ transform: `scaleX(${p})` }} />
    </div>
  );
}
