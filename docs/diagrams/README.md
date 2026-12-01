# Bench architecture diagrams

The two C4 diagrams on the Bench case study, kept as editable source.

| File | What it is |
| --- | --- |
| `c4.mjs` | A small drawing kit: boxes, cylinder, boundary, groups, straight arrows, routed arrows, key. Emits SVG. It throws if a box's text would overflow it. |
| `bench-container.mjs` → `bench-container.svg` | Level 2, Container. |
| `bench-component.mjs` → `bench-component.svg` | Level 3, the groups of Go files inside the server. |
| `render.mjs` | SVG → PNG at 2x with headless Chromium (`playwright-core`). |

## Rebuild

```sh
node docs/diagrams/bench-container.mjs
node docs/diagrams/bench-component.mjs
node docs/diagrams/render.mjs docs/diagrams/bench-container.svg public/project-images/bench/c4-container-v2.png
node docs/diagrams/render.mjs docs/diagrams/bench-component.svg public/project-images/bench/c4-component-v2.png
```

`render.mjs` needs `playwright-core` and a Chromium; set `CHROME_PATH` to choose
the binary. It is not a dependency of the site. Without playwright-core, a
Chromium binary can do the same job directly:

```sh
TMPDIR=/tmp "$CHROME" --headless=new --no-sandbox --disable-dev-shm-usage \
  --hide-scrollbars --force-device-scale-factor=2 --window-size=1800,1240 \
  --screenshot=public/project-images/bench/c4-container-v2.png \
  file://$PWD/docs/diagrams/bench-container.svg
```

Keep `TMPDIR` short: Chromium's process-singleton socket path fails under a long
temporary directory. The window size must match the SVG canvas (1800x1240 for
the container diagram, 1940x1450 for the component one).

After re-rendering, give the PNGs a new filename (browsers cache these hard),
then update `src/data/projects.json`, `src/v2/data/imageSizes.js` with the new
size (the PNG is twice the SVG's width and height), the test in
`src/v2/__tests__/v2.test.jsx`, and the `alt` text if a relationship changed.

## Conventions

- Arrows are dependencies, labelled with the intent, then the `[technology]`.
- Colours: people dark blue, containers pale blue, components white, external
  systems grey. Data stores are cylinders.
- Logical canvas is ~1800-1940px wide so body text stays legible when the case
  study shows it at ~1040px.
- `group()` draws a soft dashed box around boxes that sit together without
  being a C4 boundary. `route()` draws an orthogonal path for a dependency that
  has to go around other boxes.

## Facts these encode (checked against the Bench source, Nov 2026)

- The server is one Go process (`server-go`). It serves the web app and speaks
  JSON and WebSocket to the web app, the Mac app, the Android app and the CLI.
- The server makes no model-provider calls. It spawns the Claude Code
  executable as a child process per session and speaks the Agent SDK's
  stream-json protocol to it; that process calls the provider. It does not
  import the SDK library — the retired Node server did. `ClaudeBin()` prefers
  the binary that `@anthropic-ai/claude-agent-sdk-<os>-<arch>` ships, then
  `claude` on PATH.
- The Mac and Android apps are full clients: they call the same API as the web
  app for sessions, tasks and approvals. They are also device bridges: they
  hold a separate outbound link to the server and carry screen, folder, app,
  run, message, calendar, contact, text and notification shares. The web client is served by the server as plain
  ES modules, with its libraries from an import map; there is no bundler.
- `bench-worker` is a separate Go container that joins the worker pool over
  WebSocket; it runs checks, renders and long-lived boards on other machines.
- The server drives one shared Chromium over CDP for browser tools, take-over
  and meeting tabs.
- The server listens on loopback. HTTPS comes only from `tailscale serve`, which
  the CLI sets up.
- Notifications go out through web push (VAPID) to the clients' push services.
- The CLI installs the service, pairs devices, sets up Tailscale and drives
  tasks over HTTP; it is a Node.js container.
