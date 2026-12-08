import { Link } from "react-router-dom";
import { asset } from "../lib/format";
import { cardSize } from "../data/imageSizes";
import { impactOf, kindLabel } from "../data/impact";
import { typeLabel } from "../data/work";
import Picture from "./Picture";

export const ArrowNE = () => (
  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
    <path d="M3 9L9 3M9 3H4.5M9 3v4.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const ArrowR = () => (
  <svg width="13" height="13" viewBox="0 0 12 12" fill="none" aria-hidden="true">
    <path d="M2 6h8M6.5 2.5L10 6l-3.5 3.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/* One card shape for every project: what kind of work, the title, the outcome
   (a figure when there is one), the role and the year. */
export default function ProjectCard({ project }) {
  const src = asset(project.image);
  const [width, height] = cardSize(src);
  const internal = Boolean(project.id);
  const figure = impactOf(project.impact)[0];
  const outcome = project.outcome || project.summary;

  const title = internal ? (
    <Link className="card__link" to={`/projects/${project.id}`}>
      {project.title}
    </Link>
  ) : project.url ? (
    <a className="card__link" href={project.url} target="_blank" rel="noopener noreferrer">
      {project.title}
      <span className="visually-hidden"> (opens in a new tab)</span>
    </a>
  ) : (
    project.title
  );

  return (
    <article className={`card${internal || project.url ? "" : " card--static"}`}>
      <div className="card__media">
        <Picture src={src} alt="" width={width} height={height} loading="lazy" decoding="async" />
      </div>
      <div className="card__body">
        <p className="card__type">
          {typeLabel(project.type)}
          {project.client ? `, ${project.client}` : ""}
        </p>
        <h2 className="card__title">{title}</h2>
        {figure ? (
          <p className="card__figure">
            <span className="card__fig">{figure.value}</span> {figure.short}
            <span className="card__kind2">{kindLabel(figure.kind)}</span>
          </p>
        ) : null}
        <p className="card__desc">{outcome}</p>
        <p className="card__foot">
          <span>{project.role}</span>
          <span className="card__year">{project.year}</span>
        </p>
      </div>
    </article>
  );
}
