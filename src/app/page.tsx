import Header from "@/components/Header";
import { About, Hero, Marquee } from "@/components/Intro";
import { CartDrawer, MenuSection, Popular } from "@/components/Shop";
import { Contacts, Footer, Gallery, Reviews } from "@/components/Closing";
import Transitions, { ScrollProgress } from "@/components/Transitions";

export default function Page() {
  return (
    <>
      <Transitions />
      <ScrollProgress />
      <Header />
      <main id="main">
        <Hero />
        <Marquee />
        <About />
        <MenuSection />
        <Popular />
        <Gallery />
        <Reviews />
        <Contacts />
      </main>
      <Footer />
      <CartDrawer />
    </>
  );
}
