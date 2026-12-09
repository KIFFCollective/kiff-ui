# Roadmap

## Phase 1 (done): foundations
CSS layers and tokens, layouts, form blocks, data table, demo site, contrast and axe checks.

## Phase 2 (done): charts
TanStack Charts, wrapped in `@kiffcollective/ui/charts`: LineChart, AreaChart, BarChart, DonutChart, Sparkline. Server-drawn SVG, kit colour tokens, a data table under each chart, line dashes per series, `/charts` demo and real charts on `/dashboard`. See `docs/CHARTS-TANSTACK.md`.
- Still open: marker shapes per series, a donut centre label, a sequential-colour chart (heatmap) using `--kiff-chart-seq-*`.

## Phase 3: adoption
- Postarella: replace its plain page styles with `@kiffcollective/ui/css`, then Navbar, Field and Button. Keep its existing tests green.
- Bouncer: dashboard layout and data table for its admin pages.
- Publish `@kiffcollective/ui` from CI under the KIFF npm scope, with built `dist/` and `publishConfig`, once two apps use it.
- A shared Bouncer sign-in view could reuse Field, Input and Alert.

## Smaller items
- Client-side navigation for table links (a link-component prop).
- Stacked-card table layout under 600px as an option.
- Lighter client JS: split Bits UI so landing pages do not load dialog code.
- Visual regression tests from the screenshot script.
- A `vp check` story for `.svelte` files (it does not see them), such as `svelte-check` once approved.
