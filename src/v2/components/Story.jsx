import { impactOf, kindLabel } from "../data/impact";
import { postsOf } from "../data/posts";

/* Round 2 story components, locked with Josh on 2026-12-08:
   figure receipts and public receipts (2A + 2B), decision columns (3A),
   the layered architecture on ink, and the dated timeline. */

const External = ({ href, children }) => (
  <a href={href} target="_blank" rel="noopener noreferrer">
    {children}
    <span className="visually-hidden"> (opens in a new tab)</span>
  </a>
);

/* A figure as a receipt: its kind on top, the figure, what it counts, and
   where it comes from at the foot. */
export function FigureReceipts({ ids, label }) {
  const items = impactOf(ids);
  if (!items.length) return null;
  return (
    <ul className="receipts" aria-label={label}>
      {items.map((item) => (
        <li className="receipt" key={item.value + item.short}>
          <span className="receipt__kind">{kindLabel(item.kind)}</span>
          <span className="receipt__fig">{item.value}</span>
          <p className="receipt__text">{item.label}</p>
          {item.source && (
            <span className="receipt__src">
              Source:{" "}
              {item.source.href ? <External href={item.source.href}>{item.source.label}</External> : item.source.label}
            </span>
          )}
        </li>
      ))}
    </ul>
  );
}

/* What other people said in public, quoted exactly, with a link. */
export function PostReceipts({ ids, label }) {
  const posts = postsOf(ids);
  if (!posts.length) return null;
  return (
    <ul className="posts" aria-label={label}>
      {posts.map((post) => (
        <li className={`post${post.data ? " post--data" : ""}`} key={post.id}>
          <figure>
            <figcaption className="post__who">
              <span className="post__av" aria-hidden="true">
                {post.author.replace(/^@/, "").charAt(0).toUpperCase()}
              </span>
              <span>
                <b>{post.author}</b>
                <span className="post__role">
                  {post.role}, {post.date}
                </span>
              </span>
            </figcaption>
            {post.figure && <p className="post__fig">{post.figure}</p>}
            <blockquote className="post__quote">{post.quote}</blockquote>
            {post.note && <p className="post__note">{post.note}</p>}
          </figure>
          <p className="post__meta">
            <span>{post.reach}</span>
            <External href={post.href}>View on X</External>
          </p>
        </li>
      ))}
    </ul>
  );
}

/* A decision as three columns: what I chose, what it beat, what it cost.
   Older records have `why` and `tradeoff` instead; they render the same way
   with "Why" in the middle column. */
export function Decisions({ items }) {
  if (!items?.length) return null;
  return (
    <ol className="dcards">
      {items.map((item) => (
        <li className="dcard" key={item.choice}>
          <div className="dcard__col dcard__chose">
            <h3 className="dcard__k">I chose</h3>
            <p className="dcard__main">{item.choice}</p>
          </div>
          <div className="dcard__col">
            <h3 className="dcard__k">{item.over ? "Over" : "Why"}</h3>
            <p>{item.over || item.why}</p>
          </div>
          {(item.cost || item.tradeoff) ? (
            <div className="dcard__col">
              <h3 className="dcard__k">It cost</h3>
              <p>{item.cost || item.tradeoff}</p>
            </div>
          ) : item.over && item.why ? (
            <div className="dcard__col">
              <h3 className="dcard__k">Why</h3>
              <p>{item.why}</p>
            </div>
          ) : null}
        </li>
      ))}
    </ol>
  );
}

/* The system's layers, in order, with the rule that ties them together. */
export function Architecture({ data }) {
  if (!data) return null;
  return (
    <div className="arch">
      <p className="arch__rule">{data.rule}</p>
      <ol className="arch__layers">
        {data.layers.map((layer, index) => (
          <li className="arch__layer" key={layer.name}>
            <span className="arch__n">Layer {index + 1}</span>
            <h3 className="arch__name">{layer.name}</h3>
            <p>{layer.what}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}

/* How the work matured, dated. */
export function Timeline({ items }) {
  if (!items?.length) return null;
  return (
    <ol className="tline">
      {items.map((item) => (
        <li className="tline__item" key={item.what}>
          <span className="tline__when">{item.when}</span>
          <p>{item.what}</p>
        </li>
      ))}
    </ol>
  );
}
