import { experience } from "@/data/portfolio";

export default function Experience() {
  return (
    <section
      id="experience"
      className="wrap block-section split"
    >
      <h2>
        Experience<span>.</span>
      </h2>

      <div className="experience-timeline">
        {experience.map((job) => (
          <div className="entry" key={job.org}>
            <span className="entry-rail" aria-hidden="true" />
            <span
              className="entry-marker"
              aria-hidden="true"
            />

            <div className="entry-heading">
              <small>{job.dateLabel}</small>

              <h3>{job.org}</h3>

              <strong>{job.role}</strong>
            </div>

            <div className="entry-content">
              {job.bullets.map((bullet) => (
                <p key={bullet}>
                  {bullet}
                </p>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
