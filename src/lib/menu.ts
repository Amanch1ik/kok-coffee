export type Lang = "ru" | "kg" | "en";
export type L = Record<Lang, string>;
export type Category = "coffee" | "cold" | "tea" | "desserts" | "breakfast";

export type MenuItem = {
  id: string;
  cat: Category;
  price: number;
  img: string;
  name: L;
  desc: L;
  volume?: string;
  popular?: boolean;
  tag?: L;
};

const t = (ru: string, kg: string, en: string): L => ({ ru, kg, en });

export const categories: { id: Category | "all"; label: L }[] = [
  { id: "all", label: t("Всё", "Баары", "All") },
  { id: "coffee", label: t("Кофе", "Кофе", "Coffee") },
  { id: "cold", label: t("Холодные", "Муздак", "Cold") },
  { id: "tea", label: t("Чай", "Чай", "Tea") },
  { id: "desserts", label: t("Десерты", "Десерттер", "Desserts") },
  { id: "breakfast", label: t("Завтраки", "Эртең мененки", "Breakfast") },
];

export const menu: MenuItem[] = [
  // coffee
  { id: "espresso", cat: "coffee", price: 160, img: "/img/espresso.jpg", volume: "30 ml",
    name: t("Эспрессо", "Эспрессо", "Espresso"),
    desc: t("Плотный шот с нотами какао и чернослива.", "Какао жана кара өрүк даамы бар коюу шот.", "Dense shot with notes of cocoa and prune.") },
  { id: "americano", cat: "coffee", price: 180, img: "/img/americano.jpg", volume: "250 ml",
    name: t("Американо", "Американо", "Americano"),
    desc: t("Эспрессо и горячая вода — чисто и честно.", "Эспрессо жана ысык суу — таза жана так.", "Espresso and hot water — clean and honest.") },
  { id: "cappuccino", cat: "coffee", price: 230, img: "/img/cappuccino.jpg", volume: "250 ml", popular: true,
    name: t("Капучино", "Капучино", "Cappuccino"),
    desc: t("Бархатная молочная пена, баланс сладости и горчинки.", "Баркыттай сүт көбүгү, таттуу менен ачуунун тең салмагы.", "Velvet milk foam, sweetness balanced with bitterness.") },
  { id: "latte", cat: "coffee", price: 250, img: "/img/latte-pour.jpg", volume: "350 ml", popular: true,
    name: t("Латте", "Латте", "Latte"),
    desc: t("Мягкий, молочный, с тонким латте-артом.", "Жумшак, сүттүү, жука латте-арт менен.", "Soft and milky, finished with latte art.") },
  { id: "flatwhite", cat: "coffee", price: 260, img: "/img/flatwhite.jpg", volume: "200 ml", popular: true,
    name: t("Флэт уайт", "Флэт уайт", "Flat white"),
    desc: t("Двойной ристретто и тонкий слой микропены.", "Кош ристретто жана жука микрокөбүк.", "Double ristretto under a thin microfoam.") },
  { id: "raf", cat: "coffee", price: 280, img: "/img/lattes-plants.jpg", volume: "300 ml",
    name: t("Раф лаванда", "Лаванда раф", "Lavender raf"),
    desc: t("Сливки, эспрессо и домашний лавандовый сироп.", "Каймак, эспрессо жана үй лаванда сиропу.", "Cream, espresso and house lavender syrup."),
    tag: t("Авторский", "Автордук", "Signature") },
  { id: "pourover", cat: "coffee", price: 290, img: "/img/pourover.jpg", volume: "300 ml",
    name: t("Пуровер", "Пуровер", "Pour-over"),
    desc: t("Эфиопия, светлая обжарка. Цитрус и жасмин.", "Эфиопия, ачык куурулган. Цитрус жана жасмин.", "Ethiopia, light roast. Citrus and jasmine.") },
  // cold
  { id: "icelatte", cat: "cold", price: 270, img: "/img/iced-latte.jpg", volume: "400 ml", popular: true,
    name: t("Айс латте", "Айс латте", "Iced latte"),
    desc: t("Эспрессо, холодное молоко и много льда.", "Эспрессо, муздак сүт жана көп муз.", "Espresso, cold milk and plenty of ice.") },
  { id: "icemocha", cat: "cold", price: 300, img: "/img/iced-mocha.jpg", volume: "400 ml",
    name: t("Айс мокко", "Айс мокко", "Iced mocha"),
    desc: t("Бельгийский шоколад, эспрессо, лёд.", "Бельгия шоколады, эспрессо, муз.", "Belgian chocolate, espresso, ice.") },
  { id: "icedtea", cat: "cold", price: 240, img: "/img/iced-tea.jpg", volume: "400 ml",
    name: t("Айс ти лайм-мята", "Лайм-жалбыз айс ти", "Lime-mint iced tea"),
    desc: t("Холодный чёрный чай, лайм и свежая мята.", "Муздак кара чай, лайм жана жаңы жалбыз.", "Cold black tea, lime and fresh mint.") },
  // tea
  { id: "matcha", cat: "tea", price: 320, img: "/img/matcha.jpg", volume: "300 ml", popular: true,
    name: t("Матча латте", "Матча латте", "Matcha latte"),
    desc: t("Церемониальная матча из Удзи на молоке.", "Удзиден церемониялык матча сүт менен.", "Ceremonial Uji matcha with milk.") },
  { id: "milktea", cat: "tea", price: 220, img: "/img/milk-tea.jpg", volume: "350 ml",
    name: t("Чай с молоком", "Сүттүү чай", "Milk tea"),
    desc: t("Ассам, молоко и кардамон — как дома.", "Ассам, сүт жана кардамон — үйдөгүдөй.", "Assam, milk and cardamom — like home.") },
  // desserts
  { id: "cheesecake", cat: "desserts", price: 350, img: "/img/cheesecake.jpg",
    name: t("Чизкейк", "Чизкейк", "Cheesecake"),
    desc: t("Нью-Йорк с черничным конфи.", "Кара бүлдүркөн конфиси менен Нью-Йорк.", "New York style with blueberry confit.") },
  { id: "croissant", cat: "desserts", price: 260, img: "/img/croissant.jpg",
    name: t("Круассан", "Круассан", "Croissant"),
    desc: t("Сливочное масло, 27 слоёв, печём каждое утро.", "Каймак май, 27 катмар, ар бир таңда бышырабыз.", "Butter, 27 layers, baked every morning.") },
  { id: "chococake", cat: "desserts", price: 380, img: "/img/choco-cake.jpg",
    name: t("Шоколадный торт", "Шоколад торт", "Chocolate cake"),
    desc: t("Тёмный шоколад 70% и солёная карамель.", "70% кара шоколад жана туздуу карамель.", "70% dark chocolate and salted caramel.") },
  { id: "pannacotta", cat: "desserts", price: 290, img: "/img/pannacotta.jpg",
    name: t("Панна-котта", "Панна-котта", "Panna cotta"),
    desc: t("Ванильная, с клубникой и базиликом.", "Ванилдүү, кулпунай жана райкан менен.", "Vanilla, with strawberry and basil.") },
  { id: "cookies", cat: "desserts", price: 150, img: "/img/cookies.jpg",
    name: t("Печенье", "Печенье", "Cookie"),
    desc: t("Овсяное с тёмным шоколадом и морской солью.", "Кара шоколад жана деңиз тузу менен сулу печеньеси.", "Oat with dark chocolate and sea salt.") },
  // breakfast
  { id: "syrniki", cat: "breakfast", price: 390, img: "/img/pancakes.jpg", popular: true,
    name: t("Сырники", "Сырники", "Syrniki"),
    desc: t("Фермерский творог, сметана и ягодный соус.", "Фермер сүзмөсү, каймак жана жемиш соусу.", "Farm cottage cheese, sour cream, berry sauce.") },
  { id: "eggtoast", cat: "breakfast", price: 420, img: "/img/egg-toast.jpg",
    name: t("Тост с авокадо", "Авокадо тосту", "Avocado toast"),
    desc: t("Закваска, авокадо, яйцо и микрозелень.", "Ачыткы нан, авокадо, жумуртка жана микрожашылча.", "Sourdough, avocado, egg and microgreens.") },
  { id: "brunch", cat: "breakfast", price: 590, img: "/img/brunch.jpg",
    name: t("Бранч-сет", "Бранч-сет", "Brunch set"),
    desc: t("Вафли, ягоды, йогурт и яйца пашот. На двоих.", "Вафли, жемиштер, йогурт жана пашот жумуртка. Экөөгө.", "Waffles, berries, yogurt and poached eggs. For two."),
    tag: t("На двоих", "Экөөгө", "For two") },
];

export const fmt = (n: number, lang: Lang) =>
  `${n.toLocaleString("ru-RU")} ${lang === "en" ? "som" : "сом"}`;
