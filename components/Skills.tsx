import { skills } from "@/data/portfolio";
export default function Skills() {
  return (
    <section id="skills" className="wrap block-section split">
      <h2>
        Skills<span>.</span>
      </h2>
      <div>
        {skills.map((group) => (
          <div className="skill" key={group.category}>
            <strong>{group.category}</strong>
            <div className="tags">
              {group.items.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
