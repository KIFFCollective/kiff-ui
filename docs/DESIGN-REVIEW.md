# Design review with Taste Skill

This page records a review of the demo site with Taste Skill (skill name `design-taste-frontend`, MIT licence). It lists what the tool found, what we fixed, what we waived and why, and what the tool could not check.

## How the review was run

- Tool: https://github.com/Leonxlnx/taste-skill, commit `952435f63acece7d2fcb4b4d3c1786c1c43603e0`, cloned to a scratch folder outside every repo. It was not installed as a skill, a plugin or a Stop hook. Its scripts were run directly with node.
- Checker: `skills/taste-skill/scripts/consistency.mjs`, run once per page against the built demo served by `vp preview` on `http://localhost:4173`. Options: `--page software`, default widths 1440, 1024, 820, 768 and 390, plus its own extra passes (sweep widths and a 320px pass).
- Pages: `/`, `/dashboard`, `/pricing`, `/components`, `/tokens`, `/charts`. Each was run in light and in dark mode, before and after the fixes.
- Theme: the checker has no theme option. A scratch copy of the script with one extra Chrome flag (`--blink-settings=preferredColorScheme=1` for light, `=0` for dark) was used. The original script was not edited. Browser: Microsoft Edge in headless mode.
- `gate.mjs` was not run. It is a finish gate for a page being built (it arms a marker, loops fixes and writes state into the project), so it does not fit a review of existing code. Its checks are the same `consistency.mjs` runs at 1440 and 390 plus a copy linter.
- Accessibility was also checked with `scripts/audit.mjs` (axe-core, 24 runs, no violations before or after), the table helper tests (35 pass), `pnpm contrast` (59 of 59 pairs pass) and `vp build`. No colour values were changed.

## Reading the numbers

The checker prints one verdict per rule (PASS, WARN or FAIL) and many findings per rule, one for each element and width. The table counts rules, taken from the `checks` table of each run. A rule is FAIL if it failed at any width. The finding counts are in the raw reports and are much larger, because one rule can fire dozens of times on one page.

Most FAIL rules come from the tool treating every page as a marketing landing page. Those are marked "not applicable" below. The kit is a design system, so we only acted on rules that describe a real problem for any page.

### Rule verdicts per page

Rules, not findings. Higher PASS is better.

| Page | Theme | Before PASS / WARN / FAIL | After PASS / WARN / FAIL |
| --- | --- | --- | --- |
| / | light | 120 / 11 / 14 | 122 / 12 / 11 |
| / | dark | 121 / 11 / 13 | 123 / 12 / 10 |
| /dashboard | light | 108 / 17 / 20 | 113 / 16 / 16 |
| /dashboard | dark | 109 / 16 / 20 | 114 / 15 / 16 |
| /pricing | light | 110 / 14 / 21 | 113 / 12 / 20 |
| /pricing | dark | 112 / 13 / 20 | 115 / 11 / 19 |
| /components | light | 113 / 15 / 17 | 114 / 14 / 17 |
| /components | dark | 115 / 14 / 16 | 116 / 13 / 16 |
| /tokens | light | 119 / 13 / 13 | 122 / 12 / 11 |
| /tokens | dark | 121 / 12 / 12 | 124 / 11 / 10 |
| /charts | light | 123 / 9 / 13 | 126 / 8 / 11 |
| /charts | dark | 125 / 8 / 12 | 128 / 7 / 10 |


## Findings, ranked

Rank is by how much the problem hurts a real page. "Fix" means changed in this branch. "Waive" means the tool is right in its own terms and we keep the current design. "N/A" means the rule is about marketing pages.

### Fixed

