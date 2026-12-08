import * as React from "react";
import { Suspense, lazy } from "react";
import { Routes, Route } from "react-router-dom";
import ScrollToTop from "./ScrollToTop";
// v2 is now the site; v1 is reachable under a version prefix. Both are driven
// by the constants below. See src/v2/README.md.
import { V2_BASE } from "./v2/config";
import { V1_BASE } from "./constants/paths";
import V2Layout from "./v2/V2Layout";
import V2Home from "./v2/pages/Home";
import V2About from "./v2/pages/About";
import V2Contact from "./v2/pages/Contact";
import V2Projects from "./v2/pages/Projects";
import V2ProjectDetail from "./v2/pages/ProjectDetail";
import V2Pinboard from "./v2/pages/Pinboard";
import V2NotFound from "./v2/pages/NotFound";
import V2Experiments from "./v2/pages/Experiments";
import V2ExperimentDetail from "./v2/pages/ExperimentDetail";

/* v1 is kept for comparison only, so it loads on demand: its Tailwind
   utilities, AOS and Poppins never ship to the v2 site. Layout.jsx brings
   v1's stylesheets and starts AOS. */
const Layout = lazy(() => import("./Layout"));
const Home = lazy(() => import("./pages/Home"));
const About = lazy(() => import("./pages/About"));
const Contact = lazy(() => import("./pages/Contact"));
const Projects = lazy(() => import("./pages/Projects"));
const ProjectDetail = lazy(() => import("./pages/ProjectDetail"));

function App() {
  return (
    <div>
      {/* Both versions share it: a new route should start at the top. */}
      <ScrollToTop />
      <Routes>
        {/* v1 — kept reachable under /v1. */}
        <Route
          path={V1_BASE}
          element={
            <Suspense fallback={null}>
              <Layout />
            </Suspense>
          }
        >
          <Route index element={<Suspense fallback={null}><Home /></Suspense>} />
          <Route path="about" element={<Suspense fallback={null}><About /></Suspense>} />
          <Route path="contact" element={<Suspense fallback={null}><Contact /></Suspense>} />
          <Route path="projects" element={<Suspense fallback={null}><Projects /></Suspense>} />
          <Route path="projects/:id" element={<Suspense fallback={null}><ProjectDetail /></Suspense>} />
        </Route>

        {/* v2 — the canonical site. V2_BASE is "" today, so this is "/". */}
        <Route path={V2_BASE || "/"} element={<V2Layout />}>
          <Route index element={<V2Home />} />
          <Route path="about" element={<V2About />} />
          <Route path="contact" element={<V2Contact />} />
          <Route path="projects" element={<V2Projects />} />
          <Route path="projects/:id" element={<V2ProjectDetail />} />
          <Route path="pinboard" element={<V2Pinboard />} />
          <Route path="experiments" element={<V2Experiments />} />
          <Route path="experiments/:id" element={<V2ExperimentDetail />} />
          <Route path="*" element={<V2NotFound />} />
        </Route>
      </Routes>
    </div>
  );
}

export default App;
