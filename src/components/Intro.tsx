"use client";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ArrowUpRight, Coffee, Croissant, Leaf, Award } from "lucide-react";
import Image from "next/image";
import { useRef } from "react";
import { useI18n } from "@/lib/i18n";
import { Eyebrow, Reveal, SplitHeading, ease } from "./ui";

export function Hero() {
  const { t } = useI18n();
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "18%"]);
  const imgScale = useTransform(scrollYProgress, [0, 1], [1.08, reduce ? 1.08 : 1.2]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "-30%"]);

  return (
    <section id="top" ref={ref} className="relative min-h-[100svh] overflow-hidden pt-28 md:pt-32">
      {/* background: soft interior photo under an ivory veil + KÖK watermark */}
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden>
        <Image src="/img/interior-2.jpg" alt="" fill priority sizes="100vw" className="object-cover opacity-[0.18] blur-[2px] saturate-[0.7]" />
        <div className="absolute inset-0 bg-gradient-to-r from-cream via-cream/90 to-cream/60" />
        <div className="absolute inset-0 bg-gradient-to-t from-cream via-transparent to-cream/70" />
        <div className="aura absolute inset-0" />
        <span className="absolute -bottom-[0.18em] left-1/2 -translate-x-1/2 select-none whitespace-nowrap font-serif text-[34vw] font-medium leading-none tracking-[-0.05em] text-ink/[0.035]">KÖK</span>
      </div>
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-10 px-5 md:px-10 lg:grid-cols-12 lg:gap-6">
        <motion.div style={{ y: textY }} className="relative z-10 flex flex-col justify-center lg:col-span-7 lg:pb-16">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 0.2 }}>
            <Eyebrow>{t.hero.eyebrow}</Eyebrow>
          </motion.div>

          <h1 className="mt-6 font-serif text-[clamp(3.1rem,9.2vw,9.5rem)] font-medium leading-[0.9] tracking-[-0.035em]">
            <SplitHeading
              key={t.hero.title1}
              lines={[
                t.hero.title1,
                <em key="i" className="font-normal italic text-olive">{t.hero.title2}</em>,
                <span key="s" className="text-[0.52em] tracking-[-0.02em] text-ink/80">— {t.hero.title3}</span>,
              ]}
            />
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease, delay: 0.55 }}
            className="mt-8 max-w-md text-[15px] leading-relaxed text-ink-soft md:text-base"
          >
            {t.hero.text}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease, delay: 0.7 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <a
              href="#menu"
              className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-ink py-4 pl-7 pr-4 text-sm font-semibold text-cream"
            >
              <span className="absolute inset-0 origin-bottom scale-y-0 bg-olive transition-transform duration-700 ease-out-expo group-hover:scale-y-100" />
              <span className="relative">{t.hero.cta}</span>
              <span className="relative grid size-8 place-items-center rounded-full bg-cream text-ink transition-transform duration-700 ease-out-expo group-hover:rotate-45">
                <ArrowUpRight className="size-4" />
              </span>
            </a>
            <a href="#contacts" className="group inline-flex items-center gap-2 px-2 py-4 text-sm font-semibold">
              <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-left-bottom bg-no-repeat pb-0.5 transition-[background-size] duration-500 group-hover:bg-[length:100%_1px]">
                {t.hero.cta2}
              </span>
            </a>
          </motion.div>
        </motion.div>

        <div className="relative lg:col-span-5">
          {/* offset gold arch outline */}
          <motion.div
            aria-hidden
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.2, delay: 1 }}
            className="pointer-events-none absolute inset-x-0 top-0 mx-auto aspect-[4/5] w-full max-w-[520px] translate-x-4 -translate-y-4 rounded-t-[999px] rounded-b-3xl border border-olive/35 lg:aspect-[3/4.4]"
          />
          <motion.div
            initial={{ clipPath: "inset(100% 0 0 0 round 999px 999px 24px 24px)" }}
            animate={{ clipPath: "inset(0% 0 0 0 round 999px 999px 24px 24px)" }}
            transition={{ duration: 1.6, ease, delay: 0.15 }}
            className="relative mx-auto aspect-[4/5] w-full max-w-[520px] overflow-hidden rounded-t-[999px] rounded-b-3xl bg-cream-2 lg:aspect-[3/4.4]"
          >
            <motion.div style={{ y: imgY, scale: imgScale }} className="absolute inset-0">
              <Image
                src="/img/hero-cappuccino.jpg"
                alt="Капучино с латте-артом в KÖK COFFEE"
                fill
                priority
                sizes="(max-width: 1024px) 90vw, 40vw"
                className="object-cover"
              />
            </motion.div>
          </motion.div>

          {/* rotating badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease, delay: 1.1 }}
            className="absolute -left-2 bottom-8 grid size-32 place-items-center md:-left-10 md:size-36"
          >
            <svg viewBox="0 0 100 100" className="absolute inset-0 animate-[spin_22s_linear_infinite] motion-reduce:animate-none">
              <defs>
                <path id="c" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" />
              </defs>
              <circle cx="50" cy="50" r="50" className="fill-ink" />
              <circle cx="50" cy="50" r="46.5" fill="none" className="stroke-gold/40" strokeWidth="0.4" />
              <text className="fill-gold text-[8.6px] font-semibold uppercase tracking-[0.2em]">
                <textPath href="#c">{t.hero.badge} · {t.hero.badge} ·</textPath>
              </text>
            </svg>
            <Coffee className="relative size-7 text-gold" strokeWidth={1.4} />
          </motion.div>
        </div>
      </div>

      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        className="mx-auto mt-10 hidden w-max items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.3em] text-ink/60 md:flex lg:absolute lg:bottom-8 lg:left-10"
      >
        <ArrowDown className="size-3.5 animate-bounce motion-reduce:animate-none" /> {t.hero.scroll}
      </motion.a>
    </section>
  );
}

export function Marquee() {
  const { t } = useI18n();
  const items = [...t.marquee, ...t.marquee];
  const band = (dark: boolean, reverse: boolean) => (
    <div
      className={`overflow-hidden py-4 md:py-5 ${dark ? "bg-ink text-cream" : "bg-gold text-ink"} shadow-[0_20px_40px_-20px_rgb(11_23_51/0.5)]`}
    >
      <div className="marquee flex w-max items-center gap-10 whitespace-nowrap" style={reverse ? { animationDirection: "reverse" } : undefined}>
        {items.map((m, i) => (
          <span key={i} className="flex items-center gap-10 font-serif text-2xl italic md:text-4xl">
            {m}
            <span className={`not-italic ${dark ? "text-gold" : "text-ink/70"}`}>✦</span>
          </span>
        ))}
      </div>
    </div>
  );
  return (
    <div className="relative mt-16 h-[150px] overflow-hidden md:mt-8 md:h-[200px]" aria-hidden>
      <div className="absolute inset-x-[-5%] top-1/2 -translate-y-1/2 rotate-[2.5deg]">{band(false, true)}</div>
      <div className="absolute inset-x-[-5%] top-1/2 -translate-y-1/2 -rotate-[2.5deg]">{band(true, false)}</div>
    </div>
  );
}

const valueIcons = [Award, Croissant, Leaf, Coffee];

export function About() {
  const { t } = useI18n();
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y1 = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [60, -60]);
  const y2 = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [-40, 80]);

  return (
    <section id="about" className="mx-auto max-w-[1440px] px-5 py-24 md:px-10 md:py-40">
      <div className="grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <Reveal>
            <Eyebrow>{t.about.eyebrow}</Eyebrow>
          </Reveal>
          <h2 className="mt-6 font-serif text-[clamp(2.4rem,5.4vw,5rem)] font-medium leading-[0.98] tracking-[-0.03em]">
            <SplitHeading key={t.about.title} lines={[t.about.title]} />
          </h2>
          <div className="mt-10 grid gap-6 text-[15px] leading-relaxed text-ink-soft md:grid-cols-2 md:text-base">
            <Reveal delay={0.1}><p>{t.about.p1}</p></Reveal>
            <Reveal delay={0.2}><p>{t.about.p2}</p></Reveal>
          </div>

          <div className="mt-14 grid grid-cols-3 border-t border-line">
            {t.about.stats.map((s, i) => (
              <Reveal key={i} delay={0.1 * i} className="border-line pt-6 pr-3 [&:not(:first-child)]:border-l [&:not(:first-child)]:pl-4 md:[&:not(:first-child)]:pl-6">
                <div className="font-serif text-4xl font-medium italic tracking-tight text-olive md:text-6xl">{s.n}</div>
                <div className="mt-2 text-xs leading-snug text-ink-soft md:text-sm">{s.l}</div>
              </Reveal>
            ))}
          </div>
        </div>

        <div ref={ref} className="relative grid grid-cols-2 gap-4 lg:col-span-6 lg:pl-10">
          <motion.div style={{ y: y1 }} className="relative mt-16 aspect-[3/4] overflow-hidden rounded-[28px]">
            <Image src="/img/interior-3.jpg" alt="Интерьер с живыми растениями" fill sizes="(max-width:1024px) 45vw, 22vw" className="object-cover transition-transform duration-[1.6s] ease-out-expo hover:scale-105" />
          </motion.div>
          <motion.div style={{ y: y2 }} className="relative aspect-[3/4] overflow-hidden rounded-t-[999px] rounded-b-[28px]">
            <Image src="/img/pourover.jpg" alt="Бариста готовит пуровер" fill sizes="(max-width:1024px) 45vw, 22vw" className="object-cover transition-transform duration-[1.6s] ease-out-expo hover:scale-105" />
          </motion.div>
        </div>
      </div>

      <div className="mt-24 grid gap-px overflow-hidden rounded-[28px] border border-gold/20 bg-gold/15 shadow-[0_40px_80px_-50px_rgb(11_23_51/0.6)] sm:grid-cols-2 lg:grid-cols-4">
        {t.about.values.map((v, i) => {
          const Icon = valueIcons[i];
          return (
            <Reveal key={i} delay={0.08 * i} className="group h-full bg-ink p-8 text-cream transition-colors duration-500 hover:bg-[#0f1f42]">
              <Icon className="size-6 text-gold transition-transform duration-700 ease-out-expo group-hover:-translate-y-1 group-hover:rotate-6" strokeWidth={1.4} />
              <h3 className="mt-10 font-serif text-2xl font-medium">{v.t}</h3>
              <p className="mt-3 text-sm leading-relaxed text-cream/70">{v.d}</p>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
