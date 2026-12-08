import { impactOf, kindLabel } from "../data/impact";

/* The impact ledger: figures set large on one left edge, each followed by the
   sentence that says what it counts. A list, not a tile row, so every number
   carries its meaning. With showKind each row says what kind of evidence it
   is; with showSource it cites its public source. Renders nothing without
   records. */
export default function Ledger({ ids, size = "lg", label = "Impact", showKind = false, showSource = false }) {
  const items = impactOf(ids);
  if (items.length === 0) return null;
  return (
    <dl className={`ledger ledger--${size}`} aria-label={label}>
      {items.map((item) => (
        <div className="ledger__row" key={item.value + item.label}>
          <dt className="ledger__fig">{item.value}</dt>
          <dd className="ledger__text">
            {item.label}
            {(showKind || (showSource && item.source)) && (
              <span className="ledger__meta">
                {showKind && <span>{kindLabel(item.kind)}</span>}
                {showSource && item.source && (
                  <a href={item.source.href} target="_blank" rel="noopener noreferrer">
                    Source: {item.source.label}
                    <span className="visually-hidden"> (opens in a new tab)</span>
                  </a>
                )}
              </span>
            )}
          </dd>
        </div>
      ))}
    </dl>
  );
}
