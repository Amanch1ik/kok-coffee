<div align="center">

# KÖK COFFEE

**Сайт specialty-кофейни в Бишкеке**

Премиальный минимализм: фирменный синий KÖK, тёплая «слоновая кость» и латунь.

![Next.js](https://img.shields.io/badge/Next.js-16-0b1733?logo=nextdotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-0b1733?logo=typescript&logoColor=white)
![Tailwind](https://img.shields.io/badge/Tailwind-v4-0b1733?logo=tailwindcss&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-14-0b1733?logo=framer&logoColor=white)

</div>

---

## Возможности

- **Меню с корзиной.** Категории, цены в сомах, заказ одним сообщением в WhatsApp.
- **Три языка.** Русский, кыргызский, английский.
- **Премиальный дизайн.** Анимации при прокрутке, бегущие ленты, параллакс в hero.
- **SEO.** Метаданные, OpenGraph, `sitemap`, `robots`, JSON-LD `CafeOrCoffeeShop`.
- **Доступность.** Навигация с клавиатуры, skip-link, контраст AA, учёт `prefers-reduced-motion`.

## Быстрый старт

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```

## Структура

| Путь | Что внутри |
|------|-----------|
| `src/lib/site.ts` | Контакты, адрес, часы работы, карта (данные демо, замените на свои) |
| `src/lib/menu.ts` | Позиции меню, категории, цены, фото, описания RU/KG/EN |
| `src/lib/i18n.tsx` | Словарь интерфейса RU/KG/EN |
| `src/lib/cart.tsx` | Корзина: хранится в localStorage, заказ уходит в WhatsApp |
| `src/components/` | `Header`, `Intro` (hero, ленты, о нас), `Shop` (меню, популярное, корзина), `Closing` (галерея, отзывы, контакты, футер) |
| `src/app/globals.css` | Дизайн-токены: цвета, шрифты, анимации |
| `public/img/` | Фотографии (Unsplash) |

## Дизайн-система

Подобрана скиллом [ui-ux-pro-max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill).

| Токен | Цвет | Роль |
|-------|------|------|
| `ink` | `#0b1733` | Фирменный синий: текст и тёмные секции |
| `cream` | `#faf8f3` | Фон, «слоновая кость» |
| `olive` | `#9a6a12` | Латунный акцент на светлом фоне |
| `gold` | `#d9b26a` | Золото на тёмном фоне |

Шрифты: **Cormorant Garamond** для заголовков, **Manrope** для текста. Оба поддерживают кириллицу.

## Перед публикацией

1. Замените `site.url` и контакты в `src/lib/site.ts`.
2. Проверьте сборку: `npm run build`.

---

<div align="center"><sub>Сделано с Claude Code · Vibe Coding</sub></div>
