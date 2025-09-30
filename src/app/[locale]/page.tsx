import About from "@/components/about";
import Contact from "@/components/contact";
import BestSellers from "./_components/BestSellers";
import Hero from "./_components/Hero";
import { Languages } from "@/components/constants/enums";
import { headers } from "next/headers";
import { Locale } from "@/i18n.config";
import getTrans from "@/lib/translation";

export default async function Home() {
  return (
    <main>
      <Hero />
      <BestSellers />
      <About />
      <Contact />
    </main>
  );
}
