import fs from "fs";
import { render, screen, within, fireEvent } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import App from "../../App";
import projects from "../../data/projects.json";
import { ROLES, EARLIER, RECOGNITION } from "../data/career";
import { IMPACT, HOME_LEDGER } from "../data/impact";
import { CATALOG, CASE_STUDIES, FEATURED } from "../data/work";
import PINS from "../data/pins";
import { TYPE_LABEL, pinLabel } from "../components/PinCard";
import { yearOf, yearsOf, mailtoHref, groupByViewport } from "../lib/format";
import { MY_EMAIL } from "../../constants/strings";

/* App.jsx calls AOS.init() at module scope. It is a scroll-animation library
   with nothing to say about v2's markup, and its observers are noise here. */
vi.mock("aos", () => ({ __esModule: true, default: { init: vi.fn() } }));

function renderAt(path) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>
  );
}

describe("v1 + v2 coexistence", () => {
  it("serves v2 at the bare paths", () => {
    renderAt("/");
    expect(document.querySelector(".v2-root")).toBeTruthy();
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      "I build software people use."
    );
  });

  // v1 loads lazily, so these wait for it.
  it("serves v1 under its version prefix", async () => {
    renderAt("/v1");
    expect(document.querySelector(".v2-root")).toBeNull();
    expect((await screen.findAllByRole("heading", { level: 1 }))[0]).toHaveTextContent(
      /Software Developer/
    );
  });

  it("keeps every v1 nav link inside the prefix", async () => {
    renderAt("/v1/about");
    const { waitFor } = await import("@testing-library/react");
    await waitFor(() => expect(document.querySelector("aside")).toBeTruthy());
    const nav = document.querySelector("aside");
    const hrefs = within(nav)
      .getAllByRole("link")
      .map((a) => a.getAttribute("href"));
    expect(hrefs).toEqual(["/v1", "/v1/about", "/v1/projects", "/v1/contact"]);
  });

  it("prefixes v1's internal case-study links but leaves external ones alone", async () => {
    renderAt("/v1/projects");
    await screen.findAllByRole("link", { name: /GlobaChain/i });
    const hrefs = Array.from(document.querySelectorAll("a")).map((a) =>
      a.getAttribute("href")
    );
    // The internal target comes from projects.json's url field, which is
    // unprefixed in the data — the prefix is applied at the link site.
    expect(hrefs).toContain("/v1/projects/globachain-merchant");
    expect(hrefs).toContain("https://www.useazza.com");
    expect(hrefs).not.toContain("/projects/globachain-merchant");
  });
});

describe("v2 shell", () => {
  it("marks the skip link and main target", () => {
    renderAt("/");
    expect(screen.getByRole("link", { name: "Skip to content" })).toHaveAttribute(
      "href",
      "#v2-main"
    );
    expect(document.getElementById("v2-main")).toBeTruthy();
  });

  it("carries no reference to the previous version", () => {
    renderAt("/");
    expect(screen.queryByText(/still live/)).toBeNull();
    expect(screen.queryByRole("link", { name: "Previous version" })).toBeNull();
    // v1 stays reachable by URL (see the coexistence tests), but v2 never links to it.
    const hrefs = Array.from(document.querySelectorAll("a")).map((a) => a.getAttribute("href"));
    expect(hrefs.some((h) => h === "/v1" || h?.startsWith("/v1/"))).toBe(false);
  });

  it("marks the current nav item", () => {
    renderAt("/");
    expect(screen.getByRole("link", { name: "Home" })).toHaveAttribute(
      "aria-current",
      "page"
    );
    expect(screen.getByRole("link", { name: "Work" })).toHaveAttribute(
      "href",
      "/projects"
    );
  });

  it("keeps Work current on a nested case-study route", () => {
    renderAt("/projects/shiga-digital");
    expect(screen.getByRole("link", { name: "Work" })).toHaveAttribute(
      "aria-current",
      "page"
    );
    expect(screen.getByRole("link", { name: "Home" })).not.toHaveAttribute(
      "aria-current"
    );
  });

  it("toggles the mobile nav disclosure and closes it on Escape", () => {
    renderAt("/");
    const toggle = screen.getByRole("button", { name: "Menu" });
    expect(toggle).toHaveAttribute("aria-expanded", "false");

    fireEvent.click(toggle);
    const closed = screen.getByRole("button", { name: "Close" });
    expect(closed).toHaveAttribute("aria-expanded", "true");
    expect(document.getElementById("v2-nav-links")).toHaveAttribute("data-open", "true");

    fireEvent.keyDown(document, { key: "Escape" });
    expect(screen.getByRole("button", { name: "Menu" })).toBeInTheDocument();
  });
});

