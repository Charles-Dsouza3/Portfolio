import { profile } from "@/data/portfolio";
import SceneBackground from "./SceneBackground";
export default function Hero() {
  return (
    <section id="top" className="hero wrap">
      <SceneBackground />
      <div className="intro">
        <div className="label">
          <i /> Navi Mumbai, India
        </div>
        <h1 className="hero-name">
          <span className="hero-name-mask">
            <span className="hero-name-first">
              Charles
            </span>
          </span>

          <span className="hero-name-mask">
            <span className="hero-name-last">
              Dsouza<span className="hero-name-dot">.</span>
            </span>
          </span>
        </h1>
        <p>Applied AI &amp; Full-Stack Engineer</p>
        <div className="actions">
          <a className="pill primary" href="#projects">
            View projects <span>↓</span>
          </a>
          <a
            className="pill"
            href={profile.resumeHref}
            target="_blank"
            rel="noopener"
          >
            View resume <span>↗</span>
          </a>
        </div>
      </div>
      <div className="baseline">
        <a href="#about">↓ &nbsp; Scroll to explore</a>
        <div>
          <a href={profile.github}>GitHub ↗</a>
          <a href={profile.linkedin}>LinkedIn ↗</a>
        </div>
      </div>
    </section>
  );
}
