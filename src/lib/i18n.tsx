"use client";
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type { Lang } from "./menu";

const dict = {
  ru: {
    nav: { about: "О нас", menu: "Меню", popular: "Популярное", gallery: "Галерея", reviews: "Отзывы", contacts: "Контакты" },
    hero: {
      eyebrow: "Specialty coffee · Бишкек",
      title1: "Ваш момент",
      title2: "спокойствия.",
      title3: "В каждой чашке",
      text: "Кофе свежей обжарки, домашняя выпечка и тихое место в центре города — чтобы замедлиться хотя бы на одну чашку.",
      cta: "Посмотреть меню",
      cta2: "Как нас найти",
      scroll: "Листайте",
      badge: "Обжариваем каждую неделю",
    },
    marquee: ["Свежая обжарка", "Домашняя выпечка", "Альтернатива", "Матча из Удзи", "Завтраки весь день", "Тихие утра"],
    about: {
      eyebrow: "01 — О нас",
      title: "Кофейня, где время идёт чуть медленнее",
      p1: "KÖK — по-кыргызски «синий», цвет неба над Ала-Тоо. Мы открылись с простой идеей: делать честный кофе и дать городу место, где можно выдохнуть.",
      p2: "Мы работаем с зерном specialty-класса, обжариваем небольшими партиями и печём всё сами — от круассанов до чизкейков. Без спешки, без компромиссов.",
      stats: [
        { n: "12", l: "сортов зерна в году" },
        { n: "27", l: "слоёв в круассане" },
        { n: "7:58", l: "первая чашка утром" },
      ],
      values: [
        { t: "Specialty-зерно", d: "Только лоты с оценкой от 84 баллов SCA." },
        { t: "Своя выпечка", d: "Тесто, кремы и соусы — каждое утро на нашей кухне." },
        { t: "Тишина и свет", d: "Мягкий свет, живые растения и музыка вполголоса." },
        { t: "Бариста-чемпионы", d: "Команда, которая знает о кофе всё и не делает из этого шоу." },
      ],
    },
    menu: {
      eyebrow: "02 — Меню",
      title: "Меню",
      sub: "Цены в сомах. Выберите категорию и соберите свой заказ.",
      add: "В корзину",
      added: "Добавлено",
      empty: "В этой категории пока пусто.",
    },
    popular: { eyebrow: "03 — Популярное", title: "Выбор гостей", sub: "То, за чем возвращаются снова." },
    gallery: { eyebrow: "04 — Галерея", title: "Атмосфера", sub: "Свет, пар над чашкой и запах свежей обжарки." },
    reviews: { eyebrow: "05 — Отзывы", title: "Говорят гости", note: "Демонстрационные отзывы" },
    contacts: {
      eyebrow: "06 — Контакты",
      title: "Заходите в гости",
      address: "Адрес",
      phone: "Телефон",
      hours: "Часы работы",
      social: "Соцсети",
      route: "Построить маршрут",
      demo: "Демо-данные — замените на реальные в src/lib/site.ts",
    },
    cart: {
      title: "Ваш заказ",
      empty: "Корзина пуста",
      emptySub: "Добавьте что-нибудь из меню — мы уже греем молоко.",
      total: "Итого",
      checkout: "Заказать в WhatsApp",
      clear: "Очистить",
      toMenu: "Перейти в меню",
      greeting: "Здравствуйте! Хочу заказать:",
      open: "Открыть корзину",
      close: "Закрыть",
    },
    footer: { tagline: "Ваш момент спокойствия. В каждой чашке.", rights: "Все права защищены.", top: "Наверх" },
    a11y: { menuOpen: "Открыть меню", menuClose: "Закрыть меню", lang: "Язык", skip: "Перейти к содержанию" },
  },
  kg: {
    nav: { about: "Биз жөнүндө", menu: "Меню", popular: "Популярдуу", gallery: "Галерея", reviews: "Пикирлер", contacts: "Байланыш" },
    hero: {
      eyebrow: "Specialty coffee · Бишкек",
      title1: "Сиздин",
      title2: "тынчтык көз ирмемиңиз.",
      title3: "Ар бир чыныда",
      text: "Жаңы куурулган кофе, үй нандары жана шаардын борборундагы тынч жай — жок дегенде бир чыныга токтоп калуу үчүн.",
      cta: "Менюну көрүү",
      cta2: "Бизди кантип табуу",
      scroll: "Ылдый",
      badge: "Ар жумада куурабыз",
    },
    marquee: ["Жаңы куурулган", "Үй нандары", "Альтернатива", "Удзи матчасы", "Эртең мененки тамак күнү бою", "Тынч таңдар"],
    about: {
      eyebrow: "01 — Биз жөнүндө",
      title: "Убакыт бир аз жайыраак өткөн кофейня",
      p1: "KÖK — Ала-Тоонун үстүндөгү асмандын түсү. Биз жөнөкөй ой менен ачылдык: чынчыл кофе жасоо жана шаарга дем алчу жай берүү.",
      p2: "Specialty-класстагы дан менен иштейбиз, аз-аздан куурабыз жана баарын өзүбүз бышырабыз — круассандан чизкейкке чейин.",
      stats: [
        { n: "12", l: "жылына дан сорту" },
        { n: "27", l: "круассандагы катмар" },
        { n: "7:58", l: "таңкы биринчи чыны" },
      ],
      values: [
        { t: "Specialty-дан", d: "SCA боюнча 84 баллдан жогору лоттор гана." },
        { t: "Өз нандарыбыз", d: "Камыр, крем жана соустар — ар таң биздин ашканада." },
        { t: "Тынчтык жана жарык", d: "Жумшак жарык, тирүү өсүмдүктөр жана акырын музыка." },
        { t: "Чемпион бариста", d: "Кофе жөнүндө баарын билген команда." },
      ],
    },
    menu: {
      eyebrow: "02 — Меню",
      title: "Меню",
      sub: "Баалар сом менен. Категорияны тандап, заказыңызды түзүңүз.",
      add: "Себетке",
      added: "Кошулду",
      empty: "Бул категория азырынча бош.",
    },
    popular: { eyebrow: "03 — Популярдуу", title: "Коноктордун тандоосу", sub: "Кайра-кайра келип ичкендер." },
    gallery: { eyebrow: "04 — Галерея", title: "Атмосфера", sub: "Жарык, чынынын үстүндөгү буу жана жаңы куурулган жыт." },
    reviews: { eyebrow: "05 — Пикирлер", title: "Коноктор айтат", note: "Демонстрациялык пикирлер" },
    contacts: {
      eyebrow: "06 — Байланыш",
      title: "Конокко келиңиз",
      address: "Дарек",
      phone: "Телефон",
      hours: "Иш убактысы",
      social: "Соцтармактар",
      route: "Маршрут куруу",
      demo: "Демо-маалымат — src/lib/site.ts ичинде алмаштырыңыз",
    },
    cart: {
      title: "Сиздин заказ",
      empty: "Себет бош",
      emptySub: "Менюдан бир нерсе кошуңуз — сүттү жылытып жатабыз.",
      total: "Жалпы",
      checkout: "WhatsApp аркылуу заказ",
      clear: "Тазалоо",
      toMenu: "Менюга өтүү",
      greeting: "Саламатсызбы! Заказ бергим келет:",
      open: "Себетти ачуу",
      close: "Жабуу",
    },
    footer: { tagline: "Сиздин тынчтык көз ирмемиңиз. Ар бир чыныда.", rights: "Бардык укуктар корголгон.", top: "Өйдө" },
    a11y: { menuOpen: "Менюну ачуу", menuClose: "Менюну жабуу", lang: "Тил", skip: "Мазмунга өтүү" },
  },
  en: {
    nav: { about: "About", menu: "Menu", popular: "Popular", gallery: "Gallery", reviews: "Reviews", contacts: "Contacts" },
    hero: {
      eyebrow: "Specialty coffee · Bishkek",
      title1: "Your moment",
      title2: "of calm.",
      title3: "In every cup",
      text: "Freshly roasted coffee, house-made pastry and a quiet corner in the city centre — a reason to slow down, at least for one cup.",
      cta: "View the menu",
      cta2: "Find us",
      scroll: "Scroll",
      badge: "Roasted every week",
    },
    marquee: ["Fresh roast", "House pastry", "Slow brew", "Uji matcha", "All-day breakfast", "Quiet mornings"],
    about: {
      eyebrow: "01 — About",
      title: "A coffee house where time runs a little slower",
      p1: "KÖK means “blue” in Kyrgyz — the colour of the sky above Ala-Too. We opened with a simple idea: make honest coffee and give the city a place to breathe out.",
      p2: "We source specialty-grade beans, roast in small batches and bake everything in-house — from croissants to cheesecakes. No rush, no shortcuts.",
      stats: [
        { n: "12", l: "origins a year" },
        { n: "27", l: "layers in a croissant" },
        { n: "7:58", l: "first cup of the day" },
      ],
      values: [
        { t: "Specialty beans", d: "Only lots scoring 84+ on the SCA scale." },
        { t: "Baked in-house", d: "Dough, creams and sauces — made every morning." },
        { t: "Quiet & light", d: "Soft light, real plants and music at half volume." },
        { t: "Champion baristas", d: "A team that knows coffee deeply and never makes it a show." },
      ],
    },
    menu: {
      eyebrow: "02 — Menu",
      title: "Menu",
      sub: "Prices in Kyrgyz som. Pick a category and build your order.",
      add: "Add to cart",
      added: "Added",
      empty: "Nothing here yet.",
    },
    popular: { eyebrow: "03 — Popular", title: "Guests’ favourites", sub: "The ones people come back for." },
    gallery: { eyebrow: "04 — Gallery", title: "Atmosphere", sub: "Light, steam over the cup and the smell of fresh roast." },
    reviews: { eyebrow: "05 — Reviews", title: "What guests say", note: "Demo reviews" },
    contacts: {
      eyebrow: "06 — Contacts",
      title: "Come by",
      address: "Address",
      phone: "Phone",
      hours: "Opening hours",
      social: "Social",
      route: "Get directions",
      demo: "Demo data — replace in src/lib/site.ts",
    },
    cart: {
      title: "Your order",
      empty: "Your cart is empty",
      emptySub: "Add something from the menu — we’re already steaming the milk.",
      total: "Total",
      checkout: "Order via WhatsApp",
      clear: "Clear",
      toMenu: "Go to menu",
      greeting: "Hello! I'd like to order:",
      open: "Open cart",
      close: "Close",
    },
    footer: { tagline: "Your moment of calm. In every cup.", rights: "All rights reserved.", top: "Back to top" },
    a11y: { menuOpen: "Open menu", menuClose: "Close menu", lang: "Language", skip: "Skip to content" },
  },
} as const;

export type Dict = (typeof dict)["ru"];

const Ctx = createContext<{ lang: Lang; setLang: (l: Lang) => void; t: Dict }>({
  lang: "ru",
  setLang: () => {},
  t: dict.ru,
});

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("ru");

  useEffect(() => {
    try {
      const saved = localStorage.getItem("kok-lang") as Lang | null;
      // hydration-safe: читаем сохранённый язык только на клиенте
      // eslint-disable-next-line react-hooks/set-state-in-effect
      if (saved && saved in dict) setLangState(saved);
    } catch {}
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang === "kg" ? "ky" : lang;
  }, [lang]);

  const setLang = (l: Lang) => {
    setLangState(l);
    try {
      localStorage.setItem("kok-lang", l);
    } catch {}
  };

  return <Ctx.Provider value={{ lang, setLang, t: dict[lang] as unknown as Dict }}>{children}</Ctx.Provider>;
}

export const useI18n = () => useContext(Ctx);
