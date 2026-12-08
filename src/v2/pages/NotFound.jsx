import { Link } from "react-router-dom";
import { v2Routes } from "../config";

export default function NotFound() {
  return (
    <section className="wrap not-found">
      <span className="eyebrow">404 · Page not found</span>
      <h1 className="display">This page seems to have wandered off.</h1>
      <p className="lead">The address may have changed, or the page may no longer be here. You can find your way back through the archive.</p>
      <div className="hero__actions">
        <Link className="btn btn--accent" to={v2Routes.home}>Back home</Link>
        <Link className="btn" to={v2Routes.projects}>Browse projects</Link>
      </div>
    </section>
  );
}
