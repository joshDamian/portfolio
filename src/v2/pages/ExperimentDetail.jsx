import { Link, useParams } from "react-router-dom";
import { v2Routes } from "../config";
import { EXPERIMENTS, experimentById } from "../data/experiments";
import { NotebookEntry } from "../components/Notebook";
import { Decisions } from "../components/Story";
import Picture from "../components/Picture";
import NotFound from "./NotFound";
import usePageMetadata from "../hooks/usePageMetadata";

const External = ({ href, children, className }) => (
  <a className={className} href={href} target="_blank" rel="noopener noreferrer">
    {children}
    <span className="visually-hidden"> (opens in a new tab)</span>
  </a>
);

export default function ExperimentDetail() {
  const { id } = useParams();
  const entry = experimentById(id);
  usePageMetadata({
    title: entry ? entry.title : "Experiment not found",
    description: entry ? `${entry.question} ${entry.summary}` : undefined,
    path: `/experiments/${id}`,
  });
  if (!entry) return <NotFound what="experiment" />;

  const story = entry.story || {};
  const at = EXPERIMENTS.indexOf(entry);
  const next = EXPERIMENTS[(at + 1) % EXPERIMENTS.length];

  return (
    <>
      <section className="wrap xhead">
        <p className="xhead__back">
          <Link className="navlink" to={v2Routes.experiments}>
            Back to the journal
          </Link>
        </p>
        <h1 className="page-title2">{entry.title}</h1>
        <p className="page-lead2">{entry.summary}</p>
        {entry.links && (
          <p className="xhead__links">
            {entry.links.map((link, index) => (
              <External key={link.href} href={link.href} className={index === 0 ? "btn btn--ink" : "textlink textlink--strong"}>
                {link.label}
              </External>
            ))}
          </p>
        )}
      </section>

      <section className="wrap">
        <NotebookEntry entry={entry} headingLevel={2} />
      </section>

      {(entry.images || (entry.image ? [{ src: entry.image, alt: entry.imageAlt || "" }] : [])).map((image) => (
        <section className="wrap section--tight" key={image.src}>
          <div className="case__cover case__cover--natural">
            <Picture src={image.src} sizes="(min-width: 1120px) 1040px, 100vw" alt={image.alt} decoding="async" />
          </div>
        </section>
      ))}

      {story.problem && (
        <section className="section wrap story2" aria-label="The problem">
          <div className="story2__part">
            <h2 className="story2__title">The problem</h2>
            <div className="story2__body">
              <p>{story.problem}</p>
            </div>
          </div>
        </section>
      )}

      {story.decisions && (
        <section className="section wrap" aria-labelledby="decisions-title">
          <h2 className="h2 sec-title" id="decisions-title">
            Decisions
          </h2>
          <Decisions items={story.decisions} />
        </section>
      )}

      {story.built && (
        <section className="section wrap story2" aria-label="What I built">
          <div className="story2__part">
            <h2 className="story2__title">What I built</h2>
            <div className="story2__body">
              <ul className="built">
                {story.built.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      )}

      <nav className="pager wrap" aria-label="More experiments">
        <Link to={v2Routes.experiments} aria-label="Back to the experiments journal">
          <span className="pager__dir" aria-hidden="true">
            Back
          </span>
          <span className="pager__name">The journal</span>
        </Link>
        <Link className="pager__next" to={v2Routes.experiment(next.id)} aria-label={`Next experiment: ${next.title}`}>
          <span className="pager__dir" aria-hidden="true">
            Next
          </span>
          <span className="pager__name">{next.title}</span>
        </Link>
      </nav>
    </>
  );
}
