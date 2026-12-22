import { Footer } from "./components/Footer";
import { MotionConfig } from "framer-motion";
import { BackToTop } from "./components/BackToTop";
import { useReveal } from "./lib/useReveal";
import { Header } from "./components/Header";
import { About } from "./sections/About";
import { CaseStudies } from "./sections/CaseStudies";
import { Contact } from "./sections/Contact";
import { Education } from "./sections/Education";
import { Experience } from "./sections/Experience";
import { Hero } from "./sections/Hero";
import { Projects } from "./sections/Projects";
import { Skills } from "./sections/Skills";

export function App() {
  useReveal();
  return (
    <MotionConfig reducedMotion="user">
      <a
        href="#main"
        className="fixed top-2 left-2 z-50 -translate-y-20 rounded-md bg-accent px-4 py-2 text-on-accent focus:translate-y-0"
      >
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <About />
        <Projects />
        <Experience />
        <CaseStudies />
        <Skills />
        <Education />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </MotionConfig>
  );
}
