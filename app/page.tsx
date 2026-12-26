import { Dock } from "@/components/layout/Dock";
import { Footer } from "@/components/layout/Footer";
import { Notch } from "@/components/layout/Notch";
import { About } from "@/components/sections/About";
import { Awards } from "@/components/sections/Awards";
import { CTA } from "@/components/sections/CTA";
import { GitHubActivity } from "@/components/sections/GitHubActivity";
import { Hero } from "@/components/sections/Hero";
import { Portfolio } from "@/components/sections/Portfolio";
import { Process } from "@/components/sections/Process";
import { Services } from "@/components/sections/Services";
import { Testimonials } from "@/components/sections/Testimonials";

export default function Home() {
  return (
    <>
      <Notch />
      <main>
        <Hero />
        <Portfolio />
        <GitHubActivity />
        <About />
        <Services />
        <Process />
        <Testimonials />
        <Awards />
        <CTA />
      </main>
      <Footer />
      <Dock />
    </>
  );
}
