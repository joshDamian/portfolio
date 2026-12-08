import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { v2Routes } from "../config";
import { CASE_STUDIES, typeLabel } from "../data/work";
import { Architecture, Decisions, FigureReceipts, PostReceipts, Timeline } from "../components/Story";
import { impactOf } from "../data/impact";
import Picture from "../components/Picture";
import NotFound from "./NotFound";
import usePageMetadata from "../hooks/usePageMetadata";
import { asset, captionFor, gallerySpan, groupByViewport, isPhoneGallery, screensOf, yearOf } from "../lib/format";
import { cardSize, gallerySize } from "../data/imageSizes";
import Lightbox from "../components/Lightbox";

function StoryPart({ title, children }) {
  return (
    <div className="story2__part">
      <h2 className="story2__title">{title}</h2>
      <div className="story2__body">{children}</div>
    </div>
  );
}

export default function ProjectDetail() {
  const { id } = useParams();
  const project = CASE_STUDIES.find((item) => item.id === id);
  const [active, setActive] = useState(null);
  const [tab, setTab] = useState(null);

  // Landing on a different case study must not leave the previous lightbox open.
  useEffect(() => {
    setActive(null);
    setTab(null);
  }, [id]);

  usePageMetadata({
    title: project ? project.title : "Project not found",
    description: project ? project.summary : undefined,
    path: `/projects/${id}`,
  });

  if (!project) {
    return <NotFound what="project" />;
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

  const caseStudies = CASE_STUDIES;
  const story = project.story || {};
  const at = caseStudies.indexOf(project);
  const previous = caseStudies[(at - 1 + caseStudies.length) % caseStudies.length];
  const next = caseStudies[(at + 1) % caseStudies.length];

  return (
    <>
      <section className="wrap" style={{ paddingTop: "var(--s7)" }}>
        <p style={{ margin: "0 0 var(--s4)" }}>
          <Link className="navlink" to={v2Routes.projects}>
            Back to all work
          </Link>
        </p>

        <div className="case__head2">
          <h1 className="display page-title">{project.title}</h1>
          <p className="lead case__lead">{project.summary}</p>
          <dl className="facts">
            <div>
              <dt>Role</dt>
              <dd>{project.role || "Development lead"}</dd>
            </div>
            <div>
              <dt>Kind of work</dt>
              <dd>
                {typeLabel(project.type)}
                {project.client ? ` for ${project.client}` : ""}
                {project.context === "Through Blocverse" ? ", through Blocverse" : ""}
              </dd>
            </div>
            <div>
              <dt>When</dt>
              <dd>{project.period || project.timestamp}</dd>
            </div>
          </dl>
          {project.url && project.linkIsExternal && (
            <p className="case__action">
              <a className="btn btn--accent" href={project.url} target="_blank" rel="noopener noreferrer">
                {project.linkLabel || (/github\.com/.test(project.url) ? "View the repository" : "Visit the site")}
                <span className="visually-hidden"> (opens in a new tab)</span>
              </a>
            </p>
          )}
        </div>

        <div className="case__cover">
          <Picture src={cover} sizes="(min-width: 1120px) 1040px, 100vw" alt={`${project.title}, cover image`} fetchpriority="high" decoding="async" />
        </div>
      </section>

      {impactOf(project.impact).length > 0 && (
        <section className="wrap case__figs" aria-label={`${project.title} in numbers`}>
          <dl className="figrow">
            {impactOf(project.impact).map((item) => (
              <div key={item.value + item.short}>
                <dt className="figrow__fig">{item.value}</dt>
                <dd>{item.label}</dd>
              </div>
            ))}
          </dl>
        </section>
      )}

      {(story.context || story.client || story.problem) && (
        <section className="section wrap story2" aria-label="Context">
          {story.context && <StoryPart title="Context">{<p>{story.context}</p>}</StoryPart>}
          {story.client && <StoryPart title="The client">{<p>{story.client}</p>}</StoryPart>}
          {story.problem && <StoryPart title="The problem">{<p>{story.problem}</p>}</StoryPart>}
        </section>
      )}

      {story.architecture && (
        <section className="section wrap" aria-labelledby="arch-title">
          <div className="inkpanel">
            <h2 className="inkpanel__title" id="arch-title">{story.architecture.title}</h2>
            <Architecture data={story.architecture} />
          </div>
        </section>
      )}

      {story.decisions && (
        <section className="section wrap" aria-labelledby="decisions-title">
          <h2 className="h2 sec-title" id="decisions-title">Decisions</h2>
          <Decisions items={story.decisions} />
        </section>
      )}

      {story.timeline && (
        <section className="section wrap" aria-labelledby="timeline-title">
          <h2 className="h2 sec-title" id="timeline-title">How it matured</h2>
          <Timeline items={story.timeline} />
        </section>
      )}

      {((project.evidence || []).length > 0 || (story.posts || []).length > 0 || (!project.evidence && (project.impact || []).length > 0)) && (
        <section className="section wrap case__outcome" aria-labelledby="evidence-title">
          <h2 className="h2 sec-title" id="evidence-title">The evidence</h2>
          <FigureReceipts ids={project.evidence || project.impact} label={`${project.title}: figures and their sources`} />
          {story.posts && (
            <>
              <h3 className="sub-title">What people say</h3>
              <PostReceipts ids={story.posts} label={`${project.title}: public posts`} />
            </>
          )}
        </section>
      )}

      {(story.built || story.learned) && (
        <section className="section wrap story2" aria-label="What I built and learned">
          {story.built && (
            <StoryPart title="What I built">
              <ul className="built">
                {story.built.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </StoryPart>
          )}
          {story.learned && (
            <StoryPart title="What I learned">
              <p className="learned">{story.learned}</p>
            </StoryPart>
          )}
        </section>
      )}

      {/* A clip of the product doing the thing beats any description of it,
          and most case studies will not have one, so it is opt-in per project
          like the diagrams below. */}
      {video && (
        <section className="section wrap">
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
        </section>
      )}

      {/* Only Bench has these so far, so it is opt-in per project rather than a
          section every case study grows. Two levels of the C4 model: the
          containers, then the components inside the API server. */}
      {diagrams.length > 0 && (
        <section className="section wrap">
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
                  <Picture
                    src={item.src}
                    sizes="(min-width: 1120px) 1040px, 100vw"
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
        </section>
      )}

      {group && (
      <section className="section wrap">
        <h2 className="h2">Screens</h2>
        <p
          className="muted"
          style={{ fontSize: "var(--step--1)", marginTop: "var(--s2)" }}
        >
          Select any screen to view it full size.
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
                  <Picture
                    src={src}
                    sizes={span ? "(min-width: 1120px) 1040px, 100vw" : "(min-width: 1120px) 510px, (min-width: 720px) 50vw, 100vw"}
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
      </section>
      )}

      {/* Explicit aria-labels: two flex children produce no whitespace in the
          text alternative, so this otherwise reads as "PreviousPlotpeer". */}
      <nav className="pager wrap" aria-label="More case studies">
        <Link to={v2Routes.caseStudy(previous.id)} aria-label={`Previous case study: ${previous.title}`}>
          <span className="pager__dir" aria-hidden="true">
            ← Previous
          </span>
          <span className="pager__name">{previous.title}</span>
        </Link>
        <Link
          className="pager__next"
          to={v2Routes.caseStudy(next.id)}
          aria-label={`Next case study: ${next.title}`}
        >
          <span className="pager__dir" aria-hidden="true">
            Next →
          </span>
          <span className="pager__name">{next.title}</span>
        </Link>
      </nav>

      <Lightbox item={active} onClose={() => setActive(null)} />
    </>
  );
}
