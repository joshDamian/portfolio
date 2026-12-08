import { useMemo, useState } from "react";
import projects from "../../data/visibleProjects";
import { yearOf, yearsOf } from "../lib/format";
import ProjectCard from "../components/ProjectCard";

const WORK_TYPES = [
  { id: "all", label: "Everything" },
  { id: "product", label: "Products" },
  { id: "client", label: "Client work" },
  { id: "independent", label: "Independent" },
  { id: "other", label: "Other projects" },
];

// Ownership is only assigned where the current project record supports it.
// Unclassified entries stay visible rather than being silently mislabelled.
const TYPE_BY_ID = {
  bench: "independent",
  "amebo-archive": "independent",
  "useazza": "product",
};

function typeOf(project) {
  const id = project.id || project.name.toLowerCase().replaceAll(" ", "-");
  return TYPE_BY_ID[id] || "other";
}

export default function Projects() {
  const [type, setType] = useState("all");
  const [year, setYear] = useState("all");
  const years = yearsOf(projects);
  const filtered = useMemo(() => projects.filter((project) => {
    const id = project.id || project.name.toLowerCase().replaceAll(" ", "-");
    return (type === "all" || (type === "other" ? typeOf(project) === "other" : typeOf(project) === type))
      && (year === "all" || yearOf(project.timestamp) === year);
  }), [type, year]);
  const groups = years.map((value) => ({ year: value, items: filtered.filter((project) => yearOf(project.timestamp) === value) }));

  return (
    <>
      <header className="section section--tight wrap archive-head">
        <span className="eyebrow">The archive · {projects.length} entries</span>
        <h1 className="display">Work &amp; experiments<span className="editorial-hero__period">.</span></h1>
        <p className="lead" style={{ marginTop: "var(--s4)" }}>
          Products, client engagements and independent projects. Some have a longer story;
          others are simply a record of something made.
        </p>
        <div className="archive-controls">
          <div className="chiprow" role="group" aria-label="Filter by kind">
            {WORK_TYPES.map((item) => <button key={item.id} className="chip" type="button" aria-pressed={type === item.id} onClick={() => setType(item.id)}>{item.label}</button>)}
          </div>
          <label className="archive-year">Year
            <select value={year} onChange={(event) => setYear(event.target.value)}>
              <option value="all">All years</option>
              {years.map((value) => <option key={value} value={value}>{value}</option>)}
            </select>
          </label>
        </div>
        <p className="muted archive-count" role="status">{filtered.length} {filtered.length === 1 ? "entry" : "entries"}</p>
      </header>
      <div className="wrap archive-list">
        {groups.filter((group) => group.items.length).map((group) => (
          <section className="yeargroup" key={group.year}>
            <h2 className="rail">{group.year}</h2>
            <div className="cards">
              {group.items.map((project) => <ProjectCard key={project.name} project={project} />)}
            </div>
          </section>
        ))}
        {!filtered.length && <p className="muted">Nothing in this part of the archive yet.</p>}
      </div>
    </>
  );
}
