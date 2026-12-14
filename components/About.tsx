import { profile } from "@/data/portfolio";
import Reveal from "./Reveal";
export default function About() {
  return (
    <section id="about" className="wrap block-section split">
      <h2>
        About me<span>.</span>
      </h2>
      <Reveal>
        <p className="bio">{profile.summary}</p>
      </Reveal>
    </section>
  );
}
