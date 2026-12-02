# Learning guide

All personal learning gates are **pending**. These exercises are invitations, not claims of completed study.

## Read in this order

1. `src/data.ts`: typed records and a pure combined filter.
2. `src/theme.ts`: a small runtime-validation and browser-storage boundary.
3. `src/App.tsx`: state, events, derived views, effects and cleanup.
4. `src/tokens.css` and `src/styles.css`: semantic tokens, Grid/Flexbox and breakpoints.
5. `src/*.test.*` and `e2e/portfolio.spec.ts`: contrast isolated component behavior with production-browser verification.
6. `vite.config.ts`, `playwright.config.ts` and `.github/workflows/deploy.yml`: static base paths and release gating.

## Prediction exercises

- Select Data tools, then search for React. Predict the result count before interacting.
- Put an invalid value under the theme key and reload. Which value remains stored? When can it change?
- Open the mobile navigation and press Escape. Predict the focused element and expanded state.
- Disable storage writes, then change theme. Predict the current appearance versus the next reload.
- Open the site beneath its repository path. Explain why a root-absolute image URL would fail.

## Debugging exercises

Use a disposable branch and synthetic values. Restore experiments before publication.

- Change a concept image filename and diagnose the failure using the network panel and production asset test.
- Remove the category predicate and identify which test detects the incorrect combined filter.
- Temporarily remove `aria-expanded`; inspect how the toggle is described in the accessibility tree.
- Change a theme token and rerun light/dark automated checks. Explain why a clean scan still does not prove complete accessibility.

## Interview questions

- Why derive visible records rather than store them as additional state?
- What does TypeScript guarantee, and what still needs runtime validation?
- Why should a mobile disclosure not automatically behave as a modal dialog?
- What are the benefits and limitations of native details/summary?
- Why are GitHub Pages project-specific storage keys necessary?
- How do component tests differ from browser tests against a production build?
- How would you prevent a theme flash without trusting arbitrary stored strings?

## Reserved independent challenge — not implemented

Add an accessible project-detail dialog with focus trapping, Escape dismissal and focus restoration. Preserve the currently working project filters. Decide which control opens the dialog, how it is labelled, where initial focus goes, how scrolling behaves, and what happens if the opener disappears after filtering. Add focused tests for forward/backward tab traversal, Escape, focus restoration and screen-reader naming.

Do not mark this challenge complete until you independently implement it and review the behavior. Documentation review, personal walkthrough and independent change flags remain false.