| # | What | Where | Rule | Screenshot |
| --- | --- | --- | --- | --- |
| 1 | Navbar brand link was a 31px tall tap target, 7px from the next control, at 390 and 320 | Every page, top bar | `tap-size` | `390-01-tap-size`, `narrow-320-01-tap-size` |
| 2 | Four stat cards broke into three plus one orphan between 768 and 1024. The same happened to the four sparkline cards on `/charts` | `/dashboard`, `/charts` | `row-gap` | `820-04-row-gap` |
| 3 | The 12 colour steps wrapped into 10 plus 2 swatches on a phone | `/tokens` | `row-gap` | `390-03-row-gap` |
| 4 | The table caption sat inside the sideways scroll area and was cut off at 390 | `/dashboard`, `/pricing` data table | `cut-text` | `390-12-cut-text` |
| 5 | Pagination wrapped Previous and Next onto their own rows at 390 and left the numbers off the page margin | `/dashboard`, `/pricing` | `off-grid` | `390-16-off-grid` |
| 6 | The dashboard menu button had no `aria-expanded` | `/dashboard` at 820 | `menu-toggle` | `820-07-menu-toggle` |
| 7 | The home hero ended 247px above the fold and the next section showed on the first screen. It also held no visual | `/` | `hero-screen`, `hero-fill`, `empty-area` | `1440-01-hero-fill`, `1440-04-empty-area` |
| 8 | No page description in the head | Every page | `page-meta` | none (head only) |
| 9 | Breadcrumb links were 36x17px tap targets on a phone (found once the brand link was fixed) | `/dashboard`, `/components` | `tap-size` | `390-` crops in the first after run |
| 10 | Sortable table headers were 32px tall tap targets on a phone | `/dashboard`, `/components`, `/pricing` | `tap-size` | `390-` crops in the second after run |

What changed:

- `Navbar` brand link has `min-block-size: var(--kiff-touch)`.
- New `.kiff-grid--quad` utility, and `.kiff-stat-grid` with exactly four children, give 4, then 2 by 2, then 1 column. They follow the width of the nearest container, so `.kiff-container` and the dashboard main are now inline-size containers.
- `.kiff-datatable__scroll` is an inline-size container and the caption is sticky at the start edge, limited to the visible width.
- Pagination: on screens under 30rem, Previous and Next show only their arrows. The words stay available to screen readers.
- `DashboardLayout` menu button sets `aria-haspopup="dialog"` and `aria-expanded`.
- `Hero` has two new optional props: `fill` (the hero fills the first screen under the navbar) and `visual` (a snippet shown under the actions). The home page uses both, with a preview made of real `StatCard` and `Badge` parts. The preview is `aria-hidden` and `inert`.
- Demo head: a description and `theme-color` meta tag.
- Breadcrumb links and sortable table headers grow to 44px on screens under 40rem or on touch screens.

### Waived, with a reason

| What | Rule | Reason |
| --- | --- | --- |
| Hero ends below the fold on phones with a tall text block | `hero-screen` at 390 | `fill` sets a minimum, so on a short phone the content decides the height. We do not cut content to hit a number. |
| Pages other than home report a hero | `hero-screen`, `hero-fill` | The checker takes the first section as the hero. Inner pages open with a page header on purpose. |
| Stat figure larger than the h1 | `heading-scale` | A big KPI number is the point of a stat card. |
| Combobox input "shows no change on focus" | `focus-visible` | The input itself has no outline by design. The wrapper shows the focus ring through `:focus-within`. |
| Checkbox button "has no accessible name" | `a11y-name` | The name comes from `<label for>`. axe passes. The checker does not follow `for` to a button. |
| Sidebar link "1.11:1 against its ground" | `button-contrast` | It is a text link with no fill. Text contrast is covered by `pnpm contrast`. |
| Sidebar label "off centre" | `label-centre` | Navigation links are start aligned on purpose. |
| Dashboard nav wider than its content | `nav` | The app shell uses a full width bar over a sidebar layout. |
| Placeholder wording and `#` links on pricing | `placeholder`, `links`, `run-on` | The demo says plainly that prices are placeholders. |
| Two buttons with different heights | `button-styles` | A large hero button and a normal button are two sizes of one component. |
| Checkbox boxes 20px wide at 320 | `tap-size` | The label next to the box is part of the click target and is 44px tall. |
| Search form has no `role="status"` | `form-fields` | It is a GET form that reloads the page. |
| Stat card touches the top of its grid, gaps of 24px against a median of 47px | `flush`, `section-gaps` | The cards are inside a grid and the gap is the space scale. Keeping one scale matters more than matching a median. |
| Sidebar held on screen while scrolling | `pinned` | Intended sticky sidebar. |

