import { Link } from "react-router-dom";
import { asset } from "../lib/format";
import { cardSize } from "../data/imageSizes";
import { impactOf, kindLabel } from "../data/impact";
import Picture from "./Picture";

/* A selected-work row: the picture, then what it is, what changed and Josh's
   role. Used on the home page, where each item needs room for its outcome. */
export default function WorkRow({ item }) {
  const src = asset(item.image);
  const [width, height] = cardSize(src);
  const figures = impactOf(item.impact).slice(0, 3);
  const kinds = [...new Set(figures.map((figure) => kindLabel(figure.kind)))];
  const internal = Boolean(item.id);

  return (
    <article className="workrow">
      <div className="workrow__media">
        <Picture src={src} alt="" width={width} height={height} loading="lazy" decoding="async" />
      </div>
      <div className="workrow__body">
        <p className="workrow__context">
          {item.context || "Project"}
          {item.client ? `, for ${item.client}` : ""}
        </p>
        <h3 className="workrow__title">
          {internal ? (
            <Link className="workrow__link" to={`/projects/${item.id}`}>
              {item.title}
            </Link>
          ) : (
            <a className="workrow__link" href={item.url} target="_blank" rel="noopener noreferrer">
              {item.title}
              <span className="visually-hidden"> (opens in a new tab)</span>
            </a>
          )}
        </h3>
        {figures.length > 0 ? (
          <>
          <p className="workrow__kind">{kinds.join(" and ")}</p>
          <ul className="workrow__figures">
            {figures.map((figure) => (
              <li key={figure.value}>
                <span className="workrow__fig">{figure.value}</span> {figure.short}
              </li>
            ))}
          </ul>
          </>
        ) : (
          item.outcome && <p className="workrow__outcome">{item.outcome}</p>
        )}
        <p className="workrow__role">{item.role}</p>
        <span className="workrow__cta" aria-hidden="true">
          {internal ? "Read the case study" : "Visit the site"}
        </span>
      </div>
    </article>
  );
}
