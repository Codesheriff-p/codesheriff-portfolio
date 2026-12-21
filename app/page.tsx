import { ScrollProgress } from "@/components/layout/ScrollProgress";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { Marquee } from "@/components/sections/Marquee";
import { Bio } from "@/components/sections/Bio";
import { Portfolio } from "@/components/sections/Portfolio";
import { Stats } from "@/components/sections/Stats";
import { Services } from "@/components/sections/Services";
import { Process } from "@/components/sections/Process";
import { Experience } from "@/components/sections/Experience";
import { Stacks } from "@/components/sections/Stacks";
import { Testimonials } from "@/components/sections/Testimonials";
import { Clients } from "@/components/sections/Clients";
import { Awards } from "@/components/sections/Awards";
import { CTA } from "@/components/sections/CTA";

export default function Home() {
  return (
    <main>
      <ScrollProgress />
      <Header />
      <Hero />
      <Marquee />
      <Bio />
      <Portfolio />
      <Stats />
      <Services />
      <Process />
      <Experience />
      <Stacks />
      <Testimonials />
      <Clients />
      <Awards />
      <CTA />
      <Footer />
    </main>
  );
}
