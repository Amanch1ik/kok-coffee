/**
 * DEMO contact data — replace with the real ones before launch.
 * Everything on the site reads from this single object.
 */
export const site = {
  name: "KÖK COFFEE",
  url: "https://kokcoffee.kg", // demo domain
  address: {
    ru: "ул. Киевская, 000 (демо-адрес)",
    kg: "Киев көчөсү, 000 (демо-дарек)",
    en: "Kievskaya St, 000 (demo address)",
  },
  city: { ru: "Бишкек, Кыргызстан", kg: "Бишкек, Кыргызстан", en: "Bishkek, Kyrgyzstan" },
  phone: "+996 700 000 000", // demo
  phoneHref: "tel:+996700000000",
  whatsapp: "996700000000", // demo, digits only
  instagram: "kok.coffee.demo", // demo handle
  // Map center — central Bishkek (approx.)
  map: { lat: 42.8746, lng: 74.6122 },
  hours: [
    { days: { ru: "Пн — Пт", kg: "Дш — Жм", en: "Mon — Fri" }, time: "08:00 — 22:00" },
    { days: { ru: "Сб — Вс", kg: "Иш — Жк", en: "Sat — Sun" }, time: "09:00 — 23:00" },
  ],
} as const;