describe("v2 home", () => {
  it("pins a photo and a local-time card beside the headline", () => {
    renderAt("/");
    const avatar = screen.getByRole("img", { name: /Photo of Josh/ });
    expect(avatar).toHaveAttribute("width", "640");
    expect(avatar).not.toHaveAttribute("loading");
    expect(screen.getByText("Nigeria, WAT")).toBeInTheDocument();
    expect(document.querySelector(".hero-pin__time").textContent).toMatch(/^\d{2}:\d{2}$/);
    expect(document.querySelector(".hero-pin__guess").textContent).toMatch(/^probably /);
  });

  it("reads as one sentence for screen readers", () => {
    renderAt("/");
    // The space after <br /> keeps the two lines from running together.
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("I build software people use.");
  });

  it("leads with three hero figures from the impact records, and one primary action", () => {
    renderAt("/");
    const figures = Array.from(document.querySelectorAll(".hero3__fig")).map((el) => el.textContent);
    expect(figures).toEqual(HOME_LEDGER.map((id) => IMPACT[id].value));
    expect(figures).toEqual(["12,000+", "$20M+", "~$140K"]);
    expect(screen.getByRole("link", { name: /See the work/ })).toHaveAttribute("href", "/projects");
  });

  it("shows the selected work as statement cards, paper and ink mixed", () => {
    renderAt("/");
    const cards = document.querySelectorAll(".scards .scard");
    expect(FEATURED.map((item) => item.id)).toEqual(["azza", "shiga-digital", "bench", "african-valuables-collective"]);
    expect(cards).toHaveLength(4);
    expect(cards[0]).toHaveClass("scard--ink");
    expect(cards[1]).toHaveClass("scard--paper");
    expect(cards[0].querySelector(".scard__fig")).toHaveTextContent("12,000+");
    expect(within(cards[0]).getByRole("link", { name: "Azza" })).toHaveAttribute("href", "/projects/azza");
    expect(screen.queryByRole("link", { name: "Moments" })).toBeNull();
    // Card pictures keep their measured size and load lazily.
    Array.from(document.querySelectorAll(".scard__thumb img")).forEach((img) => {
      expect(Number(img.getAttribute("width"))).toBeGreaterThan(0);
      expect(img).toHaveAttribute("loading", "lazy");
    });
  });

  it("previews the experiments journal with prizes stamped", () => {
    renderAt("/");
    const rows = document.querySelectorAll(".nbrows .nbrow");
    expect(rows.length).toBeGreaterThanOrEqual(3);
    expect(within(rows[0]).getByRole("link", { name: "Tinker" })).toHaveAttribute("href", "/experiments/tinker");
    expect(document.querySelector(".stamp--won")).toBeTruthy();
  });
});

