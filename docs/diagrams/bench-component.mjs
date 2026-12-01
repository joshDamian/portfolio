// Bench server, C4 Level 3 (Component). One box per group of Go files that
// carries a distinct job. Checked against the Bench source, Nov 2026:
// - the server is server-go; `claude` is a child process per session;
// - the Mac and Android apps hold the device links, not the server;
// - browser, meetings, workers and the job queue are first-class features now.
import { writeFileSync } from "node:fs";
import { Diagram, C } from "./c4.mjs";

const d = new Diagram(1940, 1450);
d.title("Bench · Server, component diagram", "C4 Level 3: the groups of Go files inside the server container, and what they reach.");

const Z = C.zone;
const W = 260, H = 170;
const c1 = 330, c2 = 640, c3 = 950, c4 = 1260;
const r1 = 310, r2 = 500, r3 = 690, r4 = 880;

// Callers and push services, above the boundary.
d.box(620, 110, 480, 120, "Your clients", "[web app, Mac app, Android app, CLI]", "Call the API; the Mac and phone also hold the device link.", "container");
d.box(1260, 110, 300, 140, "Web push services", "[Software system]", "Deliver notifications to the web, Mac and Android apps.", "external");

d.boundary(300, 270, 1250, 870, "Bench server", "[Container: Go]");

// Row 1: the edge and the session runtime.
d.box(c1, r1, 880, H, "HTTP and WebSocket edge", "[Component]", "server.go, terminal.go, push.go, metrics.go. Routes, auth and pairing, the event hub, terminals, push and metrics.");
d.box(c4, r1, W, H, "Sessions", "[Component]", "runtime.go, claude.go, providers.go. One claude process per session, over the Agent SDK protocol.");

// Row 2: the hub, its store and its tools.
d.box(c1, r2, W, H, "Store", "[Component]", "store.go, obj.go, events.go, env.go. SQLite schema and queries, events and env.");
d.box(c2, r2, 570, H, "Domain service", "[Component]", "service.go. Projects, tasks and worktrees; sessions, git, devices, workers, schedules and meetings.");
d.box(c4, r2, W, H, "Bench tools", "[Component]", "tools.go, ask.go, social_tools.go. The bench MCP tools, Ask Bench and social reading.");

// Row 3: the work the service reaches for.
d.box(c1, r3, W, H, "Git", "[Component]", "git.go. git and gh as child processes: worktrees, diffs, merges and pull requests.");
d.box(c2, r3, W, H, "Checks and loops", "[Component]", "check.go, loop.go. The task check, loop until done and limit auto-resume.");
d.box(c3, r3, W, H, "Devices and phone", "[Component]", "devices.go, devices_tools.go, phone_tools.go. Mac and phone links, shares and their tools.");
d.box(c4, r3, W, H, "Meetings and voice", "[Component]", "meeting.go, meeting_audio.go, present.go, voice/. Call tabs, speech and the deck.");

// Row 4: the long-running work.
d.box(c1, r4, 570, H, "Automation", "[Component]", "schedules.go, watch.go, boards.go, spending.go, activity.go, housekeeping.go. Timed runs, page watches, boards and caps.");
d.box(c3, r4, W, H, "Workers and jobs", "[Component]", "workers.go, jobs.go, render.go, worker/. The worker pool and job queue.");
d.box(c4, r4, W, H, "Browser", "[Component]", "browser.go. One shared Chromium, its signed-in profile and take-over frames.");

// External systems around the edges.
d.cylinder(20, 500, 270, 190, "Database", "[Container: SQLite]", "Projects, tasks, sessions, transcripts, devices and jobs.");
d.box(20, 690, 270, 160, "git & GitHub", "[Software system]", "Local branches, worktrees and merges; pull requests through gh.", "external");
d.box(1610, 310, 300, 170, "Claude Code", "[Software system]", "The executable the Agent SDK ships: tools, approvals and transcript for each session.", "external");
d.box(1610, 510, 300, 150, "Model providers", "[Software system]", "Anthropic, DeepSeek, OpenRouter and Fireworks.", "external");
d.box(1610, 690, 300, 180, "Websites and calls", "[Software system]", "Links it reads, pages it watches and the calls it joins.", "external");
d.box(950, 1150, 260, 170, "Worker machines", "[Software system]", "Any machine in the pool: runs checks, renders and boards.", "external");
d.box(1610, 900, 300, 170, "Chromium", "[Software system]", "One shared browser with your sign-ins. Sessions drive it; you can take over.", "external");

d.arrow(860, 230, 860, r1, "Calls the API", "JSON, WebSocket", { at: "right", dy: -2 });
d.arrow(1000, r1, 1290, 250, "Notifies devices", "Web Push", { dx: -10, dy: -6 });
d.arrow(1210, r1 + 85, c4, r1 + 85, "Events", null, { at: "above" });
d.arrow(860, r1 + H, 860, r2, "Delegates", null, { at: "right", halo: Z });

d.arrow(c2, r2 + 85, c1 + W, r2 + 85, "Stores", null, { at: "above", halo: Z });
d.arrow(660, r2 + H, c1 + W, r3, "Worktrees", null, { dx: -8, dy: -4, halo: Z });
d.arrow(760, r2 + H, 760, r3, "Runs", null, { at: "right", halo: Z, dy: 4 });
d.arrow(1000, r2 + H, 1000, r3, "Device work", null, { at: "right", halo: Z, dy: 4 });
d.arrow(1160, r2 + H, c4, r3, "Joins a call", null, { dx: -22, dy: 8, halo: Z });

d.arrow(c4 + 130, r1 + H, c4 + 130, r2, "MCP tools", null, { at: "right", halo: Z, dy: 4 });
d.arrow(c4 + W, r1 + 70, 1610, r1 + 70, "Runs sessions", "stream-json", { at: "above", dx: -6 });
d.arrow(1760, 480, 1760, 510, "Calls models", "HTTPS", { at: "right" });

d.arrow(c4 + W, r2 + 150, 1610, 730, "Reads links", "HTTPS", { dx: -6, dy: -6 });
d.arrow(c4 + W, r3 + 85, 1610, r3 + 85, "Joins calls", "HTTPS", { at: "above", dx: -4 });
d.arrow(c4 + 130, r3 + H, c4 + 130, r4, "Shared browser", null, { at: "right", halo: Z, dy: 4 });
d.arrow(c4 + W, r4 + 85, 1610, r4 + 85, "Drives it", "CDP", { at: "above", dx: 4 });

d.arrow(c3 + 130, r4 + H, c3 + 130, 1150, "Runs jobs", "WebSocket", { at: "right", dy: 4 });
d.arrow(c1, r2 + 85, 290, r2 + 85, "", null);
d.arrow(c1, r3 + 85, 290, r3 + 85, "", null);

d.key(48, 1370, [
  { kind: "component", label: "Component" },
  { kind: "container", label: "Container" },
  { kind: "cylinder", label: "Data store" },
  { kind: "external", label: "External system" },
  { kind: "arrow", label: "Dependency: intent, then [technology]" },
]);
d.note(1412, "C4 model, Level 3. notes.go, about.go and recipes.go feed prompt assembly and are used throughout; the event, environment and JSON primitives are shared by most groups.");
d.note(1434, "The Mac and Android apps are clients and device bridges in the Level 2 diagram; the server reaches them through the device link.");

writeFileSync(new URL("./bench-component.svg", import.meta.url), d.svg());
console.log("wrote bench-component.svg");
