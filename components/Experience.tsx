import { experience } from "@/data/portfolio";
import Reveal from "./Reveal";
export default function Experience() {
  return (
    <section id="experience" className="wrap block-section split">
      <h2>
        Experience<span>.</span>
      </h2>
      <div>
        {experience.map((job) => (
          <Reveal className="entry" key={job.org}>
            <small>{job.dateLabel}</small>
            <h3>{job.org}</h3>
            <strong>{job.role}</strong>
            {job.bullets.map((b) => (
              <p key={b}>{b}</p>
            ))}
          </Reveal>
        ))}
      </div>
    </section>
  );
}