describe("v2 projects index", () => {
  it("states the real total and keeps experiments out of Work", () => {
    const visible = projects.filter((p) => !p.hidden);
    expect(visible).toHaveLength(14);
    // Uwazi moved to the experiments journal; TAAS and Duo Wallet were dropped.
    expect(CATALOG).toHaveLength(11);
    ["uwazi", "taas", "duo-wallet"].forEach((slug) => expect(CATALOG.find((item) => item.slug === slug)).toBeUndefined());
    expect(yearsOf(visible)).toEqual(["2026", "2024", "2023", "2022", "2021"]);
    CATALOG.forEach((item) => expect(item.type).toMatch(/^(product|client|independent|early)$/));

    renderAt("/projects");
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Work");
    expect(screen.getByText(/11 projects since 2021/)).toBeInTheDocument();
    expect(screen.getByRole("status")).toHaveTextContent("Showing all 11 projects");
    expect(document.querySelectorAll(".scards .scard")).toHaveLength(11);
    expect(screen.getByRole("link", { name: "experiments journal" })).toHaveAttribute("href", "/experiments");
  });

  it("filters by kind of work and keeps the filter in the URL", () => {
    renderAt("/projects?type=client");
    const client = screen.getByRole("button", { name: /Client work/ });
    expect(client).toHaveAttribute("aria-pressed", "true");
    const expected = CATALOG.filter((item) => item.type === "client").length;
    expect(document.querySelectorAll(".scards .scard")).toHaveLength(expected);
    const agency = Array.from(document.querySelectorAll(".context-note2 .receipt__fig")).map((el) => el.textContent);
    expect(agency).toEqual(["~$140K"]);

    fireEvent.click(screen.getByRole("button", { name: /^All/ }));
    expect(document.querySelectorAll(".scards .scard")).toHaveLength(11);
  });

  /* `.yeargroup` sets `display: grid` in author CSS, which outranks the UA
     sheet's `[hidden] { display: none }` at equal specificity — so without an
     explicit rule the filter sets the attribute and nothing hides. jsdom loads
     no stylesheets, so this invariant is checked against the source. */
  it("keeps an explicit display rule for hidden year groups", () => {
    const css = fs.readFileSync("src/v2/v2.css", "utf8");
    expect(css).toMatch(/\.yeargroup\[hidden\]\s*\{\s*display:\s*none/);
  });
});

describe("v2 experiments journal", () => {
  it("is in the nav, shows the running experiment in full and the rest as rows", () => {
    renderAt("/experiments");
    const nav = document.querySelector(".nav__links");
    expect(within(nav).getByRole("link", { name: "Experiments" })).toHaveAttribute("aria-current", "page");
    expect(within(nav).getAllByRole("link").map((a) => a.textContent)).toEqual(["Home", "Work", "Experiments", "Pinboard", "About", "Contact"]);
    expect(document.querySelectorAll(".nb")).toHaveLength(1);
    expect(screen.getByRole("heading", { name: /Can AI trade perpetuals/ })).toBeInTheDocument();
    const stamps = Array.from(document.querySelectorAll(".nbrow .stamp")).map((el) => el.textContent);
    expect(stamps).toEqual(expect.arrayContaining(["Won $20,000", "1st, $6,500", "Runner-up, $1,000", "2nd, $2,000"]));
  });

  it("gives every hackathon build its own entry, with its prize and decisions where known", () => {
    renderAt("/experiments/uwazi");
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Uwazi");
    expect(document.querySelector(".nb__fig")).toHaveTextContent("$20,000");
    expect(document.querySelectorAll(".dcard")).toHaveLength(3);
    expect(screen.getByRole("heading", { name: /Can donors fund conservation land/ })).toBeInTheDocument();
  });

  it("reports an unknown experiment rather than crashing", () => {
    renderAt("/experiments/nope");
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("No such experiment");
  });
});

describe("v2 case study", () => {
  it("skips the cover repeated inside the showcase data", () => {
    const shiga = projects.find((p) => p.id === "shiga-digital");
    expect(shiga.showcase[0]).toBe("/cover.png");
    expect(shiga.mediaFolder + shiga.showcase[0]).toBe(shiga.image);
    expect(shiga.showcase).toHaveLength(8);

    renderAt("/projects/shiga-digital");
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Shiga Digital");
    expect(document.querySelectorAll(".gallery figure")).toHaveLength(7);

    const facts = Array.from(document.querySelectorAll(".facts dd")).map((el) => el.textContent);
    expect(facts).toEqual(["Development lead", "Client work for Shiga, through Blocverse", "Jun 2023"]);
  });

  it("shows Bench: solo role, Sep 2026, a public repo and 19 screens", () => {
    const bench = projects.find((p) => p.id === "bench");
    expect(bench.timestamp).toBe("Sep 2026");
    expect(bench.url).toBe("https://github.com/joshDamian/bench-ai");

    renderAt("/projects/bench");
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Bench");
    expect(bench.showcase).toHaveLength(19);
    expect(document.querySelectorAll(".gallery figure")).toHaveLength(13);

    expect(screen.getByRole("heading", { name: /How it.s built/ })).toBeInTheDocument();
    const diagrams = document.querySelectorAll(".diagram img");
    expect(diagrams).toHaveLength(2);
    expect(diagrams[0]).toHaveAttribute("src", "/project-images/bench/c4-container-v2.png");
    expect(diagrams[1]).toHaveAttribute("src", "/project-images/bench/c4-component-v2.png");
    expect(Number(diagrams[1].getAttribute("width"))).toBeGreaterThan(0);

    const facts = Array.from(document.querySelectorAll(".facts dd")).map((el) => el.textContent);
    expect(facts[0]).toBe("Solo builder");
    expect(screen.getByRole("heading", { name: "Decisions" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "What I learned" })).toBeInTheDocument();

    const repo = screen.getByRole("link", { name: /View the repository/ });
    expect(repo).toHaveAttribute("href", bench.url);
    expect(repo).toHaveAttribute("target", "_blank");
    expect(repo).toHaveAccessibleName(/opens in a new tab/);
  });

  it("tells Azza's story through its three AI layers, with figures, decisions and receipts", () => {
    renderAt("/projects/azza");
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("Azza");
    const figures = Array.from(document.querySelectorAll(".figrow__fig")).map((el) => el.textContent);
    expect(figures).toEqual(["12,000+", "$20M+", "9+"]);
    expect(screen.getByRole("heading", { name: "Three layers, one rule" })).toBeInTheDocument();
    expect(Array.from(document.querySelectorAll(".arch__name")).map((el) => el.textContent)).toEqual(["Understand", "Act", "Reply"]);
    expect(document.querySelectorAll(".dcard")).toHaveLength(4);
    expect(document.querySelector(".dcard .dcard__main")).toHaveTextContent(/Three layers/);
    expect(document.querySelectorAll(".tline__item").length).toBeGreaterThanOrEqual(5);
    // Public receipts link out to the original posts.
    const posts = document.querySelectorAll(".post");
    expect(posts).toHaveLength(6);
    expect(within(posts[0]).getByRole("link", { name: /View on X/ })).toHaveAttribute("href", expect.stringContaining("x.com/SuperteamSG"));
    // Quotes stay whole: a post that ends by switching to a competitor is not quoted.
    expect(screen.queryByText(/Tonyy/)).toBeNull();
    // Afriflux's figure lives in the evidence receipts, not repeated as a quote.
    expect(document.querySelectorAll(".post--data")).toHaveLength(0);
    // The private incentives spec is not quoted anywhere.
    expect(screen.queryByText(/verify to claim/)).toBeNull();
    expect(document.querySelector(".gallery")).toBeNull();
    expect(screen.getByRole("link", { name: /Visit Azza/ })).toHaveAttribute("href", "https://www.useazza.com");
  });

  it("leaves out story sections it has no facts for", () => {
    renderAt("/projects/globachain-merchant");
    expect(screen.getByRole("heading", { name: "The client" })).toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: "Decisions" })).toBeNull();
    expect(screen.queryByRole("heading", { name: "What I learned" })).toBeNull();
  });

  it("labels each piece of evidence by kind, and cites public sources", () => {
    renderAt("/projects/shiga-digital");
    const receipt = document.querySelector(".receipt");
    expect(receipt.querySelector(".receipt__kind")).toHaveTextContent("Client scale");
    expect(within(receipt).getByRole("link", { name: /Shiga OTC desk/ })).toHaveAttribute("target", "_blank");
  });

  it("shows Bench's device-control clip, and only on Bench", () => {
    renderAt("/projects/bench");
    const video = document.querySelector(".demo video");
    expect(video).toBeTruthy();
    expect(video.getAttribute("src")).toBe(
      "/project-images/bench/demo/bench-device-control.mp4"
    );
    expect(video).toHaveAttribute(
      "poster",
      "/project-images/bench/demo/bench-device-control-poster.jpg"
    );
    // Nothing downloads until a visitor presses play.
    expect(video).toHaveAttribute("preload", "none");
    expect(screen.getByRole("heading", { name: "Device control" })).toBeInTheDocument();
  });

  it("keeps desktop screenshots in the two-up grid, not the phone grid", () => {
    renderAt("/projects/bench");
    expect(document.querySelector(".gallery")).not.toHaveClass("gallery--phones");
  });

  it("groups Bench screens into labelled viewport tabs and swaps the grid", () => {
    renderAt("/projects/bench");
    const tabs = screen.getAllByRole("tab");
    expect(tabs.map((tab) => tab.textContent.replace(/\d+$/, "").trim())).toEqual(["Desktop", "Mobile"]);
    expect(tabs[0]).toHaveAttribute("aria-selected", "true");
    expect(screen.getByRole("tabpanel")).toHaveAttribute("aria-labelledby", tabs[0].id);

    fireEvent.click(tabs[1]);
    expect(tabs[1]).toHaveAttribute("aria-selected", "true");
    expect(document.querySelectorAll(".gallery figure")).toHaveLength(6);
    expect(document.querySelector(".gallery")).toHaveClass("gallery--phones");
    expect(document.querySelector(".gallery img").getAttribute("src")).toMatch(/\/screens\/phone\//);

    // Arrow keys move between tabs.
    fireEvent.keyDown(tabs[1], { key: "ArrowLeft" });
    expect(tabs[0]).toHaveAttribute("aria-selected", "true");
  });

  it("shows no tabs when every screen shares one viewport", () => {
    renderAt("/projects/globachain-merchant");
    expect(screen.queryByRole("tablist")).toBeNull();
  });

  it("keeps Moments in the data but hides it from every page", () => {
    const moments = projects.find((p) => p.id === "moments");
    expect(moments.hidden).toBe(true);

    renderAt("/projects/moments");
    expect(screen.queryByRole("heading", { level: 1, name: "Moments" })).toBeNull();
    expect(document.querySelector(".gallery")).toBeNull();
  });

  it("wires prev/next across the case studies, wrapping", () => {
    renderAt("/projects/shiga-digital");
    const links = within(document.querySelector(".pager")).getAllByRole("link");
    expect(links[0]).toHaveAttribute(
      "aria-label",
      "Previous case study: GlobaChain Payment Gateway"
    );
    expect(links[0]).toHaveAttribute("href", "/projects/globachain-merchant");
    expect(links[1]).toHaveAttribute("aria-label", "Next case study: Plotpeer");
    expect(links[1]).toHaveAttribute("href", "/projects/plotpeer");

    // The direction words are decorative; the aria-label carries the meaning.
    expect(links[0].querySelector(".pager__dir")).toHaveAttribute("aria-hidden", "true");
  });

  it("opens a lightbox on a gallery screen and closes it", () => {
    renderAt("/projects/plotpeer");
    const thumbs = screen.getAllByRole("button", { name: /^View .* full size$/ });
    expect(thumbs).toHaveLength(5);
    expect(document.querySelector(".lightbox img")).toBeNull();

    fireEvent.click(thumbs[0]);
    const lightboxImage = document.querySelector(".lightbox img");
    expect(lightboxImage).toBeTruthy();
    expect(lightboxImage.getAttribute("src")).toMatch(/^\/project-images\/plotpeer\/showcase\//);

    // Not getByRole: jsdom has no dialog.showModal(), so the <dialog> never
    // opens and its contents stay out of the accessibility tree.
    fireEvent.click(document.querySelector(".lightbox__close"));
    expect(document.querySelector(".lightbox img")).toBeNull();
  });

  it("reports an unknown project rather than crashing", () => {
    renderAt("/projects/nope");
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("No such project");
    expect(screen.getByRole("link", { name: "Go to the work" })).toHaveAttribute("href", "/projects");
  });

  it("gives unknown routes a branded not-found page inside the shell", () => {
    renderAt("/does-not-exist");
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("This page is not here");
    expect(document.querySelector("header.nav")).toBeTruthy();
    expect(screen.getByRole("link", { name: "Go to the work" })).toHaveAttribute("href", "/projects");
  });
});

