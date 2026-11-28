"use client";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, Clock, MapPin, Phone, Quote, ArrowUp } from "lucide-react";
import Image from "next/image";
import { useRef, useState } from "react";
import { useI18n } from "@/lib/i18n";
import { site } from "@/lib/site";
import { Eyebrow, Logo, Reveal, SplitHeading } from "./ui";

function IgIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} className="size-4" aria-hidden>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function WaIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="size-4" aria-hidden>
      <path d="M12.04 2C6.6 2 2.2 6.4 2.2 11.84c0 1.86.5 3.6 1.4 5.1L2 22l5.2-1.56a9.8 9.8 0 0 0 4.84 1.26h.01c5.43 0 9.84-4.4 9.84-9.84C21.89 6.4 17.47 2 12.04 2Zm0 17.9h-.01a8.2 8.2 0 0 1-4.17-1.14l-.3-.18-3.1.93.94-3.02-.2-.31a8.14 8.14 0 0 1-1.25-4.34c0-4.52 3.68-8.2 8.2-8.2 2.2 0 4.26.86 5.8 2.4a8.15 8.15 0 0 1 2.4 5.8c0 4.52-3.68 8.2-8.3 8.2Zm4.5-6.14c-.25-.13-1.46-.72-1.69-.8-.22-.08-.39-.13-.55.13-.17.25-.63.8-.78.96-.14.17-.29.19-.53.06-.25-.12-1.04-.38-1.98-1.22-.73-.65-1.23-1.46-1.37-1.71-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.13-.15.17-.25.25-.42.09-.17.04-.31-.02-.44-.06-.12-.55-1.34-.76-1.83-.2-.48-.4-.42-.55-.42l-.47-.01c-.16 0-.43.06-.65.3-.23.25-.86.84-.86 2.05s.88 2.38 1 2.54c.12.17 1.73 2.64 4.2 3.7.58.26 1.04.41 1.4.52.59.19 1.13.16 1.55.1.47-.07 1.46-.6 1.66-1.18.21-.57.21-1.07.15-1.17-.06-.11-.23-.17-.47-.3Z" />
    </svg>
  );
}

const gallery = [
  { src: "/img/latte-pour.jpg", alt: "Бариста вливает молоко в чашку", span: "md:col-span-2 md:row-span-2" },
  { src: "/img/bakery.jpg", alt: "Витрина со свежей выпечкой", span: "" },
  { src: "/img/interior-1.jpg", alt: "Зал кофейни" , span: "" },
  { src: "/img/portafilter.jpg", alt: "Портафильтр и зерно", span: "" },
  { src: "/img/terrace.jpg", alt: "Летняя терраса", span: "md:col-span-2" },
  { src: "/img/beans-flat.jpg", alt: "Кофейные зёрна и помол", span: "" },
  { src: "/img/cheers.jpg", alt: "Гости с кофе", span: "" },
  { src: "/img/interior-2.jpg", alt: "Интерьер у окна", span: "" },
];

export function Gallery() {
  const { t } = useI18n();
  return (
    <section id="gallery" className="mx-auto max-w-[1440px] px-5 py-24 md:px-10 md:py-36">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <Reveal><Eyebrow>{t.gallery.eyebrow}</Eyebrow></Reveal>
          <h2 className="mt-6 font-serif text-[clamp(2.8rem,7vw,6.5rem)] font-medium leading-[0.92] tracking-[-0.035em]">
            <SplitHeading key={t.gallery.title} lines={[t.gallery.title]} />
          </h2>
        </div>
        <Reveal delay={0.1}><p className="max-w-xs text-[15px] leading-relaxed text-ink-soft">{t.gallery.sub}</p></Reveal>
      </div>

      <div className="mt-12 grid auto-rows-[200px] grid-cols-2 gap-3 md:auto-rows-[230px] md:grid-cols-4 md:gap-4">
        {gallery.map((g, i) => (
          <Reveal key={g.src} delay={(i % 4) * 0.05} className={`group relative overflow-hidden rounded-[22px] bg-cream-2 ${g.span}`}>
            <Image src={g.src} alt={g.alt} fill sizes="(max-width:768px) 48vw, 32vw" className="object-cover transition-transform duration-[1.6s] ease-out-expo group-hover:scale-[1.07]" />
            <div className="absolute inset-0 bg-ink/0 transition-colors duration-700 group-hover:bg-ink/15" />
          </Reveal>
        ))}
      </div>
    </section>
  );
}

