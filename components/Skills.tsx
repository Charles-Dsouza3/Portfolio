import { skills } from "@/data/portfolio";
import Reveal from "./Reveal";
export default function Skills() {
  return (
    <section id="skills" className="wrap block-section split">
      <h2>
        Toolkit<span>.</span>
      </h2>
      <Reveal>
        {skills.map((group) => (
          <div className="skill" key={group.category}>
            <strong>{group.category}</strong>
            <div className="tags">
              {group.items.map((item) => (
                <span key={item.name}>{item.name}</span>
              ))}
            </div>
          </div>
        ))}
      </Reveal>
    </section>
  );
}
