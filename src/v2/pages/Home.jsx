import { Link } from "react-router-dom";
import projects from "../../data/visibleProjects";
import { v2Routes } from "../config";
import Reveal from "../components/Reveal";
import ProjectCard, { ArrowR } from "../components/ProjectCard";
import { FEATURED_PROJECT_IDS, HOME_METRICS } from "../data/portfolio";

const featured = FEATURED_PROJECT_IDS.map((id) => projects.find((project) => project.id === id || project.name.toLowerCase().replaceAll(" ", "-") === id)).filter(Boolean);

export default function Home() {
  return (
    <>
      <section className="editorial-hero wrap">
        <div className="editorial-hero__topline">
          <span className="eyebrow">Independent product engineer · Lagos, Nigeria</span>
          <span className="editorial-hero__index">PERSONAL INDEX / 2026—</span>
        </div>
        <h1 className="editorial-hero__title">
          I like making<br />{" "}
          <em>useful things</em><span className="editorial-hero__period">.</span>
        </h1>
        <div className="editorial-hero__foot">
          <p className="editorial-hero__intro">
            I work where product thinking and engineering meet: getting close to a problem,
            figuring out what should exist, and building the thing end to end.
            Currently co-founder and CTO at <a href="https://www.useazza.com" target="_blank" rel="noreferrer">Azza ↗</a>,
            making stablecoin payments work over WhatsApp.
          </p>
          <div className="editorial-hero__aside">
            <span className="editorial-hero__rule" />
            <span className="editorial-hero__aside-label">A collection of work, notes<br />and things worth keeping.</span>
            <Link to={v2Routes.projects}>Explore the archive <ArrowR /></Link>
          </div>
        </div>
      </section>

      <Reveal className="section wrap editorial-proof" aria-label="Selected outcomes">
        <div className="editorial-proof__heading">
          <span className="eyebrow">A little proof</span>
          <p>Some of the outcomes behind the work.</p>
        </div>
        <div className="editorial-proof__grid">
          {HOME_METRICS.map((metric) => (
            <article className="editorial-proof__item" key={`${metric.value}-${metric.label}`}>
              <strong>{metric.value}</strong>
              <span className="editorial-proof__label">{metric.label}</span>
              <p>{metric.detail}</p>
              <small>{metric.context}</small>
              {metric.href ? <a href={metric.href} target="_blank" rel="noreferrer">Source: {metric.sourceLabel} ↗</a> : <small>Source: {metric.sourceLabel}</small>}
            </article>
          ))}
        </div>
      </Reveal>

      <Reveal className="section wrap editorial-featured">
        <div className="section-head">
          <div>
            <span className="eyebrow">A few things</span>
            <h2 className="h2">Work in the open</h2>
          </div>
          <Link className="navlink" to={v2Routes.projects}>The full archive →</Link>
        </div>
        <div className="editorial-featured__grid">
          {featured.map((project, index) => (
            <div className={index === 0 ? "editorial-featured__lead" : "editorial-featured__support"} key={project.name}>
              <ProjectCard project={project} />
            </div>
          ))}
        </div>
      </Reveal>

      <Reveal className="section wrap editorial-note">
        <span className="eyebrow">A little context</span>
        <div className="editorial-note__body">
          <h2 className="h2">From the first conversation to the thing people use.</h2>
          <div>
            <p>I’ve worked inside an agency, alongside clients, and as a founder building a product from the ground up. The common thread is taking an unclear problem and staying with it until there’s something real on the other side.</p>
            <Link className="navlink" to={v2Routes.about}>A bit more about how I work →</Link>
          </div>
        </div>
      </Reveal>

      <Reveal className="section wrap editorial-end">
        <span className="eyebrow">Elsewhere on this site</span>
        <div className="editorial-end__links">
          <Link to={v2Routes.pinboard}><span>01</span><strong>Pinboard</strong><small>Things I keep coming back to</small><ArrowR /></Link>
          <Link to={v2Routes.about}><span>02</span><strong>About</strong><small>The person behind the work</small><ArrowR /></Link>
          <Link to={v2Routes.contact}><span>03</span><strong>Contact</strong><small>Start a conversation</small><ArrowR /></Link>
        </div>
      </Reveal>
    </>
  );
}
