import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import projects from "../../data/visibleProjects";
import { yearOf, yearsOf } from "../lib/format";
import ProjectCard from "../components/ProjectCard";
import { WORK_TYPES, projectType } from "../data/workTypes";
import usePageMetadata from "../hooks/usePageMetadata";

export default function Projects() {
  usePageMetadata({ title: "Projects — Joshua Avoaja", description: "A selection of products, client engagements, independent projects and experiments.", path: "/projects" });
  const [searchParams, setSearchParams] = useSearchParams();
  const type = searchParams.get("type") || "all";
  const year = searchParams.get("year") || "all";
  const updateFilter = (key, value) => {
    const next = new URLSearchParams(searchParams);
    if (!value || value === "all") next.delete(key);
    else next.set(key, value);
    setSearchParams(next, { replace: true });
  };
  const years = yearsOf(projects);
  const filtered = useMemo(() => projects.filter((project) => {
    return (type === "all" || (type === "other" ? projectType(project) === "other" : projectType(project) === type))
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
            {WORK_TYPES.map((item) => <button key={item.id} className="chip" type="button" aria-pressed={type === item.id} onClick={() => updateFilter("type", item.id)}>{item.label}</button>)}
          </div>
          <label className="archive-year">Year
            <select value={year} onChange={(event) => updateFilter("year", event.target.value)}>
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
