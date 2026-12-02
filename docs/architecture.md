# Architecture

## Boundaries and data flow

`main.tsx` mounts the application in React Strict Mode. `App.tsx` owns transient menu/search/category state and theme selection. `data.ts` holds typed, readonly fictional project records and a pure combined-filter function. `theme.ts` contains the only persistence boundary. `tokens.css` supplies semantic colors; `styles.css` builds responsive Grid/Flexbox sections with fluid type. `public/images/` contains three authored SVG illustrations.

Search/category controls feed `filterProjects`, which derives visible records in their original deterministic order. No state contains duplicated filtered records. Category and normalized text predicates are combined. The search covers titles, descriptions, category names and technology labels. A live result-count status and visible reset action explain zero results.

## Theme storage contract

Only `project100:021:theme:v1` is read or written. Values are exactly `light` or `dark`. An absent value falls back to the operating-system preference, or light when matchMedia is unavailable. Invalid stored data is reported and retained until the user explicitly chooses a theme. Read failures use light with a visible message. Write failures leave the previous stored data intact and apply the user's selection in memory for the current visit.

No effect writes storage on initial mount, so malformed data is not silently replaced. No other project's storage is enumerated or modified. This MVP does not synchronize theme updates between open tabs.

## Accessibility and navigation

The document has a language, one main landmark, a skip link, labelled sections and a named navigation landmark. The mobile menu uses `aria-expanded`/`aria-controls`. Escape closes it and returns focus to the toggle; choosing a navigation link closes it. The navigation is an inline disclosure, not a modal, so it does not trap focus. The document key listener is cleaned up when its effect is replaced or the component unmounts.

Projects use native details/summary for keyboard expansion. Theme controls expose the action in their accessible name. Search has a programmatic label; category buttons report their pressed state. Decorative hero art is hidden from assistive technology. Every meaningful project illustration has descriptive alternative text. System font stacks avoid remote loading. Reduced-motion disables smooth scrolling and animations.

## Design decisions

- A dark ink/coral visual identity and an editorial hero establish a distinct fictional template without copying Project 000.
- Native anchors and details keep navigation static-host compatible and reserve modal focus management for independent practice.
- Local SVG illustration assets provide a consistent visual language and reproducible asset loading. Their descriptions clearly identify concepts rather than shipped products.
- React local state is sufficient for this scope; no router or global state library is needed.
- Strict TypeScript protects static contracts; persisted values receive runtime checks.
- GitHub Pages base paths are explicit, including image URLs through `import.meta.env.BASE_URL`.

## Limitations

The template does not implement a contact service, backend, résumé download, real employment history, or real projects behind its illustrated examples. It does not claim full WCAG conformance from automated scans. Chromium checks are the tested browser scope; additional browsers and assistive technologies remain useful follow-up validation. A first visit can briefly show the default document palette before React applies a stored theme. No cross-tab theme synchronization is advertised.
