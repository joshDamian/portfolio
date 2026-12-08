import { Link } from "react-router-dom";
import { MY_EMAIL } from "../../constants/strings";
import { v2Routes } from "../config";
import { HOME_LEDGER, impactOf } from "../data/impact";
import { CATALOG, FEATURED } from "../data/work";
import { ROLES, RECOGNITION } from "../data/career";
import Ledger from "../components/Ledger";
import Reveal from "../components/Reveal";
import HeroPins from "../components/HeroPins";
import WorkRow from "../components/WorkRow";
import { ArrowR } from "../components/ProjectCard";
import usePageMetadata from "../hooks/usePageMetadata";

export default function Home() {
  usePageMetadata({ path: "/" });

  return (
    <>
      <section className="hero2 wrap" aria-labelledby="hero-title">
        <div className="hero2__main">
          <p className="hero2__who">
            Joshua Avoaja, product engineer. Co-founder and CTO at{" "}
            <a href="https://www.useazza.com" target="_blank" rel="noopener noreferrer">
              UseAzza
              <span className="visually-hidden"> (opens in a new tab)</span>
            </a>
            .
          </p>
          {/* The space after <br /> keeps the text alternative from running
              the two lines together. */}
          <h1 className="display hero2__title" id="hero-title">
            I build software
            <br /> people use.
          </h1>

          <Ledger ids={HOME_LEDGER} label="Selected outcomes" />

          <div className="hero2__actions">
            <Link className="btn btn--accent" to={v2Routes.projects}>
              See the work <ArrowR />
            </Link>
            <a className="textlink" href={`mailto:${MY_EMAIL}`}>
              Email me
            </a>
          </div>
        </div>
        <HeroPins />
      </section>

      <Reveal className="section wrap" aria-labelledby="work-title">
        <div className="section-head">
          <h2 className="h2" id="work-title">
            Selected work
          </h2>
          <Link className="textlink" to={v2Routes.projects}>
            All {CATALOG.length} projects
          </Link>
        </div>
        <ol className="workrows">
          {FEATURED.map((item) => (
            <li key={item.slug}>
              <WorkRow item={item} />
            </li>
          ))}
        </ol>
      </Reveal>

      <Reveal className="section wrap home-split" aria-label="Experience and recognition">
        <div>
          <div className="section-head">
            <h2 className="h2">Experience</h2>
            <Link className="textlink" to={v2Routes.about}>
              Full career
            </Link>
          </div>
          <ol className="xp2">
            {ROLES.map((role) => (
              <li className="xp2__item" key={role.org}>
                <p className="xp2__when">{role.period}</p>
                <h3 className="xp2__role">
                  {role.role}, {role.org}
                </h3>
                <p className="xp2__summary">{role.summary}</p>
                <ul className="xp2__figures">
                  {impactOf(role.impact).map((figure) => (
                    <li key={figure.value}>
                      <strong>{figure.value}</strong> {figure.short}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </div>

        <div>
          <h2 className="h2">Recognition</h2>
          <ul className="awards">
            {RECOGNITION.map((award) => (
              <li className="awards__item" key={award.event}>
                <span className="awards__year">{award.year}</span>
                <span className="awards__main">
                  <strong>{award.result}</strong>, {award.event}
                  <span className="awards__project">
                    {award.project}
                    {award.note ? `. ${award.note}` : ""}
                  </span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>

      <section className="section wrap">
        <div className="closer">
          <h2 className="h2 closer__title">Have something worth building?</h2>
          <p className="closer__text">
            I take products from a rough idea to something people use. Tell me what you are working on.
          </p>
          <div className="closer__actions">
            <a className="btn" href={`mailto:${MY_EMAIL}?subject=Hello`}>
              Email me
            </a>
            <Link className="textlink" to={v2Routes.contact}>
              Use the contact form
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
