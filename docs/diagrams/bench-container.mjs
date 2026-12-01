// Bench, C4 Level 2 (Container). Checked against the Bench source, Nov 2026:
// - the server is one Go process; it serves the web app and speaks JSON and
//   WebSocket to every client;
// - `claude` is a child process per session; the server makes no model calls;
// - the Mac and Android apps are also device bridges, and bench-worker is a
//   container that runs on other machines;
// - Tailscale only publishes the loopback server; Chromium is driven over CDP.
import { writeFileSync } from "node:fs";
import { Diagram, C } from "./c4.mjs";

const d = new Diagram(1800, 1240);
d.title("Bench · Container diagram", "C4 Level 2: the parts Bench is made of, and the systems it depends on.");
d.key(48, 150, [
  { kind: "person", label: "Person" },
  { kind: "container", label: "Container" },
  { kind: "cylinder", label: "Data store" },
  { kind: "external", label: "External system" },
  { kind: "arrow", label: "Dependency: intent, then [technology]" },
]);

d.boundary(700, 220, 600, 800, "Bench", "[Software system]");

// The people and the four clients, which all live on the developer's devices.
d.box(20, 250, 210, 160, "Developer", "[Person]", "Runs Claude in a browser, an app or the CLI.", "person");
d.group(300, 220, 290, 800, "Your clients", "[web, Mac, Android, CLI]");
d.box(325, 265, 240, 150, "Web application", "[Container: Preact + htm]", "The reference client, served by the server as plain ES modules.", "container");
d.box(325, 445, 240, 180, "Mac app", "[Container: SwiftUI]", "Full client: sessions, tasks and approvals. Also shares its screen, folders, apps and what it can run.", "container");
d.box(325, 650, 240, 180, "Android app", "[Container: Kotlin, Compose]", "Full client: approvals, sessions and diffs. Also shares messages, apps, notifications and calendar.", "container");
d.box(325, 855, 240, 140, "bench CLI", "[Container: Node.js]", "Installs the service, pairs devices, sets up Tailscale.", "container");

// The server and the two containers it owns.
d.box(730, 270, 540, 460, "Bench server", "[Container: Go]", "One process: the API, the event hub and the web app; Claude sessions and tasks; git; checks and loops; terminals; the browser; devices, workers and push. A session keeps its tasks, branches and context when you change provider.", "container");
d.cylinder(750, 790, 240, 190, "Database", "[Container: SQLite]", "Projects, tasks, sessions, transcripts, devices, workers and jobs.");
d.box(1010, 790, 230, 190, "Bench worker", "[Container: Go]", "Runs checks, renders and boards on machines you lend it.", "container");

// External systems.
d.box(40, 1040, 240, 150, "Tailscale", "[Software system]", "Private network that publishes the server to your other devices.", "external");
d.box(1390, 250, 310, 150, "Claude Code", "[Software system]", "The executable the Agent SDK ships, run per session over its stream-json protocol: tools and approvals.", "external");
d.box(1390, 440, 310, 140, "Model providers", "[Software system]", "Anthropic, DeepSeek, OpenRouter and Fireworks.", "external");
d.box(1390, 620, 310, 140, "git & GitHub", "[Software system]", "Local branches, worktrees and merges; pull requests through gh.", "external");
d.box(1390, 800, 310, 140, "Web push services", "[Software system]", "Deliver notifications to the web, Mac and Android apps.", "external");
d.box(1390, 980, 310, 170, "Chromium", "[Software system]", "One shared browser with your sign-ins. Sessions drive it; you can take over.", "external");

const Z = C.zone;
d.arrow(230, 330, 300, 330, "Uses", null, { at: "above" });
d.arrow(590, 340, 730, 340, "Calls the API", "JSON, WebSocket", { at: "above", dx: -20 });
d.arrow(590, 475, 730, 475, "Calls the API", "JSON, WebSocket", { at: "above", dx: -20 });
d.arrow(590, 570, 730, 540, "Shares screen", "device link", { at: "above", dx: -14 });
d.arrow(590, 670, 730, 670, "Calls the API", "JSON, WebSocket", { at: "above", dx: -20 });
d.arrow(590, 800, 730, 700, "Shares apps", "device link", { at: "above", dx: -6 });
d.arrow(590, 920, 730, 730, "Pairs, installs", "HTTP", { at: "above", dx: -10 });

d.arrow(1270, 340, 1390, 340, "Runs sessions", "stream-json", { at: "above" });
d.arrow(1545, 400, 1545, 440, "Calls models", "HTTPS", { at: "right" });
d.arrow(1270, 660, 1390, 690, "Branches, PRs", "git, gh", { at: "above", dx: -14 });
d.arrow(1270, 730, 1390, 865, "Notifies devices", "Web Push", { dx: -10, dy: -8, halo: Z });
d.arrow(1270, 730, 1390, 1045, "Browser control", "CDP", { dx: -30, dy: 14, halo: Z });

d.arrow(870, 730, 870, 790, "Reads and writes", "SQLite, WAL", { at: "right" });
d.arrow(1125, 730, 1125, 790, "Sends jobs", "WebSocket", { at: "right" });
d.arrow(280, 1115, 700, 990, "Forwards remote traffic", "tailscale serve", { dx: 6, dy: 6 });

d.note(1200, "C4 model, Level 2. The components inside the server are drawn in the Level 3 diagram.");
d.note(1222, "Remote clients reach the server over the tailnet; on its own machine the API listens on loopback.");

writeFileSync(new URL("./bench-container.svg", import.meta.url), d.svg());
console.log("wrote bench-container.svg");
