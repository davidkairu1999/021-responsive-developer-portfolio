# Verification record

Date: **2026-12-02** (America/New_York). Local production verification passed. Publication and live-host evidence are separate release checks.

Runtime: Node.js **24.22.3**, npm **10.9.2**. Chromium revision **1255** through Playwright **1.65.1**. Exact dependency versions and the npm lockfile are committed; `playwright-core` is overridden to 1.65.1 to align the test runner and axe adapter's Page types.

| Command | Observed result |
| --- | --- |
| `npm ci` | Passed; 206 packages installed, 207 audited |
| `npm run lint` | Passed |
| `npm run typecheck` | Passed |
| `npm test` | 21 tests passed in 3 files |
| `npm run build` | Passed; 18 modules transformed |
| `npm run test:e2e` | 8 Chromium production-browser tests passed |
| `npm audit` | 0 known vulnerabilities reported |

## Measured unit/component coverage

V8: **100% statements (49/49), 100% branches (35/35), 100% functions (20/20), 100% lines (37/37)** across `App.tsx`, `data.ts` and `theme.ts`. The entrypoint, declarations, setup and test files are excluded. Coverage does not measure visual quality, CSS, all browser behavior or completeness of requirements.

Tests exercise combined filtering, normalization, stable ordering/IDs, empty states, reset, theme reload behavior, malformed stored values, read/write failures, storage isolation, mobile toggle/Escape restoration, navigation closure, fictional-content boundaries and native project details.

## Production/browser findings

Eight tests exercised filters, empty reset, keyboard project details, persistence/reload, storage isolation, malformed preference preservation, blocked writes, skip-link focus, visible outlines, desktop anchors, reduced motion, and mobile Escape/navigation. At **375, 768 and 1440 pixels**, tests confirmed no horizontal document overflow, loaded repository-path SVG assets, no unexpected console/page/request failures, and **zero axe violations** under WCAG 2 A/AA and 2.1 A/AA tags in both light and dark themes (six scans). This is automated evidence, not a full WCAG conformance claim.

The initial browser run found a decorative rotated border overflowing mobile by 14 pixels and a wordmark accessible-name mismatch. Both were corrected. A test locator was also corrected to remain stable when the menu's accessible name changes from Menu to Close menu. The full final suite then passed.

Actual screenshots at all three widths and the desktop dark theme were captured and visually inspected. Their content is synthetic. Files: `docs/screenshots/portfolio-{375,768,1440}.png` and `portfolio-dark.png`.

## Actual production output

Final checked build: HTML **0.65 kB** (gzip **0.38 kB**); CSS **16.61 kB** (gzip **4.43 kB**); JavaScript **234.42 kB** (gzip **73.05 kB**). These are Vite's reported decimal sizes, not universal performance metrics. No Lighthouse score or speedup is claimed.

## Release boundary

This local record does not by itself verify remote ownership, a published SHA, GitHub Actions, HTTPS deployment, portfolio integration or index synchronization. The release owner records those checks after publication. No personal learning gates are complete.

## Verified release checkpoint

The public repository, tested application SHA, successful workflow and verified live demonstration are recorded in [the release checkpoint](release.md). Application status is **Implemented**; personal learning remains pending.
