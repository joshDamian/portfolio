import { Link } from "react-router-dom";
import projects from "../../data/visibleProjects";
import { v2Routes } from "../config";
import Reveal from "../components/Reveal";
import ProjectCard, { ArrowR } from "../components/ProjectCard";
import HeroPins from "../components/HeroPins";

export default function Home() {
  const recent = projects.slice(0, 3);

  return (
    <>
      <section className="hero wrap">
        <div className="hero__text">
          <span className="eyebrow">Product engineer</span>
          <h1 className="display">
            Hi, I&apos;m Josh.
            <br /> I turn complicated ideas into software people{" "}
            <span className="hero__em">
              use
              <svg className="hero__scribble" viewBox="0 0 200 18" preserveAspectRatio="none" aria-hidden="true" focusable="false">
                <path d="M3 12 C 40 4, 80 4, 118 9 S 176 15, 197 6" />
              </svg>
            </span>
            .
          </h1>
          <p className="lead" style={{ marginTop: "var(--s5)" }}>
            I work across product discovery, technical design and software
            delivery — getting close to the problem, shaping the right thing
            to build, then seeing it through. These days, I&apos;m building
            Azza, a WhatsApp-first stablecoin payments product.
          </p>
          <div className="hero__actions">
            <Link className="btn btn--accent" to={v2Routes.projects}>
              View projects <ArrowR />
            </Link>
            <Link className="btn" to={v2Routes.about}>
              More about me
            </Link>
          </div>
          <p className="hero__now">
            <span className="hero__pulse" aria-hidden="true" />
            Co-Founder &amp; CTO at UseAzza
          </p>
        </div>
        <HeroPins />
      </section>

      <Reveal className="section wrap">
        <div className="section-head">
          <h2 className="h2">Recent work</h2>
          <Link className="navlink" to={v2Routes.projects}>
            All projects →
          </Link>
        </div>
        <div className="cards" style={{ marginTop: "var(--s5)" }}>
          {recent.map((project) => (
            <ProjectCard key={project.name} project={project} />
          ))}
        </div>
      </Reveal>
    </>
  );
}
