import { Link } from "react-router-dom";
import { MY_EMAIL } from "../../constants/strings";
import { v2Routes } from "../config";
import { HOME_LEDGER, impactOf } from "../data/impact";
import { CATALOG, FEATURED } from "../data/work";
import { ROLES } from "../data/career";
import { EXPERIMENTS } from "../data/experiments";
import HeroPins from "../components/HeroPins";
import StatementCard from "../components/StatementCard";
import { NotebookRow } from "../components/Notebook";
import { ArrowR } from "../components/ProjectCard";
import usePageMetadata from "../hooks/usePageMetadata";

/* Paper and ink alternate, so the dark surface keeps its weight. */
const TONES = ["ink", "paper", "paper", "ink"];

export default function Home() {
  usePageMetadata({ path: "/" });
  const figures = impactOf(HOME_LEDGER);

  return (
    <>
      <section className="hero3 wrap" aria-labelledby="hero-title">
        <div className="hero3__main">
          <p className="hero3__who">
            Joshua Avoaja. Product engineer, co-founder and CTO of{" "}
            <a href="https://www.useazza.com" target="_blank" rel="noopener noreferrer">
              UseAzza
              <span className="visually-hidden"> (opens in a new tab)</span>
            </a>
            .
          </p>
          {/* The space after <br /> keeps the text alternative from running
              the two lines together. */}
          <h1 className="hero3__title" id="hero-title">
            I build software
            <br /> people use.
          </h1>
          <dl className="hero3__figs" aria-label="Selected outcomes">
            {figures.map((figure) => (
              <div key={figure.value + figure.short}>
                <dt className="hero3__fig">{figure.value}</dt>
                <dd>{figure.label}</dd>
              </div>
            ))}
          </dl>
          <div className="hero3__actions">
            <Link className="btn btn--ink" to={v2Routes.projects}>
              See the work <ArrowR />
            </Link>
            <a className="textlink textlink--strong" href={`mailto:${MY_EMAIL}`}>
              Email me
            </a>
          </div>
        </div>
        <HeroPins />
      </section>

      <section className="section wrap" aria-labelledby="work-title">
        <div className="section-head">
          <h2 className="bold-title" id="work-title">
            Selected work
          </h2>
          <Link className="textlink textlink--strong" to={v2Routes.projects}>
            All {CATALOG.length} projects
          </Link>
        </div>
        <div className="scards">
          {FEATURED.map((item, index) => (
            <StatementCard key={item.slug} item={item} tone={TONES[index % TONES.length]} />
          ))}
        </div>
      </section>

      <section className="section wrap" aria-labelledby="journal-title">
        <div className="section-head">
          <h2 className="bold-title" id="journal-title">
            From the experiments journal
          </h2>
          <Link className="textlink textlink--strong" to={v2Routes.experiments}>
            All experiments
          </Link>
        </div>
        <div className="nbrows">
          {EXPERIMENTS.slice(0, 4).map((entry) => (
            <NotebookRow key={entry.id} entry={entry} />
          ))}
        </div>
      </section>

      <section className="section wrap" aria-labelledby="xp-title">
        <div className="section-head">
          <h2 className="bold-title" id="xp-title">
            Experience
          </h2>
          <Link className="textlink textlink--strong" to={v2Routes.about}>
            Full career
          </Link>
        </div>
        <ol className="xp3">
          {ROLES.map((role) => (
            <li className="xp3__item" key={role.org}>
              <div>
                <p className="xp3__when">{role.period}</p>
                <h3 className="xp3__role">
                  {role.role}, {role.org}
                </h3>
                <p className="xp3__summary">{role.summary}</p>
              </div>
              <ul className="xp3__figs">
                {impactOf(role.impact).map((figure) => (
                  <li key={figure.value}>
                    <span className="xp3__fig">{figure.value}</span>
                    <span>{figure.short}</span>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </section>

      <section className="section wrap">
        <div className="closer closer--ink">
          <h2 className="closer__title">Have something worth building?</h2>
          <p className="closer__text">
            I take products from a rough idea to something people use. Tell me what you are working on.
          </p>
          <div className="closer__actions">
            <a className="btn btn--sky" href={`mailto:${MY_EMAIL}?subject=Hello`}>
              Email me
            </a>
            <Link className="textlink textlink--on-ink" to={v2Routes.contact}>
              Use the contact form
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
