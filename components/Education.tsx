import { education, community } from "@/data/portfolio";
export default function Education() {
  return (
    <section id="education" className="wrap block-section split">
      <h2>
        <span className="motion-word">Education &amp;</span>
        <br />
        <span className="motion-word">community<span>.</span></span>
      </h2>
      <div>
        <div className="entry">
          <small>{education.dateLabel}</small>
          <h3>{education.school}</h3>
          <p>{education.degree}</p>
          <strong>
            {education.cgpa} {education.cgpaScale}
          </strong>
        </div>
        <div className="entry">
          <small>{community.dateLabel}</small>
          <h3>{community.org}</h3>
          <p>{community.description}</p>
        </div>
      </div>
    </section>
  );
}
