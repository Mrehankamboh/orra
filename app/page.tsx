import { About } from "@/components/about/About";
import { Contact } from "@/components/contact/Contact";
import { Faq } from "@/components/faq/Faq";
import { Footer } from "@/components/footer/Footer";
import { Hero } from "@/components/hero/Hero";
import { MotionRoot } from "@/components/motion/MotionRoot";
import { Nav } from "@/components/nav/Nav";
import { Services } from "@/components/services/Services";
import { SelectedWork } from "@/components/work/SelectedWork";

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#content">
        Skip to content
      </a>
      <MotionRoot />
      <Nav />
      <main id="content">
        <Hero />
        <About />
        <Services />
        <SelectedWork />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