const reviews = [
  { name: "Айпери С.", role: { ru: "заходит по утрам", kg: "таң менен келет", en: "morning regular" }, text: { ru: "Лучший флэт уайт в городе — и единственное место, где меня помнят по имени и по напитку. Утро начинается здесь.", kg: "Шаардагы эң мыкты флэт уайт — жана мени атым менен эстеген жалгыз жай. Таң ушул жерден башталат.", en: "The best flat white in town — and the only place where they remember both my name and my order." }, avatar: "/img/flatwhite.jpg" },
  { name: "Данияр К.", role: { ru: "работает за ноутбуком", kg: "ноутбук менен иштейт", en: "works from here" }, text: { ru: "Тихо, светло, розетки у каждого столика. Провожу тут половину рабочей недели, и сырники по-прежнему лучшие.", kg: "Тынч, жарык, ар бир үстөлдө розетка. Жумуш жумасынын жарымын ушул жерде өткөрөм.", en: "Quiet, bright, a socket at every table. I spend half my work week here." }, avatar: "/img/egg-toast.jpg" },
  { name: "Мария Л.", role: { ru: "любит десерты", kg: "десертти жактырат", en: "dessert person" }, text: { ru: "Чизкейк с черникой — отдельный повод приехать через весь город. И матча настоящая, не порошок из пакетика.", kg: "Кара бүлдүркөндүү чизкейк үчүн шаардын аркы четинен келем. Матча да чыныгы.", en: "The blueberry cheesecake alone is worth crossing the city for. And the matcha is the real thing." }, avatar: "/img/cheesecake.jpg" },
];