describe("v2 pinboard", () => {
  it("is in the nav and current on its own route", () => {
    renderAt("/pinboard");
    expect(screen.getByRole("link", { name: "Pinboard" })).toHaveAttribute("aria-current", "page");
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      "Things I like, mostly."
    );
  });

  it("gives every pin a distinct accessible name, even with a shared caption", () => {
    const names = PINS.map(pinLabel);
    expect(new Set(names).size).toBe(PINS.length);
    expect(PINS.filter((p) => p.title === "Hike, Abuja")).toHaveLength(2);
  });

  it("renders every pin with a readable, openable label", () => {
    renderAt("/pinboard");
    const items = document.querySelectorAll(".board__item");
    expect(items).toHaveLength(PINS.length);
    PINS.forEach((pin) => {
      expect(
        screen.getByRole("button", { name: pinLabel(pin) })
      ).toBeInTheDocument();
    });
  });

  it("straightens everything in Tidy view and back", () => {
    renderAt("/pinboard");
    const pinned = screen.getByRole("button", { name: "Pinned" });
    const tidy = screen.getByRole("button", { name: "Tidy" });
    const tilts = () => Array.from(document.querySelectorAll(".board__item")).map((el) => el.style.getPropertyValue("--r"));

    expect(pinned).toHaveAttribute("aria-pressed", "true");
    expect(tilts().some((r) => r !== "0deg")).toBe(true);

    fireEvent.click(tidy);
    expect(tidy).toHaveAttribute("aria-pressed", "true");
    expect(document.querySelector(".board")).toHaveClass("board--tidy");
    expect(tilts().every((r) => r === "0deg")).toBe(true);

    fireEvent.click(pinned);
    expect(tilts().some((r) => r !== "0deg")).toBe(true);
  });

  it("drags with a mouse, but never with touch, so swipes scroll the page", () => {
    renderAt("/pinboard");
    const item = document.querySelector(".board__item");
    const offset = () => [item.style.getPropertyValue("--dx"), item.style.getPropertyValue("--dy")];

    // A touch swipe across a card: must not move it.
    fireEvent.pointerDown(item, { pointerType: "touch", button: 0, clientX: 100, clientY: 100, pointerId: 1 });
    fireEvent.pointerMove(item, { pointerType: "touch", clientX: 100, clientY: 260, pointerId: 1 });
    fireEvent.pointerUp(item, { pointerType: "touch", pointerId: 1 });
    expect(offset()).toEqual(["0px", "0px"]);

    // The same gesture with a mouse: a drag.
    fireEvent.pointerDown(item, { pointerType: "mouse", button: 0, clientX: 100, clientY: 100, pointerId: 2 });
    fireEvent.pointerMove(item, { pointerType: "mouse", clientX: 140, clientY: 160, pointerId: 2 });
    fireEvent.pointerUp(item, { pointerType: "mouse", pointerId: 2 });
    expect(offset()).toEqual(["40px", "60px"]);
  });

  it("opens the story on a plain mouse click (no pointer capture before a drag)", () => {
    renderAt("/pinboard");
    const item = document.querySelector(".board__item");
    const button = item.querySelector(".pin__open");
    // jsdom has no pointer capture, so record it: browsers retarget the click
    // to whichever element holds capture at pointerup.
    let captured = false;
    item.setPointerCapture = () => { captured = true; };

    fireEvent.pointerDown(button, { pointerType: "mouse", button: 0, clientX: 50, clientY: 50, pointerId: 3 });
    fireEvent.pointerUp(button, { pointerType: "mouse", pointerId: 3 });
    expect(captured).toBe(false);
    fireEvent.click(captured ? item : button);
    expect(document.querySelector(".pin-detail__title")).toBeInTheDocument();
  });

  /* jsdom applies no stylesheets and has no showModal(), so the scroll lock
     is checked against the source — the same approach as the yeargroup rule. */
  it("locks page scroll while a dialog is open", () => {
    const css = fs.readFileSync("src/v2/v2.css", "utf8");
    expect(css).toMatch(/html:has\(\.v2-root dialog\[open\]\)\s*\{[^}]*overflow:\s*hidden/);
    expect(css).toMatch(/\.pin-detail,\s*\.v2-root \.lightbox\s*\{[^}]*overscroll-behavior:\s*contain/);
  });

  it("shows real photos from local files, each with alt text and its own shape", () => {
    renderAt("/pinboard");
    const photos = PINS.filter((p) => p.type === "photo" && p.image);
    expect(photos.length).toBeGreaterThan(0);
    photos.forEach((pin) => {
      expect(fs.existsSync(`public${pin.image.src}`)).toBe(true);
      const img = document.querySelector(`.board img[src="${pin.image.src}"]`);
      expect(img).toHaveAttribute("alt", pin.image.alt);
      expect(img.parentElement.style.aspectRatio).toBe(`${pin.image.width} / ${pin.image.height}`);
    });
    // Treatments are classes on the pin, so the board and the dialog match.
    expect(document.querySelector(".pin--print-film")).toBeTruthy();
    expect(document.querySelector(".pin--print-sepia")).toBeTruthy();
  });

  it("shows each pin's avatar or cover from a local file", () => {
    renderAt("/pinboard");
    const withArt = PINS.filter((p) => p.art);
    expect(withArt.length).toBeGreaterThan(0);
    withArt.forEach((pin) => {
      expect(pin.art.src).toMatch(/^\/pin-images\//);
      expect(fs.existsSync(`public${pin.art.src}`)).toBe(true);
    });
    const imgs = document.querySelectorAll(".board .pin__art");
    expect(imgs).toHaveLength(withArt.length);
    // Decorative: the title beside it already names the pin.
    imgs.forEach((img) => expect(img).toHaveAttribute("alt", ""));
  });

  it("shuffles without losing a pin", () => {
    renderAt("/pinboard");
    fireEvent.click(screen.getByRole("button", { name: "Shuffle" }));
    const ids = Array.from(document.querySelectorAll(".board__item .pin__open")).map((b) => b.getAttribute("aria-label"));
    expect(new Set(ids).size).toBe(PINS.length);
  });

  it("opens a pin's detail view", () => {
    renderAt("/pinboard");
    const court = PINS.find((p) => p.id === "2bd2bth");
    expect(document.querySelector(".pin-detail__title")).toBeNull();

    fireEvent.click(screen.getByRole("button", { name: /Link: 2bd2bth\. Show details/ }));

    // Not getByRole: jsdom has no dialog.showModal(), so the dialog never opens
    // and stays out of the accessibility tree (same as the lightbox test).
    expect(document.querySelector(".pin-detail__title")).toHaveTextContent(court.title);
    expect(document.querySelector(".pin-detail__cap")).toHaveTextContent(court.caption);
    // No story written for it, so no empty story paragraph either.
    expect(document.querySelector(".pin-detail__story")).toBeNull();

    fireEvent.click(document.querySelector(".pin-detail__close"));
    expect(document.querySelector(".pin-detail__title")).toBeNull();
  });
});

