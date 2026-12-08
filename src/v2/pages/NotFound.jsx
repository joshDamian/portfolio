import { Link } from "react-router-dom";
import { v2Routes } from "../config";
import usePageMetadata from "../hooks/usePageMetadata";

/* The shared not-found view: unknown routes and unknown project slugs. */
export default function NotFound({ what = "page" }) {
  usePageMetadata({ title: "Page not found", path: "/404" });
  return (
    <section className="section wrap notfound">
      <h1 className="display page-title">
        {what === "project" ? "No such project" : what === "experiment" ? "No such experiment" : "This page is not here"}
      </h1>
      <p className="lead page-lead">
        The link may be old, or mistyped. The work is all in one place.
      </p>
      <p className="notfound__actions">
        <Link className="btn btn--accent" to={v2Routes.projects}>
          Go to the work
        </Link>
        <Link className="textlink" to={v2Routes.home}>
          Home
        </Link>
      </p>
    </section>
  );
}
