import { profile } from "@/data/portfolio";
export default function Footer() {
  return (
    <footer className="wrap block-section" id="contact">
      <h2>
        <span className="motion-word">Let’s</span>{" "}
        <span className="motion-word">talk<span>.</span></span>
      </h2>
      <a className="email" href={"mailto:" + profile.email}>
        {profile.email} ↗
      </a>
      <div className="actions">
        <a href={"tel:" + profile.phoneHref}>{profile.phone}</a>
        <a href={profile.linkedin}>LinkedIn ↗</a>
        <a href={profile.github}>GitHub ↗</a>
        <a href={profile.resumeHref}>Resume ↗</a>
      </div>
      <div className="baseline">
        <span>
          © {new Date().getFullYear()} {profile.name}
        </span>
        <a href="#top">Back to top ↑</a>
      </div>
    </footer>
  );
}
