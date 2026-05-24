import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Marquee } from "@/components/Marquee";
import { Manifesto } from "@/components/Manifesto";
import { Services } from "@/components/Services";
import { Projects } from "@/components/Projects";
import { Stats } from "@/components/Stats";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { Grain } from "@/components/Grain";
import { ScrollProgress } from "@/components/ScrollProgress";

export default function HomePage() {
  return (
    <>
      <Grain />
      <ScrollProgress />
      <Header />
      <main>
        <Hero />
        <Marquee />
        <Manifesto />
        <Services />
        <Projects />
        <Stats />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
