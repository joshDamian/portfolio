import { Link } from "react-router-dom";
import projects from "../../data/visibleProjects";
import { v2Routes } from "../config";
import Reveal from "../components/Reveal";
import ProjectCard, { ArrowR } from "../components/ProjectCard";
import HeroPins from "../components/HeroPins";
import usePageMetadata from "../hooks/usePageMetadata";
import { FEATURED_PROJECT_IDS, FEATURED_PRODUCT, HOME_METRICS } from "../data/portfolio";
import { projectTypeLabel } from "../data/workTypes";
import { EXPERIENCE } from "../data/experience";

const featured = FEATURED_PROJECT_IDS
  .map((id) => projects.find((project) => project.id === id || project.name.toLowerCase().replaceAll(" ", "-") === id))
  .filter(Boolean);
const clientWork = featured.filter((project) => projectTypeLabel(project) === "Client work");
const independentAndProducts = featured.filter((project) => projectTypeLabel(project) !== "Client work");

export default function Home() {
  usePageMetadata({ title: "Joshua Avoaja — Product Engineer", description: "Product engineer and technical founder. I work across product discovery, engineering and delivery.", path: "/" });
  return (
    <>
      <section className="home-editorial wrap">
        <div className="home-editorial__copy">
          <span className="eyebrow">Product engineer · Technical founder</span>
          <h1 className="display home-editorial__title">
            I build products<br />from the first question<br /><em>to the finished thing.</em>
          </h1>
          <p className="lead home-editorial__lead">
            I work across product discovery, engineering and delivery — turning complex ideas
            and business needs into useful software.
          </p>
          <div className="hero__actions">
            <Link className="btn btn--accent" to={v2Routes.projects}>Explore selected work <ArrowR /></Link>
            <Link className="btn" to={v2Routes.about}>A little about me</Link>
          </div>
        </div>
        <HeroPins />
      </section>

      {HOME_METRICS.length > 0 && (
        <Reveal className="wrap home-proof" aria-label="Selected outcomes">
          <div className="home-proof__grid">
            {HOME_METRICS.map((metric) => (
              <article className="home-proof__item" key={metric.id || `${metric.value}-${metric.label}`}>
                <strong>{metric.value}</strong>
                <div>
                  <span>{metric.label}</span>
                  <small>{metric.context}</small>
                  {metric.href && <a href={metric.href} target="_blank" rel="noreferrer">Evidence ↗</a>}
                </div>
              </article>
            ))}
          </div>
          <p className="home-proof__note">Selected outcomes across different roles and engagements.</p>
        </Reveal>
      )}

      <Reveal className="section wrap home-work">
        <div className="section-head">
          <div><span className="eyebrow">A considered selection</span><h2 className="h2">Selected work</h2></div>
          <Link className="navlink" to={v2Routes.projects}>All projects <ArrowR /></Link>
        </div>

        {clientWork.length > 0 && (
          <section className="home-work__group">
            <div className="home-work__grouphead">
              <h3>Client work at Blocverse</h3>
              <span className="eyebrow">Consulting agency · 2021–2025</span>
            </div>
            <div className="home-work__client-grid">
              {clientWork.map((project) => <ProjectCard key={project.name} project={project} />)}
            </div>
          </section>
        )}

        <article className="home-work__feature">
          <a className="home-work__feature-media" href={FEATURED_PRODUCT.href} target="_blank" rel="noopener noreferrer" aria-label="Visit Azza">
            <img src={FEATURED_PRODUCT.image} alt={FEATURED_PRODUCT.imageAlt} loading="lazy" decoding="async" />
          </a>
          <div className="home-work__feature-copy">
            <span className="eyebrow">{FEATURED_PRODUCT.context}</span>
            <h3>{FEATURED_PRODUCT.name}</h3>
            <p>{FEATURED_PRODUCT.description}</p>
            <small className="home-work__feature-evidence">{FEATURED_PRODUCT.evidence}</small>
            <a className="navlink" href={FEATURED_PRODUCT.href} target="_blank" rel="noopener noreferrer">Visit Azza <ArrowR /></a>
          </div>
        </article>

        {independentAndProducts.map((project) => (
          <article className="home-work__feature" key={project.name}>
            <Link className="home-work__feature-media" to={project.id ? v2Routes.caseStudy(project.id) : v2Routes.projects} aria-label={`Read about ${project.name}`}>
              <img src={project.image} alt="" loading="lazy" decoding="async" />
            </Link>
            <div className="home-work__feature-copy">
              <span className="eyebrow">{projectTypeLabel(project)}{project.name === "Azza" ? " / UseAzza" : ""}</span>
              <h3>{project.name}</h3>
              <p>{project.description}</p>
              <Link className="navlink" to={project.id ? v2Routes.caseStudy(project.id) : v2Routes.projects}>Explore the project <ArrowR /></Link>
            </div>
          </article>
        ))}
      </Reveal>

      <Reveal className="section wrap home-experience">
        <div className="section-head"><h2 className="h2">Experience</h2><Link className="navlink" to={v2Routes.about}>More about me <ArrowR /></Link></div>
        <div className="home-experience__list">
          {EXPERIENCE.filter((item) => ["UseAzza", "Blocverse"].includes(item.company)).map((item) => (
            <article className="home-experience__item" key={item.company}>
              <div><h3>{item.company}</h3><span className="eyebrow">{item.role}</span></div>
              <p>{item.intro?.before}{item.intro?.link?.label}{item.intro?.after}</p>
              <time>{item.period}</time>
            </article>
          ))}
        </div>
      </Reveal>

      <Reveal className="section wrap home-contact">
        <span className="eyebrow">Have something in mind?</span>
        <div><h2 className="h2">Let's make something useful.</h2><Link className="btn btn--accent" to={v2Routes.contact}>Get in touch <ArrowR /></Link></div>
      </Reveal>
    </>
  );
}