describe("v2 about", () => {
  it("renders every role, its impact and the recognition list", () => {
    renderAt("/about");
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent("About");
    expect(document.querySelectorAll(".career__item")).toHaveLength(ROLES.length + EARLIER.length);
    expect(screen.getByRole("heading", { name: /Co-founder and CTO, UseAzza/ })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /Product Engineer, Blocverse/ })).toBeInTheDocument();
    expect(screen.queryByText(/Lead Software Developer/)).toBeNull();
    const impact = Array.from(document.querySelectorAll(".career__impact strong")).map((el) => el.textContent);
    expect(impact).toEqual(["12,000+", "$20M+", "~$140K"]);
    expect(document.querySelectorAll(".awards__item")).toHaveLength(RECOGNITION.length);
  });

  it("copies the email and confirms it", async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.assign(navigator, { clipboard: { writeText } });

    renderAt("/about");
    fireEvent.click(screen.getByRole("button", { name: "Copy address" }));

    expect(await screen.findByRole("button", { name: "Copied" })).toBeInTheDocument();
    expect(writeText).toHaveBeenCalledWith(MY_EMAIL);
  });
});

describe("v2 contact", () => {
  beforeEach(() => {
    global.fetch = vi.fn().mockResolvedValue({ ok: true, status: 200 });
  });
  afterEach(() => {
    delete global.fetch;
  });

  it("associates every label with its field", () => {
    renderAt("/contact");
    expect(screen.getByLabelText("Your name")).toHaveAttribute("name", "name");
    expect(screen.getByLabelText("Your email")).toHaveAttribute("type", "email");
    expect(screen.getByLabelText("Subject")).toHaveAttribute("type", "text");
    expect(screen.getByLabelText("Message")).toHaveAttribute("rows", "5");

    const socials = document.querySelector(".contact__socials");
    expect(within(socials).getAllByRole("link").map((a) => a.textContent)).toEqual([
      "LinkedIn ↗",
      "GitHub ↗",
      "X ↗",
    ]);
  });

  it("composes the mailto fallback, collapsing an untouched form", () => {
    const url = mailtoHref(MY_EMAIL, {
      name: "Ada",
      email: "ada@example.com",
      subject: "",
      message: "Hello there",
    });
    // URLSearchParams in, URLSearchParams out: `+` decodes back to a space.
    const params = new URLSearchParams(url.slice(url.indexOf("?") + 1));
    expect(params.get("subject")).toBe("Hello");
    expect(params.get("body")).toBe("Name: Ada\nEmail: ada@example.com\n\nHello there");

    // No empty "Name: / Email:" husk when nothing has been typed.
    expect(mailtoHref(MY_EMAIL, {})).toBe(`mailto:${MY_EMAIL}?subject=Hello`);
  });

  it("posts the form to Netlify and confirms delivery", async () => {
    renderAt("/contact");
    expect(screen.getByRole("status")).toHaveTextContent(
      "This goes straight to my inbox."
    );

    fireEvent.change(screen.getByLabelText("Your name"), { target: { value: "Ada" } });
    fireEvent.change(screen.getByLabelText("Your email"), {
      target: { value: "ada@example.com" },
    });
    fireEvent.change(screen.getByLabelText("Message"), { target: { value: "Hello there" } });
    fireEvent.click(screen.getByRole("button", { name: /Send message/ }));

    // Wait on the text, not the element: the status region always exists, so
    // findByRole resolves instantly against its idle copy.
    expect(
      await screen.findByText("Thanks, your message has been sent.")
    ).toBeInTheDocument();

    expect(global.fetch).toHaveBeenCalledTimes(1);
    const [url, options] = global.fetch.mock.calls[0];
    expect(url).toBe("/");
    expect(options.method).toBe("POST");
    expect(options.headers["Content-Type"]).toBe("application/x-www-form-urlencoded");

    const body = new URLSearchParams(options.body);
    expect(body.get("form-name")).toBe("contact");
    expect(body.get("name")).toBe("Ada");
    expect(body.get("email")).toBe("ada@example.com");
    expect(body.get("message")).toBe("Hello there");
    // The honeypot goes out empty — a bot that fills it is dropped by Netlify.
    expect(body.get("bot-field")).toBe("");

    // A successful send clears the form.
    expect(screen.getByLabelText("Your name")).toHaveValue("");
  });

  it("surfaces the mailto fallback when the POST fails", async () => {
    global.fetch.mockResolvedValue({ ok: false, status: 500 });

    renderAt("/contact");
    // jsdom enforces `required` on submit, so the mandatory fields have to be
    // filled or the submit never fires and the handler is never exercised.
    fireEvent.change(screen.getByLabelText("Your name"), { target: { value: "Ada" } });
    fireEvent.change(screen.getByLabelText("Your email"), {
      target: { value: "ada@example.com" },
    });
    fireEvent.change(screen.getByLabelText("Message"), { target: { value: "Hello there" } });
    fireEvent.click(screen.getByRole("button", { name: /Send message/ }));

    expect(
      await screen.findByText("Couldn't send just now. Use the email link instead.")
    ).toBeInTheDocument();
    // The message is not lost — the fallback link carries it.
    expect(screen.getByRole("link", { name: /email me directly/i })).toHaveAttribute(
      "href",
      expect.stringContaining(`mailto:${MY_EMAIL}`)
    );
  });

  it("always offers the email fallback beside the button", () => {
    renderAt("/contact");
    const fallback = screen.getByRole("link", { name: /email me directly/i });
    expect(fallback).toHaveAttribute(
      "href",
      `mailto:${MY_EMAIL}?subject=Hello`
    );
  });
});

describe("scroll on navigation", () => {
  it("starts a freshly opened route at the top", () => {
    const scrollTo = vi.fn();
    const original = window.scrollTo;
    window.scrollTo = scrollTo;
    try {
      renderAt("/");
      scrollTo.mockClear();
      const nav = document.querySelector(".nav__links");
      fireEvent.click(within(nav).getByRole("link", { name: "Work" }));
      expect(scrollTo).toHaveBeenCalledWith(0, 0);
    } finally {
      window.scrollTo = original;
    }
  });
});

describe("groupByViewport", () => {
  it("groups in order of first appearance and applies the label map", () => {
    const groups = groupByViewport(
      [
        { src: "a", viewport: "desktop" },
        { src: "b", viewport: "phone" },
        { src: "c", viewport: "desktop" },
      ],
      { phone: "Android app" },
    );
    expect(groups.map((g) => [g.viewport, g.label, g.screens.length])).toEqual([
      ["desktop", "Desktop", 2],
      ["phone", "Android app", 1],
    ]);
  });
});
