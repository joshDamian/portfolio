import { Link } from "react-router-dom";
import { asset } from "../lib/format";
import { cardSize } from "../data/imageSizes";
import { impactOf } from "../data/impact";
import { typeLabel } from "../data/work";
import Picture from "./Picture";

/* The statement card (locked 2026-12-08: round 1 C with A's bold figure,
   paper and ink mixed). The project's headline figure leads at display size,
   one sentence says what it means, the project sits underneath. A project
   with no figure leads with its outcome sentence instead. */
export default function StatementCard({ item, tone = "paper", headingLevel = 3 }) {
  const figure = impactOf(item.impact)[0];
  const src = asset(item.image);
  const [width, height] = cardSize(src);
  const internal = Boolean(item.id);
  const Heading = `h${headingLevel}`;
  const claim = figure ? item.claim || figure.label : item.outcome || item.summary;

  const name = internal ? (
    <Link className="scard__link" to={`/projects/${item.id}`}>
      {item.title}
    </Link>
  ) : item.url ? (
    <a className="scard__link" href={item.url} target="_blank" rel="noopener noreferrer">
      {item.title}
      <span className="visually-hidden"> (opens in a new tab)</span>
    </a>
  ) : (
    item.title
  );

  return (
    <article className={`scard scard--${tone}${figure ? "" : " scard--nofig"}${internal || item.url ? "" : " scard--static"}`}>
      {figure && <p className="scard__fig">{figure.value}</p>}
      <p className="scard__claim">{claim}</p>
      <footer className="scard__foot">
        <div>
          <Heading className="scard__name">{name}</Heading>
          <p className="scard__ctx">
            {typeLabel(item.type)}
            {item.client && item.client !== item.title ? `, for ${item.client}` : ""}
            {item.context === "Through Blocverse" ? ", through Blocverse" : ""}
          </p>
        </div>
        <div className="scard__thumb">
          <Picture src={src} sizes="160px" alt="" width={width} height={height} loading="lazy" decoding="async" />
        </div>
      </footer>
    </article>
  );
}
