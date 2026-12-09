# kiff-ui

A shared UI kit for KIFF apps: plain CSS in layers, Svelte 5 components built on [Bits UI](https://bits-ui.com), a few page layouts, and a server-driven data table. It is an experiment in keeping KIFF apps looking and behaving the same.

Live demo: https://ui.kiff.website (deployed with `pnpm run deploy:demo`).

[![The KIFF UI home page in light mode, with a headline, two buttons and three stat cards.](docs/readme/hero-light.png)](https://ui.kiff.website)

Status: phase 1 (CSS, layouts, data table, demo). Not published to npm yet.

## What it looks like

The dashboard layout in dark mode. It has a sidebar, stat cards and charts.

![The dashboard page in dark mode, with a sidebar, four stat cards and two charts.](docs/readme/dashboard-dark.png)

The chart components in light mode. Each chart has a data table under it.

![The charts page in light mode, with a line chart and a stacked area chart.](docs/readme/charts-light.png)

The same pages on a phone. The dashboard sidebar becomes a menu.

![Two phone screens side by side. On the left is the home page. On the right is the dashboard with its menu open.](docs/readme/phone.png)

## What is in this repo

| Path | What it is |
| --- | --- |
| `packages/ui` | The kit, `@kiffcollective/ui`. CSS files and Svelte components. It ships as source, so there is no build step. |
| `apps/demo` | A Void + Svelte demo site that shows every layout and component. |
| `docs/` | `DECISIONS.md`, `ROADMAP.md`, `CONTRAST.md` (generated), screenshots and the audit report. |

## Run the demo

Needs Node 24.22+ or 26.12+ and pnpm 12.

```sh
pnpm install
pnpm --filter @kiffcollective/ui-demo build
pnpm --filter @kiffcollective/ui-demo preview   # http://localhost:4173
pnpm test                                        # unit tests for the table helpers
pnpm contrast                                    # colour contrast report
```

`vp dev` may fail on a known Void environment-key bug, so build and preview is the reliable way. The pages work with JavaScript turned off.

## Deploy the demo

The demo runs on Cloudflare Workers. It needs no database, secrets or sign-in.

```sh
pnpm --filter @kiffcollective/ui-demo exec void connect --platform cloudflare   # once, signs in
pnpm run deploy:demo                                                              # builds and deploys the demo
```

You need your own Cloudflare account. If you have more than one, set `CLOUDFLARE_ACCOUNT_ID` to the one you want for that command. The Worker name is `kiff-ui-demo` in `apps/demo/void.config.ts`. It is served on the custom domain `ui.kiff.website`, set in `routes` in the same file, and the workers.dev address is turned off. Use your own domain, or set `workers_dev: true` and no routes. A new custom domain needs its DNS record to exist before Void's ready check passes, so attach it once with `wrangler triggers deploy` and a small config that holds the Worker name and the route. Void writes `apps/demo/void.lock.json`, which holds your account id, so it is git-ignored.

## Adopt the kit in an app

The app is a Void + Svelte 5 app, such as one made with Pancakes.

1. Add the package. In this workspace it is `"@kiffcollective/ui": "workspace:*"`. Also add `@lucide/svelte` if you use icons yourself.
2. Import the stylesheet once, in the root layout (`pages/layout.svelte`):
   ```svelte
   <script>
     import "@kiffcollective/ui/css";
     import { Toaster } from "@kiffcollective/ui";
   </script>
   {@render children()}
   <Toaster />
   ```
3. Stop flash on load, in `void.config.ts`:
   ```ts
   import { themeInitScript } from "@kiffcollective/ui/theme";
   export default defineConfig({
     head: { script: [{ innerHTML: themeInitScript }], meta: [{ name: "color-scheme", content: "light dark" }] },
   });
   ```
4. Use the components: `import { Navbar, Button, DataTable } from "@kiffcollective/ui"`. See `apps/demo/pages` for each layout in use.
5. For the data table, call `parseTableQuery` and `applyTableQuery` (or build SQL from the same query) in the page loader. Import them from `@kiffcollective/ui/query`, which has no Svelte in it, so any server code can use it.

### Theming

- The page follows the system light or dark setting. `<html data-theme="light">` or `"dark"` forces one. `ThemeToggle` does this and remembers the choice.
- Everything reads CSS variables that start with `--kiff-`. To change the brand colour, edit the accent hue in `packages/ui/scripts/generate-colors.mjs`, run `pnpm colors`, then `pnpm contrast`. How the colours are made and how to tweak them: `docs/COLOURS.md`.
- Layers, in order: `reset, tokens, base, components, utilities`. Your own unlayered CSS beats all of them.

## Licence

AGPL-3.0-or-later. See `LICENSE`.
