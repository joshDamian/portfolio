import { Link, useSearchParams } from "react-router-dom";
import { v2Routes } from "../config";
import { CATALOG, WORK_TYPES } from "../data/work";
import { FigureReceipts } from "../components/Story";
import StatementCard from "../components/StatementCard";
import usePageMetadata from "../hooks/usePageMetadata";

export default function Projects() {
  usePageMetadata({
    title: "Work",
    description: "Products, client work and independent projects by Joshua Avoaja, since 2021, each with its evidence.",
    path: "/projects",
  });
  const [params, setParams] = useSearchParams();
  const known = WORK_TYPES.map((type) => type.id);
  const active = known.includes(params.get("type")) ? params.get("type") : "all";
  const shown = active === "all" ? CATALOG : CATALOG.filter((item) => item.type === active);
  const first = CATALOG[CATALOG.length - 1]?.year;

  const choose = (id) => {
    const next = new URLSearchParams(params);
    if (id === "all") next.delete("type");
    else next.set("type", id);
    setParams(next);
  };
  const count = (id) => CATALOG.filter((item) => item.type === id).length;

  return (
    <>
      <header className="section section--tight wrap">
        <h1 className="page-title2">Work</h1>
        <p className="page-lead2">
          {CATALOG.length} projects since {first}: a product I co-founded, client work delivered through Blocverse,
          and things I built for myself. Hackathon builds and research live in the{" "}
          <Link to={v2Routes.experiments}>experiments journal</Link>.
        </p>

        <div className="chiprow" role="group" aria-label="Filter by kind of work">
          <button className="chip" type="button" aria-pressed={active === "all"} onClick={() => choose("all")}>
            All <span className="chip__n">{CATALOG.length}</span>
          </button>
          {WORK_TYPES.filter((type) => count(type.id) > 0).map((type) => (
            <button
              key={type.id}
              className="chip"
              type="button"
              aria-pressed={active === type.id}
              onClick={() => choose(type.id)}
            >
              {type.plural} <span className="chip__n">{count(type.id)}</span>
            </button>
          ))}
        </div>
        <p className="visually-hidden" role="status">
          {active === "all" ? `Showing all ${shown.length} projects` : `Showing ${shown.length} projects`}
        </p>
      </header>

      <div className="wrap">
        {active === "client" && (
          <div className="context-note2">
            <p>
              Client projects I led through Blocverse, a software agency. What they brought the agency:
            </p>
            <FigureReceipts ids={["blocverse-led-revenue", "blocverse-revenue"]} label="Blocverse outcome" />
          </div>
        )}
        {shown.length > 0 ? (
          <div className="scards">
            {shown.map((item) => (
              <StatementCard key={item.slug} item={item} tone={item.type === "product" ? "ink" : "paper"} headingLevel={2} />
            ))}
          </div>
        ) : (
          <div className="empty">
            <p>No projects of this kind yet.</p>
            <button className="btn" type="button" onClick={() => choose("all")}>
              Show all projects
            </button>
          </div>
        )}
      </div>
    </>
  );
}