export function Reviews() {
  const { t, lang } = useI18n();
  return (
    <section id="reviews" className="bg-cream-2/60 py-24 md:py-36">
      <div className="mx-auto max-w-[1440px] px-5 md:px-10">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <Reveal><Eyebrow>{t.reviews.eyebrow}</Eyebrow></Reveal>
            <h2 className="mt-6 font-serif text-[clamp(2.8rem,7vw,6.5rem)] font-medium leading-[0.92] tracking-[-0.035em]">
              <SplitHeading key={t.reviews.title} lines={[t.reviews.title]} />
            </h2>
          </div>
          <Reveal delay={0.1}>
            <span className="rounded-full border border-line px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-ink/40">{t.reviews.note}</span>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {reviews.map((r, i) => (
            <Reveal key={r.name} delay={i * 0.08} className="h-full">
              <figure className="flex h-full flex-col justify-between lift rounded-[28px] border border-line bg-cream p-8">
                <Quote className="size-7 text-olive/80" strokeWidth={1.2} />
                <blockquote className="mt-8 font-serif text-[1.45rem] leading-[1.35]">“{r.text[lang]}”</blockquote>
                <figcaption className="mt-10 flex items-center gap-3 border-t border-line pt-6">
                  <span className="relative size-11 overflow-hidden rounded-full">
                    <Image src={r.avatar} alt="" fill sizes="44px" className="object-cover" />
                  </span>
                  <span>
                    <span className="block text-sm font-semibold">{r.name}</span>
                    <span className="block text-xs text-ink-soft">{r.role[lang]}</span>
                  </span>
                  <span className="ml-auto text-sm tracking-[0.1em] text-olive" aria-label="5/5">★★★★★</span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Contacts() {
  const { t, lang } = useI18n();
  const [mapActive, setMapActive] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : ["-8%", "8%"]);
  const { lat, lng } = site.map;
  const bbox = [lng - 0.006, lat - 0.004, lng + 0.006, lat + 0.004].join("%2C");
  const mapSrc = `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${lat}%2C${lng}`;
  const route = `https://www.google.com/maps/search/?api=1&query=${lat}%2C${lng}`;

  const rows = [
    { icon: MapPin, label: t.contacts.address, value: `${site.address[lang]}, ${site.city[lang]}`, href: route },
    { icon: Phone, label: t.contacts.phone, value: site.phone, href: site.phoneHref },
  ];

  return (
    <section id="contacts" className="relative overflow-hidden bg-ink text-cream">
      <div ref={ref} className="absolute inset-0 opacity-20">
        <motion.div style={{ y }} className="absolute inset-[-10%]">
          <Image src="/img/interior-1.jpg" alt="" fill sizes="100vw" className="object-cover" />
        </motion.div>
      </div>

      <div className="relative mx-auto max-w-[1440px] px-5 py-24 md:px-10 md:py-36">
        <Reveal><Eyebrow light>{t.contacts.eyebrow}</Eyebrow></Reveal>
        <h2 className="mt-6 max-w-3xl font-serif text-[clamp(2.8rem,8vw,7.5rem)] font-medium leading-[0.9] tracking-[-0.035em]">
          <SplitHeading key={t.contacts.title} lines={[t.contacts.title]} />
        </h2>

        <div className="mt-16 grid gap-10 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-5">
            {rows.map((r) => (
              <Reveal key={r.label} className="group flex gap-4 border-b border-cream/15 pb-6">
                <r.icon className="mt-1 size-5 shrink-0 text-gold" strokeWidth={1.5} />
                <div className="flex-1">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-cream/50">{r.label}</p>
                  <a href={r.href} target={r.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className="mt-1.5 block font-serif text-2xl leading-snug transition-colors group-hover:text-gold md:text-3xl">
                    {r.value}
                  </a>
                </div>
              </Reveal>
            ))}

            <Reveal className="flex gap-4 border-b border-cream/15 pb-6">
              <Clock className="mt-1 size-5 shrink-0 text-gold" strokeWidth={1.5} />
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-cream/50">{t.contacts.hours}</p>
                <ul className="mt-2 space-y-1">
                  {site.hours.map((h) => (
                    <li key={h.time} className="flex gap-6 font-serif text-xl md:text-2xl">
                      <span className="w-28 text-cream/60">{h.days[lang]}</span>
                      <span className="tabular-nums">{h.time}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal className="flex flex-wrap gap-3">
              <a href={`https://instagram.com/${site.instagram}`} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-2 rounded-full border border-cream/25 px-5 py-3 text-sm font-semibold transition-colors hover:border-gold hover:bg-gold hover:text-ink">
                <IgIcon /> Instagram
                <ArrowUpRight className="size-3.5 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-2 rounded-full border border-cream/25 px-5 py-3 text-sm font-semibold transition-colors hover:border-gold hover:bg-gold hover:text-ink">
                <WaIcon /> WhatsApp
                <ArrowUpRight className="size-3.5 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </Reveal>

            <p className="text-xs text-cream/60">{t.contacts.demo}</p>
          </div>

          <Reveal delay={0.1} className="lg:col-span-7">
            <div className="relative h-[380px] overflow-hidden rounded-[28px] ring-1 ring-cream/15 md:h-full md:min-h-[460px]">
              <iframe
                src={mapSrc}
                title="KÖK COFFEE — карта"
                loading="lazy"
                className={`size-full contrast-[1.05] saturate-[0.85] ${mapActive ? "" : "pointer-events-none"}`}
                style={{ border: 0 }}
              />
              {!mapActive && (
                <button
                  onClick={() => setMapActive(true)}
                  aria-label={t.contacts.route}
                  className="absolute inset-0 grid place-items-center bg-ink/5 text-[11px] font-semibold uppercase tracking-[0.24em] text-transparent transition-colors hover:bg-ink/10 hover:text-cream focus-visible:text-cream"
                >
                  {t.contacts.route}
                </button>
              )}
              <a href={route} target="_blank" rel="noopener noreferrer" className="absolute bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full bg-cream px-5 py-3 text-sm font-semibold text-ink shadow-lg transition-transform duration-500 hover:scale-105">
                {t.contacts.route} <ArrowUpRight className="size-4" />
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  const { t } = useI18n();
  const links = [
    ["about", t.nav.about],
    ["menu", t.nav.menu],
    ["popular", t.nav.popular],
    ["gallery", t.nav.gallery],
    ["reviews", t.nav.reviews],
    ["contacts", t.nav.contacts],
  ] as const;

  return (
    <footer className="relative bg-ink text-cream">
      <div className="rule-gold absolute inset-x-0 top-0" aria-hidden />
      <div className="mx-auto max-w-[1440px] px-5 py-14 md:px-10">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <Logo className="text-2xl" />
            <p className="mt-4 max-w-xs font-serif text-xl italic text-cream/70">{t.footer.tagline}</p>
          </div>
          <nav aria-label="Footer" className="md:col-span-4">
            <ul className="grid grid-cols-2 gap-y-2.5 text-sm text-cream/70">
              {links.map(([id, label]) => (
                <li key={id}>
                  <a href={`#${id}`} className="transition-colors hover:text-cream">{label}</a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="space-y-2 text-sm text-cream/70 md:col-span-3">
            <a href={site.phoneHref} className="block transition-colors hover:text-cream">{site.phone}</a>
            <a href={`https://instagram.com/${site.instagram}`} target="_blank" rel="noopener noreferrer" className="block transition-colors hover:text-cream">@{site.instagram}</a>
            <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener noreferrer" className="block transition-colors hover:text-cream">WhatsApp</a>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-cream/10 pt-6 text-xs text-cream/60 sm:flex-row sm:items-center">
          <p>© 2026 KÖK COFFEE. {t.footer.rights}</p>
          <a href="#top" className="group inline-flex items-center gap-2 transition-colors hover:text-cream">
            {t.footer.top}
            <ArrowUp className="size-3.5 transition-transform duration-500 group-hover:-translate-y-1" />
          </a>
        </div>
      </div>
    </footer>
  );
}