### Not applicable: the kit is not a marketing site

These rules assume a product or place landing page. We keep the current design.

- `no-visual`, `text-only`, `card-visual`, `section-air`: the feature section uses icons and the closing section is a call to action by design.
- `section-height`, `one-section`, `one-heading`, `section-tile`, `one-screen`: every section one screen or two. The demo is a reference with short sections.
- `copy-headline`, `copy-headings`, `copy-buttons`, `copy-actions`, `copy-fact`, `copy-length`, `moment-none`, `sample-label`, `share-meta`, `photo-credit`: copy and marketing rules. The demo copy is deliberately plain and says the numbers are samples.
- `cta`: inner pages end without a button.
- `container-edges`, `row-lines`, `split-pair`: the footer and navbar use their own grid. Moving them onto the tool's "one pair of lines" would be a restyle.
- `same-action`: the component page shows variants side by side.

## What the tool got wrong or could not check

- It reads one page at a time as a marketing page, so most FAIL counts do not describe the kit.
- Theme: no way to choose light or dark. We needed a patched copy. The Chrome flag values are reversed from what the name suggests on this machine (1 is light, 0 is dark). Before using a flag, confirm with a screenshot.
- The first runs used the operating system theme, which was dark, so a run labelled light was dark. This was found by looking at the crops and the runs were redone.
- `a11y-name` and `focus-visible` are false for Bits UI parts (see waived).
- Remaining WARN or FAIL rules on the inner pages are listed in the waived and not applicable sections. The pricing table still reports `cut-text` at 390 for its compare table header, which scrolls sideways inside its own region by design.
- It does not test without JavaScript, keyboard flows inside dialogs, menus and comboboxes, screen reader output, or colour contrast against our WCAG pairs (`pnpm contrast` does that).
- It does not see the table sorting and paging states after a click, only the first load.
- One run takes about three minutes per page and theme. Running several at once on one machine works.
- Raw output sits in a scratch folder and is not committed. The commit holds only this page and a few small screenshots.

## Screenshots

Before and after, in `docs/screenshots/taste-review/`:

| Page | Before | After |
| --- | --- | --- |
| Home, light, 1280 | `before-home-light-desktop.png` | `after-home-light-desktop.png` |
| Home, dark, 1280 | `before-home-dark-desktop.png` | `after-home-dark-desktop.png` |
| Home, light, 390 | `before-home-light-mobile.png` | `after-home-light-mobile.png` |
| Home, dark, 390 | `before-home-dark-mobile.png` | `after-home-dark-mobile.png` |
| Dashboard, light, 390 | `before-dashboard-light-mobile.png` | `after-dashboard-light-mobile.png` |
| Tokens, light, 390 | `before-tokens-light-mobile.png` | `after-tokens-light-mobile.png` |
| Charts, light, 1280 | `before-charts-light-desktop.png` | `after-charts-light-desktop.png` |


## Open questions

- Should `Hero` `fill` become the default for landing pages in apps, or stay opt in? We kept it opt in.
- Should the data table caption be visually hidden instead of sticky? It reads the same to screen readers.
- Do we want the 44px minimum on every control, or only on narrow and touch screens as now? The checker asks for it at every width on phones.
- Taste Skill ships its own copy rules. We did not adopt any of them. Say if you want a version of the copy linter run on the demo text.
