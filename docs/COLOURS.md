# Colours

This page explains how the colours in kiff-ui are made, and how to change them later. You do not need to read it to use the kit. Read it when you want to tweak the look.

## The short version

All colours come from one script, `packages/ui/scripts/generate-colors.mjs`. It writes `packages/ui/src/css/tokens-colors.css`. That file is committed, so apps never run the script. To change the colours:

1. Edit the numbers at the top of `generate-colors.mjs`.
2. Run `pnpm colors` from the repository root. This rewrites `tokens-colors.css` and nothing else.
3. Run `pnpm contrast`. This checks the colours we use against the WCAG 2 contrast rules and rewrites `docs/CONTRAST.md`. It exits with an error if any pair fails. It rewrites the report even when pairs fail.
4. Look at the result on the demo site, on the Tokens page, in both light and dark mode.
5. Commit the script, `tokens-colors.css` and `docs/CONTRAST.md` together.

Never edit `tokens-colors.css` by hand. The next `pnpm colors` run will overwrite your change.

On a clean checkout, `pnpm colors` changes no files and `pnpm contrast` prints `59/59 pairs pass`. If you see a difference before you have edited anything, something is out of date.

## What the script makes

Six colour scales, each with 12 steps:

| Scale | Used for | Hue (OKLCH angle) |
| --- | --- | --- |
| `neutral` | Page background, cards, text, borders | 265 |
| `accent` | Links, primary buttons, focus ring, selected items | 280 |
| `success` | Good news, "active" badges | 152 |
| `warning` | Careful, "paused" badges | 80 |
| `danger` | Errors, "failing" badges, destructive buttons | 25 |
| `info` | Neutral notices | 235 |

Each step becomes one CSS variable, for example `--kiff-accent-9`. Every variable is a single `light-dark(light value, dark value)` declaration, so one rule covers both themes. There is no separate set of dark rules. The variables are declared on `:root` and on every `[data-theme]` element, so a part of a page forced to one theme gets the right values.

Each scale also has `--kiff-<scale>-on-solid`. This is the text colour to put on step 9 and step 10. It is either white (`oklch(1 0 0)`) or near black (`oklch(0.18 0.01 265)`).

The script also makes the chart colours: `--kiff-chart-1` to `--kiff-chart-6` for categories, and `--kiff-chart-seq-1` to `--kiff-chart-seq-7` for values that run from low to high.

### What the 12 steps mean

The meanings follow the idea used by Radix Colors. We make our own values and use no Radix code.

| Steps | Use |
| --- | --- |
| 1, 2 | Page background and subtle background |
| 3, 4, 5 | Component background: normal, hover, pressed |
| 6, 7, 8 | Borders: subtle, normal, strong |
| 9, 10 | Solid colour: normal, hover (buttons, badges, focus ring, form control borders) |
| 11 | Text with lower contrast (muted text, links) |
| 12 | Text with high contrast |

Step 10 is the step 9 lightness minus 0.04, so it is a little darker. The one exception is a dark theme solid that uses black text. There, step 10 is plus 0.04, so it is a little lighter.

If you use the right step for the job, your colours work in both themes without more thought.

### Which steps the CSS really uses

Components do not read the raw steps for the main surfaces. They read named variables in `packages/ui/src/css/tokens.css`, which point at the steps:

| Variable | Light theme | Dark theme |
| --- | --- | --- |
| `--kiff-bg` (page) | `neutral-2` | `neutral-1` |
| `--kiff-surface` (cards, inputs) | `neutral-1` | `neutral-2` |
| `--kiff-surface-raised` (menus, dialogs) | `neutral-1` | `neutral-3` |
| `--kiff-surface-hover`, `--kiff-surface-active` | `neutral-3`, `neutral-4` | same steps |
| `--kiff-text`, `--kiff-text-muted` | `neutral-12`, `neutral-11` | same steps |
| `--kiff-link`, `--kiff-link-hover` | `accent-11`, `accent-12` | same steps |
| `--kiff-border` (cards, dividers) | `neutral-6` | same step |
| `--kiff-border-strong` | `neutral-8` | same step |
| `--kiff-control-border` (form controls) | `neutral-9` | same step |
| `--kiff-accent`, `--kiff-accent-hover` | `accent-9`, `accent-10` | same steps |
| `--kiff-accent-soft`, `--kiff-accent-soft-hover` | `accent-3`, `accent-4` | same steps |
| `--kiff-focus-color` | `accent-9` | same step |

