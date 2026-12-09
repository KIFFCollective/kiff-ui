# Roadmap

## Phase 1 (done): foundations
CSS layers and tokens, layouts, form blocks, data table, demo site, contrast and axe checks.

## Phase 2: charts
- Choose a chart approach. Likely candidates: hand-written SVG for simple charts, or one small library. Decide with Operator before adding a dependency.
- Charts read `--kiff-chart-*` tokens, so they follow the theme.
- Fill the two placeholder cards on `/dashboard`. Add a table view or text summary beside every chart for accessibility.
- Pattern or marker differences so colour is never the only signal.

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
