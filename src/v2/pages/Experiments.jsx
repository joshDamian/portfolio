import { EXPERIMENTS } from "../data/experiments";
import { NotebookEntry, NotebookRow } from "../components/Notebook";
import usePageMetadata from "../hooks/usePageMetadata";

export default function Experiments() {
  usePageMetadata({
    title: "Experiments",
    description:
      "Questions Joshua Avoaja tested by building: hackathon wins, research with real money, and the honest no's.",
    path: "/experiments",
  });
  const running = EXPERIMENTS.filter((entry) => entry.status === "running");
  const past = EXPERIMENTS.filter((entry) => entry.status !== "running");

  return (
    <>
      <header className="section section--tight wrap">
        <h1 className="page-title2">Experiments</h1>
        <p className="page-lead2">
          Questions I tested by building. Hackathon wins, research with real money, and the honest &ldquo;no&rdquo;s.
        </p>
      </header>

      {running.length > 0 && (
        <section className="wrap" aria-labelledby="running-title">
          <h2 className="visually-hidden" id="running-title">
            Running now
          </h2>
          {running.map((entry) => (
            <NotebookEntry key={entry.id} entry={entry} headingLevel={3} linkTitle />
          ))}
        </section>
      )}

      <section className="section wrap" aria-labelledby="past-title">
        <h2 className="bold-title" id="past-title">
          The journal
        </h2>
        <div className="nbrows">
          {past.map((entry) => (
            <NotebookRow key={entry.id} entry={entry} />
          ))}
        </div>
      </section>
    </>
  );
}