So a card is a lighter surface on a slightly darker page in the light theme. In the dark theme it is the other way round, and the card is the lighter one. Status badges and alerts use steps 3 (background), 7 (border), 11 and 12 (text) of their scale.

If you want to change which step a part of the kit uses, change the variable in `tokens.css`. That file is hand written, unlike `tokens-colors.css`.

## The numbers you can change

All of these are at the top of `generate-colors.mjs`.

**`SCALES`** has one entry per scale:

- `hue` is the OKLCH hue angle, from 0 to 360. Changing it changes the colour family. Try 250 for a bluer accent or 310 for a pinker one.
- `chroma` is how strong the colour is at step 9. Higher is more vivid. Neutral is 0.02, so it is almost grey with a slight tint. Accent is 0.2.
- `solid` is `[light, dark]`, the lightness of step 9 in each theme. Lower is darker.
- `onSolid` is `[light, dark]`, the text colour on steps 9 and 10, either `"white"` or `"black"`. Change it if step 9 becomes too light or too dark for its current text colour.

The current values are:

| Scale | chroma | solid (light, dark) | onSolid (light, dark) |
| --- | --- | --- | --- |
| `neutral` | 0.02 | 0.55, 0.52 | white, white |
| `accent` | 0.2 | 0.5, 0.55 | white, white |
| `success` | 0.15 | 0.5, 0.65 | white, black |
| `warning` | 0.16 | 0.82, 0.82 | black, black |
| `danger` | 0.21 | 0.52, 0.56 | white, white |
| `info` | 0.14 | 0.5, 0.66 | white, black |

**`LIGHT_L` and `DARK_L`** are lists of eight numbers. They set the lightness (OKLCH "L", from 0 to 1) of steps 1 to 8 in the light and dark theme. **`LIGHT_L_TEXT` and `DARK_L_TEXT`** are lists of two numbers for steps 11 and 12. All of these are shared by every scale. Steps 9 and 10 are set per scale in `SCALES`. Current values:

| List | Values |
| --- | --- |
| `LIGHT_L` | 0.993, 0.975, 0.95, 0.925, 0.895, 0.86, 0.815, 0.75 |
| `LIGHT_L_TEXT` | 0.48, 0.3 |
| `DARK_L` | 0.17, 0.2, 0.245, 0.28, 0.315, 0.355, 0.41, 0.49 |
| `DARK_L_TEXT` | 0.8, 0.94 |

**`CHROMA_MIX`** is a list of 12 numbers, one per step. Each is the share of the scale's `chroma` that the step gets. The current values are 0.04, 0.08, 0.16, 0.24, 0.32, 0.4, 0.52, 0.72, 1, 1, 0.85 and 0.35. So step 1 gets 4 percent, steps 9 and 10 get all of it, and step 12 is nearly grey again. Raise the early values for more tinted backgrounds.

**`CHART`** holds the six categorical chart colours for each theme, as hex values. They follow the Okabe and Ito colour-blind-safe set, adjusted per theme so each colour keeps 3:1 contrast against the card. They are the only colours not made from the scales, so they will not follow a change to the accent. The order is the same in light and dark, so a series keeps its colour family.

The seven sequential chart colours use the accent hue, so they follow `SCALES.accent.hue` automatically. Their lightness runs from 0.93 to 0.36 in the light theme and from 0.30 to 0.88 in the dark theme. Their strength runs from 35 percent to 100 percent of a chroma of 0.2. These numbers are written inside the script, in the `ramp` helper near the end, not at the top. The sequential colours are not part of the contrast report.

The chart components read the six categorical colours through `packages/ui/src/css/components/chart.css`, which maps `--kiff-chart-1` to `--kiff-chart-6` onto the chart library's own variables. Nothing reads the sequential colours yet except the Tokens page.

