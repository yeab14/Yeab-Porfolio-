import Reveal from "./components/helper/reveal";
import AboutSection from "./components/homepage/about";
import ContactSection from "./components/homepage/contact";
import Credentials from "./components/homepage/certification";
import Experience from "./components/homepage/experience";
import HeroSection from "./components/homepage/hero-section";
import Projects from "./components/homepage/projects";
import Skills from "./components/homepage/skills";
import Strengths from "./components/homepage/strengths";

export default function Home() {
  return (
    <>
      <HeroSection />
      <Reveal>
        <Strengths />
      </Reveal>
      <Reveal>
        <Experience />
      </Reveal>
      <Reveal>
        <Projects />
      </Reveal>
      <Reveal>
        <AboutSection />
      </Reveal>
      <Reveal>
        <Skills />
      </Reveal>
      <Reveal>
        <Credentials />
      </Reveal>
      <Reveal>
        <ContactSection />
      </Reveal>
    </>
  );
}
