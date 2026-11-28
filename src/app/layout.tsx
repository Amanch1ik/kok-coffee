import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import { I18nProvider } from "@/lib/i18n";
import { CartProvider } from "@/lib/cart";
import { site } from "@/lib/site";
import "./globals.css";

const display = Cormorant_Garamond({
  variable: "--font-display",
  subsets: ["latin", "cyrillic", "cyrillic-ext"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

const body = Manrope({
  variable: "--font-body",
  subsets: ["latin", "cyrillic", "cyrillic-ext"],
  display: "swap",
});

const description =
  "KÖK COFFEE — specialty-кофейня в Бишкеке. Кофе свежей обжарки, авторские напитки, домашняя выпечка и завтраки. Меню с ценами, корзина и контакты.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "KÖK COFFEE — specialty-кофейня в Бишкеке", template: "%s · KÖK COFFEE" },
  description,
  keywords: ["кофейня Бишкек", "specialty coffee Bishkek", "кофе Бишкек", "KÖK COFFEE", "завтраки Бишкек", "десерты"],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "ru_RU",
    alternateLocale: ["ky_KG", "en_US"],
    title: "KÖK COFFEE — Ваш момент спокойствия. В каждой чашке",
    description,
    siteName: "KÖK COFFEE",
    images: [{ url: "/img/hero-cappuccino.jpg", width: 1400, height: 2100, alt: "Капучино в KÖK COFFEE" }],
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#0B1733",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "CafeOrCoffeeShop",
  name: site.name,
  url: site.url,
  image: `${site.url}/img/hero-cappuccino.jpg`,
  telephone: site.phone,
  servesCuisine: ["Coffee", "Desserts", "Breakfast"],
  priceRange: "$$",
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.en,
    addressLocality: "Bishkek",
    addressCountry: "KG",
  },
  geo: { "@type": "GeoCoordinates", latitude: site.map.lat, longitude: site.map.lng },
  openingHoursSpecification: [
    { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "08:00", closes: "22:00" },
    { "@type": "OpeningHoursSpecification", dayOfWeek: ["Saturday", "Sunday"], opens: "09:00", closes: "23:00" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru" className={`${display.variable} ${body.variable} antialiased`}>
      <body className="grain min-h-screen overflow-x-clip">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <I18nProvider>
          <CartProvider>{children}</CartProvider>
        </I18nProvider>
      </body>
    </html>
  );
}
