import { Link } from "react-router-dom";
import { v2Routes } from "../config";

/* Lab notebook (locked 2026-12-08, 4A full entry and 4B rows). */

export function Stamp({ entry }) {
  return <span className={`stamp stamp--${entry.status}`}>{entry.stamp}</span>;
}

/* The full entry. When the facts beside the result are short, the result box
   sits under the question at full width instead of alone on the right. */
export function NotebookEntry({ entry, headingLevel = 2, linkTitle = false, showLearned = true }) {
  const Heading = `h${headingLevel}`;
  const factsLength = (entry.facts || []).reduce((sum, [, text]) => sum + text.length, 0);
  const stacked = factsLength < 220 || !entry.result;
  return (
    <article className="nb">
      <div className="nb__side">
        <p className="nb__when">{entry.when}</p>
        <Stamp entry={entry} />
      </div>
      <div className="nb__main">
        <p className="nb__title">{entry.title}{entry.event ? `, ${entry.event}` : ""}</p>
        <Heading className="nb__q">
          {linkTitle ? (
            <Link className="nb__link" to={v2Routes.experiment(entry.id)}>
              {entry.question}
            </Link>
          ) : (
            entry.question
          )}
        </Heading>
        <div className={`nb__grid${stacked ? " nb__grid--stacked" : ""}`}>
          <dl className="nb__facts">
            {entry.facts.map(([key, text]) => (
              <div key={key}>
                <dt>{key}</dt>
                <dd>{text}</dd>
              </div>
            ))}
          </dl>
          {entry.result && (
            <div className="nb__result">
              <p className="nb__fig">{entry.result.figure}</p>
              <p className="nb__rtext">{entry.result.text}</p>
            </div>
          )}
        </div>
        {showLearned && entry.learned && (
          <div className="nb__learn">
            <p className="nb__learn-k">What it taught me</p>
            <p className="nb__learn-text">{entry.learned}</p>
          </div>
        )}
      </div>
    </article>
  );
}

/* A compact row for the journal index. */
export function NotebookRow({ entry, headingLevel = 3 }) {
  const Heading = `h${headingLevel}`;
  return (
    <article className="nbrow">
      <p className="nbrow__when">{entry.year}</p>
      <div className="nbrow__main">
        <Heading className="nbrow__title">
          <Link className="nbrow__link" to={v2Routes.experiment(entry.id)}>
            {entry.title}
          </Link>
        </Heading>
        <p className="nbrow__q">{entry.question}</p>
      </div>
      <div className="nbrow__stamp">
        <Stamp entry={entry} />
      </div>
    </article>
  );
}
