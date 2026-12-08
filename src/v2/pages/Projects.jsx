import { useSearchParams } from "react-router-dom";
import { CATALOG, WORK_TYPES } from "../data/work";
import ProjectCard from "../components/ProjectCard";
import Ledger from "../components/Ledger";
import usePageMetadata from "../hooks/usePageMetadata";

export default function Projects() {
  usePageMetadata({
    title: "Work",
    description: "Products, client work and independent projects by Joshua Avoaja, since 2021.",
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
        <h1 className="display page-title">Work</h1>
        <p className="lead page-lead">
          {CATALOG.length} projects since {first}: a product I co-founded, client work delivered through
          Blocverse, and things I built on my own.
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
          <div className="context-note">
            <p>
              Client projects I led through Blocverse, a software agency. Across them:
            </p>
            <Ledger ids={["blocverse-revenue"]} size="sm" label="Blocverse outcome" />
          </div>
        )}
        {shown.length > 0 ? (
          <div className="cards">
            {shown.map((item) => (
              <ProjectCard key={item.slug} project={item} />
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
