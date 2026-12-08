import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import projects from "../../data/visibleProjects";
import { v2Routes } from "../config";
import { asset, captionFor, gallerySpan, groupByViewport, isPhoneGallery, screensOf, yearOf } from "../lib/format";
import { cardSize, gallerySize } from "../data/imageSizes";
import Reveal from "../components/Reveal";
import Lightbox from "../components/Lightbox";
import { CASE_STUDIES } from "../data/caseStudies";
import { projectTypeLabel } from "../data/workTypes";
import usePageMetadata from "../hooks/usePageMetadata";

export default function ProjectDetail() {
  const { id } = useParams();
  const project = projects.find((item) => item.id === id);
  const [active, setActive] = useState(null);
  const [tab, setTab] = useState(null);

  // Landing on a different case study must not leave the previous lightbox open.
  useEffect(() => {
    setActive(null);
    setTab(null);
  }, [id]);

  usePageMetadata({
    title: project ? `${project.name} — Joshua Avoaja` : "Project not found — Joshua Avoaja",
    description: project?.description || "Explore work and projects by Joshua Avoaja.",
    path: `/projects/${id || ""}`,
  });

  if (!project) {
    return (
      <section className="section wrap">
        <span className="eyebrow">Not found</span>
        <h1 className="display" style={{ fontSize: "var(--step-4)" }}>
          No such project
        </h1>
        <p className="lead" style={{ marginTop: "var(--s4)" }}>
          Nothing here matches {id ? <code>{id}</code> : "that link"}. Try the{" "}
          <Link to={v2Routes.projects} style={{ color: "var(--accent)" }}>
            projects index
          </Link>
          .
        </p>
      </section>
    );
  }

  const cover = asset(project.image);
  const video = project.video
    ? { ...project.video, src: asset(project.video.src), poster: asset(project.video.poster) }
    : null;
  const diagrams = (project.diagrams || []).map((item) => ({ ...item, src: asset(item.src) }));
  let screens = screensOf(project);
  // shiga-digital repeats its cover as the first showcase entry — skip it.
  if (screens.length && screens[0].src === cover) screens = screens.slice(1);
  const groups = groupByViewport(screens, project.viewportLabels);
  const group = groups.find((item) => item.viewport === tab) || groups[0];

  const caseStudies = projects.filter((item) => item.id);
  const at = caseStudies.indexOf(project);
  const previous = caseStudies[(at - 1 + caseStudies.length) % caseStudies.length];
  const next = caseStudies[(at + 1) % caseStudies.length];

  return (
    <>
      <section className="wrap case-intro">
        <p className="case-intro__back"><Link className="navlink" to={v2Routes.projects}>← All projects</Link></p>
        <div className="case-intro__grid">
          <div>
            <span className="eyebrow">{projectTypeLabel(project)} · {yearOf(project.timestamp)}</span>
            <h1 className="display case-intro__title">{project.name}</h1>
            <p className="lead case-intro__lead">{project.description}</p>
          </div>
          <dl className="case-facts">
            <div><dt>Role</dt><dd>{project.role || "See contribution below"}</dd></div>
            <div><dt>Period</dt><dd>{project.timestamp}</dd></div>
            {project.linkIsExternal && project.url && <div><dt>External link</dt><dd><a href={project.url} target="_blank" rel="noopener noreferrer">Visit project / repository ↗<span className="visually-hidden"> (opens in a new tab)</span></a></dd></div>}
          </dl>
        </div>
        <figure className="case-cover">
          <img src={cover} alt={`${project.name} product cover`} fetchpriority="high" decoding="async" />
        </figure>
      </section>

      {CASE_STUDIES[project.id] && (
        <Reveal className="wrap case-story">
          {["context", "contribution", "approach"].filter((key) => CASE_STUDIES[project.id][key]).map((key, index) => {
            const section = CASE_STUDIES[project.id][key];
            return (
              <section className="case-story__section" key={key}>
                <span className="eyebrow">{String(index + 1).padStart(2, "0")} · {section.eyebrow}</span>
                <div><h2 className="h2">{section.title}</h2><p>{section.body}</p></div>
              </section>
            );
          })}
        </Reveal>
      )}

      {CASE_STUDIES[project.id]?.evidence && (
        <Reveal className="wrap case-evidence">
          <span className="eyebrow">{CASE_STUDIES[project.id].evidence.eyebrow}</span>
          <div><h2 className="h2">{CASE_STUDIES[project.id].evidence.title}</h2><p>{CASE_STUDIES[project.id].evidence.body}</p></div>
        </Reveal>
      )}

      {/* A clip of the product doing the thing beats any description of it,
          and most case studies will not have one, so it is opt-in per project
          like the diagrams below. */}
      {video && (
        <Reveal className="section wrap">
          <div className="demo">
            <figure className="demo__media">
              <video
                src={video.src}
                poster={video.poster}
                width={video.width}
                height={video.height}
                controls
                playsInline
                preload="none"
                aria-label={`${video.title}: ${video.intro}`}
              />
              {/* The copy beside the clip says what it shows, so a caption is
                  opt-in rather than a second description of the same thing. */}
              {video.caption && <figcaption>{video.caption}</figcaption>}
            </figure>
            <div className="demo__copy">
              <h2 className="h2">{video.title}</h2>
              <p className="muted" style={{ marginTop: "var(--s3)" }}>
                {video.intro}
              </p>
              <ol className="demo__steps">
                {video.steps.map((step, index) => (
                  <li key={step}>
                    <span className="fig-num">{String(index + 1).padStart(2, "0")}</span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </Reveal>
      )}

      {/* Only Bench has these so far, so it is opt-in per project rather than a
          section every case study grows. Two levels of the C4 model: the
          containers, then the components inside the API server. */}
      {diagrams.length > 0 && (
        <Reveal className="section wrap">
          <h2 className="h2">How it&rsquo;s built</h2>
          <p className="muted" style={{ fontSize: "var(--step--1)", marginTop: "var(--s2)" }}>
            Bench runs as one Go process that holds the API, the web app, the
            Claude sessions, the git work and the terminals. Every client talks
            to it: a browser, the Mac app, an Android phone or the CLI. Each
            session is a claude process the server drives over the Agent SDK&rsquo;s
            stream-json protocol, and the same server can drive a shared
            browser, join a call or send work to a machine in the worker pool.
            Both diagrams use the C4 model; select one to see it full size.
          </p>
          <div className="diagram">
            {diagrams.map((item) => (
              <figure key={item.src}>
                <button
                  className="thumb"
                  type="button"
                  onClick={() => setActive({ src: item.src, caption: item.caption })}
                  aria-label={`View the ${item.caption.toLowerCase()} full size`}
                >
                  <img
                    src={item.src}
                    alt={item.alt}
                    width={cardSize(item.src)[0]}
                    height={cardSize(item.src)[1]}
                    loading="lazy"
                    decoding="async"
                  />
                </button>
                <figcaption>
                  <span>{item.caption}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </Reveal>
      )}

      <Reveal className="section wrap">
        <h2 className="h2">Inside the product</h2>
        <p
          className="muted"
          style={{ fontSize: "var(--step--1)", marginTop: "var(--s2)" }}
        >
          Product screens and supporting material. Select an image to view it full size.
        </p>

        {groups.length > 1 && (
          <div className="tabs" role="tablist" aria-label="Screens by device">
            {groups.map((item) => {
              const selected = item === group;
              return (
                <button
                  key={item.viewport}
                  id={`tab-${item.viewport}`}
                  className="tabs__tab"
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-controls="screens-panel"
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setTab(item.viewport)}
                  onKeyDown={(event) => {
                    const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
                    if (!step) return;
                    event.preventDefault();
                    const next = groups[(groups.indexOf(item) + step + groups.length) % groups.length];
                    setTab(next.viewport);
                    document.getElementById(`tab-${next.viewport}`)?.focus();
                  }}
                >
                  {item.label} <span className="fig-num">{item.screens.length}</span>
                </button>
              );
            })}
          </div>
        )}

        <div
          id="screens-panel"
          role={groups.length > 1 ? "tabpanel" : undefined}
          aria-labelledby={groups.length > 1 ? `tab-${group.viewport}` : undefined}
          className={
            group.viewport === "phone" || isPhoneGallery(group.screens.map((item) => gallerySize(item.src)))
              ? "gallery gallery--phones"
              : "gallery"
          }
        >
          {group.screens.map((screen, index) => {
            const { src } = screen;
            const caption = screen.caption || captionFor(src);
            const [width, height] = gallerySize(src);
            const span = gallerySpan(src, [width, height]);
            return (
              <figure key={src} className={span || undefined}>
                <button
                  className="thumb"
                  type="button"
                  onClick={() => setActive({ src, caption })}
                  aria-label={`View ${caption} full size`}
                >
                  {/* Measured dimensions reserve the box before decode, so the
                      gallery does not reflow as each screenshot arrives. */}
                  <img
                    src={src}
                    alt={caption}
                    width={width}
                    height={height}
                    loading="lazy"
                    decoding="async"
                  />
                </button>
                <figcaption>
                  <span>{caption}</span>
                  <span className="fig-num">{String(index + 1).padStart(2, "0")}</span>
                </figcaption>
              </figure>
            );
          })}
        </div>
      </Reveal>

      {/* Explicit aria-labels: two flex children produce no whitespace in the
          text alternative, so this otherwise reads as "PreviousPlotpeer". */}
      <nav className="pager wrap" aria-label="More case studies">
        <Link to={v2Routes.caseStudy(previous.id)} aria-label={`Previous case study: ${previous.name}`}>
          <span className="pager__dir" aria-hidden="true">
            ← Previous
          </span>
          <span className="pager__name">{previous.name}</span>
        </Link>
        <Link
          className="pager__next"
          to={v2Routes.caseStudy(next.id)}
          aria-label={`Next case study: ${next.name}`}
        >
          <span className="pager__dir" aria-hidden="true">
            Next →
          </span>
          <span className="pager__name">{next.name}</span>
        </Link>
      </nav>

      <Lightbox item={active} onClose={() => setActive(null)} />
    </>
  );
}
