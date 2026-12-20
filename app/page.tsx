import AuroraBackground from "@/components/AuroraBackground";
import Nebula from "@/components/Nebula";
import SectionMotion from "@/components/SectionMotion";
import Satellite from "@/components/Satellite";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Education from "@/components/Education";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <SectionMotion />
      <Satellite />
      <main>
        <div className="chapter">
          <div className="hero-chapter">
            <AuroraBackground />
            <Hero />
          </div>
        </div>
        <div className="chapter">
          <div className="world" data-sky="azure">
            <Nebula scene="azure" />
            <About />
          </div>
        </div>
        <div className="chapter">
          <div className="world" data-sky="midnight">
            <Nebula scene="midnight" />
            <Experience />
          </div>
        </div>
        <div className="chapter">
          <div className="world" data-sky="nebula">
            <Nebula scene="nebula" />
            <Projects />
          </div>
        </div>
        <div className="chapter">
          <div className="world" data-sky="jade">
            <Nebula scene="jade" />
            <Skills />
          </div>
        </div>
        <div className="chapter">
          <div className="world" data-sky="iris">
            <Nebula scene="iris" />
            <Education />
          </div>
        </div>
      </main>
      <div className="chapter">
        <div className="world" data-sky="twilight">
          <Nebula scene="twilight" />
          <Footer />
        </div>
      </div>
    </>
  );
}
