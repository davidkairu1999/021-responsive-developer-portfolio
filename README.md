# Project 021 — Responsive Developer Portfolio

A responsive React and strict TypeScript portfolio template featuring **Mira Vale, a fictional creative developer**. The light/dark interface includes a searchable project gallery, native expandable details, a mobile menu, sample background and skills, and a clearly nonfunctional example contact.

All identities, employers, credentials and project concepts are fictional demonstration content. None represents David Kairu's experience or achievements. The bundled SVG illustrations are locally authored design concepts, not screenshots of independently implemented applications.

![Actual desktop application screenshot](docs/screenshots/portfolio-1440.png)

## Run locally

Use the existing compatible **Node.js 24.22.3** runtime (`.nvmrc`) and npm. No global installations are needed.

```sh
npm ci
npm run dev
```

Open the repository-specific path printed by Vite. For a production preview:

```sh
npm run build
npm run preview
```

Vite's base is `/021-responsive-developer-portfolio/`, matching the requested GitHub Pages project site. This application must not replace the root professional portfolio.

## Verification

```sh
npm ci
npm run lint
npm run typecheck
npm test
npm run build
npx playwright install chromium
npm run test:e2e
npm audit
```

Vitest writes text, HTML and JSON-summary coverage. Playwright tests the production preview at port 4221, checks both themes at 375/768/1440 pixels, and captures actual screenshots in `docs/screenshots/`. Set `PLAYWRIGHT_BASE_URL` to an already deployed project URL to test that host instead.

## Implemented behavior

- Responsive semantic navigation, mobile menu, Escape dismissal and focus restoration.
- Skip link, visible focus, native details, reduced-motion preference and labelled controls.
- Combined category/text filters with announced result counts, empty results and reset.
- Light/dark theme, system-preference fallback and namespaced persistent preference.
- Clear messages for invalid preference data or unavailable/failed browser storage.
- Fictional skills, experience, education and contact content; no submission form or network messaging.
- Locally bundled SVG illustrations and system fonts; no trackers, external asset dependencies or real personal information.

## Customize responsibly

Read `src/data.ts` for showcase records, `src/App.tsx` for profile copy, and `src/tokens.css` for design tokens. Replace fictional text with verified personal information before presenting it as a real portfolio. Confirm intended contact publication separately; the current `example.invalid` address cannot receive messages.

The contact is display-only. There is no backend, contact submission, analytics or real client work. Theme is the only persisted information. No service worker is registered.

## Documentation

- [Architecture and decisions](docs/architecture.md)
- [Verification evidence](docs/verification.md)
- [Demo walkthrough](docs/demo.md)
- [Learning guide](docs/learning-guide.md)
- [Project report and résumé evidence](docs/project-report.md)

## Reserved learner challenge

**Not implemented:** add an accessible project-detail dialog with focus trapping, Escape dismissal and focus restoration. Current project details deliberately use native `<details>` and `<summary>`.

Personal documentation review, code walkthrough and independent practice remain pending. Implementation does not establish personal mastery or Completed status.

## Verified release checkpoint

The public repository, tested application SHA, successful workflow and verified live demonstration are recorded in [the release checkpoint](docs/release.md). Application status is **Implemented**; personal learning remains pending.
