import { impactOf } from "../data/impact";

/* The impact ledger: figures set large on one left edge, each followed by the
   sentence that says what it counts. A list, not a tile row, so every number
   carries its meaning. Renders nothing when there are no records. */
export default function Ledger({ ids, size = "lg", label = "Impact", showOwner = false }) {
  const items = impactOf(ids);
  if (items.length === 0) return null;
  return (
    <dl className={`ledger ledger--${size}`} aria-label={label}>
      {items.map((item) => (
        <div className="ledger__row" key={item.value + item.label}>
          <dt className="ledger__fig">{item.value}</dt>
          <dd className="ledger__text">
            {item.label}
            {showOwner && <span className="ledger__owner">{item.owner}</span>}
          </dd>
        </div>
      ))}
    </dl>
  );
}
