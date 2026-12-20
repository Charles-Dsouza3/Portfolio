import { profile } from "@/data/portfolio";
export default function About() {
  const [lead, ...body] = profile.summary.split(/(?<=\.) (?=I )/);
  return (
    <section id="about" className="wrap block-section split">
      <h2>
        <span className="motion-word">About</span>{" "}
        <span className="motion-word">me<span>.</span></span>
      </h2>
      <div className="bio-copy">
        <p className="bio">{lead}</p>
        {body.length > 0 && <p className="bio">{body.join(" ")}</p>}
      </div>
    </section>
  );
}
