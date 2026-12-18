import { profile } from "@/data/portfolio";
export default function About() {
  return (
    <section id="about" className="wrap block-section split">
      <h2>
        About me<span>.</span>
      </h2>
      <div>
        <p className="bio">{profile.summary}</p>
      </div>
    </section>
  );
}
