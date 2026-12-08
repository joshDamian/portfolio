import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { MY_EMAIL } from "../../constants/strings";
import { copyToClipboard } from "../../utils/clipboard";
import { v2Routes } from "../config";
import { ROLES, EARLIER, RECOGNITION } from "../data/career";
import { impactOf } from "../data/impact";
import usePageMetadata from "../hooks/usePageMetadata";

export default function About() {
  usePageMetadata({
    title: "About",
    description:
      "How Joshua Avoaja works, and his career: co-founder and CTO at UseAzza, product engineer at Blocverse.",
    path: "/about",
  });
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return undefined;
    const timer = setTimeout(() => setCopied(false), 3000);
    return () => clearTimeout(timer);
  }, [copied]);

  return (
    <>
      <header className="section section--tight wrap">
        <h1 className="page-title2">About</h1>
      </header>

      <section className="wrap about-intro">
        <div className="prose">
          <p>
            I&rsquo;m a product engineer. I&rsquo;ve wanted to know how things work for as long as I can
            remember, and I like building tools that make everyday life a little easier. I design first: I
            work out how something should feel to use, then build it.
          </p>
          <p>
            Most of my work happens before the code: working out how the system fits together and what the
            person using it needs. With clients, that means turning a business goal into requirements and a
            technical design, then seeing it through to something people use.
          </p>
          <p>
            I&rsquo;m interested in systems, in software and outside it. Most things run on rules you can
            learn, and once you understand them you can change them. The lighter side of me is on the{" "}
            <Link to={v2Routes.pinboard}>pinboard</Link>.
          </p>
        </div>
      </section>

      <section className="section wrap" aria-labelledby="career-title">
        <h2 className="bold-title" id="career-title">
          Career
        </h2>
        <ol className="career">
          {ROLES.map((role) => (
            <li className="career__item" key={role.org}>
              <p className="career__when">{role.period}</p>
              <div className="career__body">
                <h3 className="career__role">
                  {role.role},{" "}
                  <a href={role.href} target="_blank" rel="noopener noreferrer">
                    {role.org}
                    <span className="visually-hidden"> (opens in a new tab)</span>
                  </a>
                </h3>
                <p className="career__summary">{role.summary}</p>
                {impactOf(role.impact).map((figure) => (
                  <p className="career__impact" key={figure.value}>
                    <strong>{figure.value}</strong> {figure.label}
                  </p>
                ))}
                <ul className="career__points">
                  {role.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
          {EARLIER.map((item) => (
            <li className="career__item career__item--small" key={item.org}>
              <p className="career__when">{item.period}</p>
              <div className="career__body">
                <h3 className="career__role">
                  {item.role}, {item.org}
                </h3>
                <p className="career__summary">{item.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="section wrap" aria-labelledby="recognition-title">
        <div className="section-head">
          <h2 className="bold-title" id="recognition-title">
            Recognition
          </h2>
          <Link className="textlink textlink--strong" to={v2Routes.experiments}>
            The experiments journal
          </Link>
        </div>
        <ul className="awards awards--wide">
          {RECOGNITION.map((award) => (
            <li className="awards__item" key={award.event}>
              <span className="awards__year">{award.year}</span>
              <span className="awards__main">
                <strong>{award.result}</strong>, {award.event}
                <span className="awards__project">
                  <Link to={v2Routes.experiment(award.id || award.project.toLowerCase().replace(/\s+/g, "-"))}>{award.project}</Link>
                  {award.note ? `. ${award.note}` : ""}
                </span>
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section className="section wrap">
        <div className="closer closer--ink">
          <h2 className="h2 closer__title">Work with me</h2>
          <p className="closer__text closer__email">{MY_EMAIL}</p>
          <div className="closer__actions">
            <a className="btn btn--sky" href={`mailto:${MY_EMAIL}?subject=Hello`}>
              Email me
            </a>
            <button className="btn btn--on-ink" type="button" onClick={async () => setCopied(await copyToClipboard(MY_EMAIL))}>
              {copied ? "Copied" : "Copy address"}
            </button>
          </div>
          <p className="visually-hidden" role="status">
            {copied ? "Email address copied" : ""}
          </p>
        </div>
      </section>
    </>
  );
}
