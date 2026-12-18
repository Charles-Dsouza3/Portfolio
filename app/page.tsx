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
        <div className="chapter"><About /></div>
        <div className="chapter"><Experience /></div>
        <div className="chapter"><Projects /></div>
        <div className="chapter"><Skills /></div>
        <div className="chapter"><Education /></div>
      </main>
      <div className="chapter"><Footer /></div>
    </>
  );
}