## Why OKLCH

OKLCH describes a colour as lightness, chroma (strength) and hue. Two colours with the same lightness look about equally light to people, whatever their hue. That makes it easy to build scales that feel even and to predict contrast. The helper file `packages/ui/scripts/color.mjs` converts OKLCH to sRGB and does the WCAG maths. It has no dependencies.

Some strong OKLCH colours cannot be shown on a normal screen. The script lowers the chroma of each colour until it fits in sRGB (`fitChroma`), so browsers never have to guess. This is why a very high `chroma` may look no stronger than a medium one. It has hit the limit for that hue and lightness.

## The contrast checker

`pnpm contrast` runs `packages/ui/scripts/check-contrast.mjs`. It reads `tokens-colors.css`, checks 59 pairs in both themes, and writes `docs/CONTRAST.md`.

- Text pairs need a ratio of at least 4.5:1. These are body and muted text on `neutral-1`, `neutral-2` and `neutral-3`; the step 11 text of each status scale and accent on `neutral-1`, `neutral-2`, its own step 2 and its own step 3; step 12 text on step 3; and the on-solid text on steps 9 and 10 of all six scales.
- Control borders (`neutral-9`), the focus ring (`accent-9`) and the six categorical chart colours need at least 3:1, each on `neutral-1` and `neutral-2`.

A pair passes only if it passes in both themes.

### When a pair fails

The command prints one line for each failing pair, then a total, then exits with an error. This is real output:

```
FAIL Text on accent solid (step 9): light 3.88, dark 5.21 (needs 4.5)
58/59 pairs pass
```

The numbers are the ratios for the light and dark theme. The failing pair is also marked `**NO**` in `docs/CONTRAST.md`. pnpm adds a few lines of its own error text after a failure, which you can ignore.

The fix depends on the pair:

- Text on a solid colour fails: change that scale's `onSolid` (white or black) for the failing theme, or move its `solid` lightness. White text needs a darker step 9. Black text needs a lighter one.
- A step 11 or 12 text pair fails: change `LIGHT_L_TEXT` or `DARK_L_TEXT`, which move all scales together.
- Body or muted text fails: change the same text lists, or the background lists `LIGHT_L` and `DARK_L`.
- The control border or focus ring fails: these are step 9 of `neutral` and `accent`, so change `solid` for those two scales in the failing theme. If you lighten one, check its `onSolid` text again.
- A chart colour fails: change its hex value in `CHART` for the failing theme.

The checker uses the WCAG 2 formula, which is what most laws and audits ask for. It is known to be rough for some dark colours. A pass means the colours meet the rule, and you should still look at the pages yourself.

## Recipes

**Make the accent a different colour.** Change `SCALES.accent.hue`. Run `pnpm colors`, then `pnpm contrast`. Lightness drives contrast, not hue, so most hues pass at the current `solid` values. In a test, hues 250 and 100 both gave 59 of 59. Still look at the Tokens page, because a very light hue such as yellow can look washed out with white text.

**Make the whole kit a little warmer or cooler.** Change `SCALES.neutral.hue`. Raise `SCALES.neutral.chroma` (for example to 0.03) for a stronger tint. In a test, hue 60 with chroma 0.03 gave 59 of 59.

**Make dark mode less dark.** Raise the values in `DARK_L`. Adding 0.03 to each value still passes (59 of 59). Adding 0.10 fails four pairs, as shown in the worked example below, because the lighter page makes the control border and focus ring too faint. Also raise `DARK_L_TEXT` if text starts to look dim.

**Make cards stand out more from the page.** A card is `neutral-1` on a `neutral-2` page in the light theme, and `neutral-2` on a `neutral-1` page in the dark theme. Widen the gap between the first two numbers of `LIGHT_L` and of `DARK_L`. You can also make card borders stronger by pointing `--kiff-border` at `neutral-7` in `tokens.css`.

**Add a new scale.** Add an entry to `SCALES` and run `pnpm colors`. The script then writes all 12 steps and the on-solid variable for it. Two more edits are needed:

