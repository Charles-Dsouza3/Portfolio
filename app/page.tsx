import SectionMotion from "@/components/SectionMotion";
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
      <main>
        <div className="chapter"><Hero /></div>
        <div className="chapter">
          <div className="world dawn">
            <About />
          </div>
        </div>
        <div className="chapter">
          <div className="world rings">
            <Experience />
          </div>
        </div>
        <div className="chapter">
          <div className="world nebula">
            <Projects />
          </div>
        </div>
        <div className="chapter">
          <div className="world gravity">
            <Skills />
          </div>
        </div>
        <div className="chapter">
          <div className="world moons">
            <Education />
          </div>
        </div>
      </main>
      <div className="chapter">
        <div className="world eclipse">
          <Footer />
        </div>
      </div>
    </>
  );
}
