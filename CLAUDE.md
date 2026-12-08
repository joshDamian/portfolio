<!-- bench:design-brief -->
UI work: `Design-brief.md` says what each view is for, its one primary action, its states and its layout at both widths. Build to it; change the brief first when a view's job changes.
<!-- /bench:design-brief -->

<!-- bench:design-check -->
UI changes: before you finish, run `/bench:verify-ui` and show its before and after screenshots. The design gate is `node "$(bench pack)/skills/design-check/design-check.mjs" --url <preview url> --tokens src/v2/v2.css` with `.bench/design-check.json`: 0 passed, 1 a defect it names, 2 it could not look. Known findings left: the pinboard artwork CSS and Tailwind's preflight reset (see Design.md).
<!-- /bench:design-check -->

Content: numbers, work types and case-study stories are data. See `docs/content-model.md`. Never publish a figure Josh has not supplied.