- In `check-contrast.mjs` there are two lists of scale names. The first loop (`for (const s of ["accent", "success", "warning", "danger", "info"])`) checks step 11 and 12 text. The second loop (`for (const s of ["neutral", "accent", ...])`) checks text on solid colours. Add the new name to both, or its pairs are never checked. The pair count will go up.
- Add the styles that use it in `packages/ui/src/css`, and add the name to the `scales` list at the top of `apps/demo/pages/tokens.svelte` so the Tokens page shows it.

**Change a chart colour.** Edit the hex in `CHART`, for both themes. Keep the slot order the same so existing charts keep their meaning.

## Worked example

This was run on a clean checkout and then reverted.

Start: `pnpm colors` changes no files, and `pnpm contrast` prints `59/59 pairs pass`.

Change the accent hue from 280 to 250 and run both commands. The result is `59/59 pairs pass`. `git diff` shows changes in only three files: the script, `tokens-colors.css` and `docs/CONTRAST.md`. The accent rows in the report move slightly, for example the step 11 text on `neutral-1` goes from 6.81 to 6.42 in the light theme.

Raise the light accent `solid` from 0.5 to 0.62 so step 9 is lighter. The result is one failure:

```
FAIL Text on accent solid (step 9): light 3.88, dark 5.21 (needs 4.5)
58/59 pairs pass
```

White text on that lighter blue is too faint. Setting `onSolid` for light to `"black"` is the fix.

Raise every `DARK_L` value by 0.10 (to 0.27, 0.30, 0.345, 0.38, 0.415, 0.455, 0.51, 0.59). The result is four failures:

```
FAIL Control border (neutral-9) on neutral-1: light 4.76, dark 2.73 (needs 3)
FAIL Focus ring (accent-9) on neutral-1: light 6.35, dark 2.89 (needs 3)
FAIL Control border (neutral-9) on neutral-2: light 4.52, dark 2.47 (needs 3)
FAIL Focus ring (accent-9) on neutral-2: light 6.03, dark 2.62 (needs 3)
55/59 pairs pass
```

The page background got lighter, so the dark step 9 colours no longer stand out from it. Lighten them by raising the dark `solid` value of `neutral` from 0.52 to 0.62 and of `accent` from 0.55 to 0.66. That fixes the four, but now white text on those solids fails:

```
FAIL Text on neutral solid (step 9): light 4.86, dark 3.64 (needs 4.5)
FAIL Text on neutral solid hover (step 10): light 5.75, dark 4.29 (needs 4.5)
FAIL Text on accent solid (step 9): light 6.48, dark 3.27 (needs 4.5)
FAIL Text on accent solid hover (step 10): light 7.74, dark 3.88 (needs 4.5)
55/59 pairs pass
```

Also set the dark `onSolid` of both scales to `"black"`, and the result is `59/59 pairs pass`. This shows the usual pattern: one change often needs a second change next to it, and the checker tells you which.

## Where colours are used

- The CSS files in `packages/ui/src/css` read the `--kiff-*` variables. A search of the CSS, Svelte and TypeScript files for hex values, `oklch(`, `rgb(`, `hsl(` and the words white and black found none. The overlay colour in `tokens.css` is built with `color-mix` from `neutral-12`.
- Raw colour values live in these places only: `generate-colors.mjs` (the scales, the `CHART` hex values and the two on-solid colours), and `tokens-colors.css`, which is generated from it. `check-contrast.mjs` reads the generated file. `docs/CONTRAST.md` only quotes ratios. This was checked by search, so a value written in an unusual form could still be missed.
- The demo site's Tokens page (`/tokens`) shows every scale, the chart colours and both themes. It is the quickest way to see a change. Its list of scales is hard coded in `apps/demo/pages/tokens.svelte`.
- The chart components in `packages/ui/src/charts` use `--kiff-chart-*` through `chart.css`, so charts follow the theme. New chart code should do the same and not write colours directly.
- Apps that use the kit get the colours by importing the kit's CSS. They can override a variable in their own CSS, for example `:root { --kiff-accent-9: ... }`, but then they are responsible for checking its contrast.
