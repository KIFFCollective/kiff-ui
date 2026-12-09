<script lang="ts">
  import { Section } from "@kiffcollective/ui";
  import SiteShell from "../client/SiteShell.svelte";

  const scales = ["neutral", "accent", "success", "warning", "danger", "info"];
  const steps = Array.from({ length: 12 }, (_, i) => i + 1);
  const textSizes = ["4xl", "3xl", "2xl", "xl", "lg", "md", "base", "sm", "xs"];
  const spaces = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
  const radii = ["sm", "md", "lg", "xl", "full"];
  const shadows = ["sm", "md", "lg"];
  const categorical = [1, 2, 3, 4, 5, 6];
  const sequential = [1, 2, 3, 4, 5, 6, 7];
  const themes = ["light", "dark"];
</script>

<SiteShell current="/tokens">
  <Section>
    <div class="kiff-container">
      <h1>Design tokens</h1>
      <p class="kiff-text-muted kiff-prose">
        Every value is a CSS custom property starting with <code>--kiff-</code>. Each colour step is one
        <code>light-dark()</code> declaration, so the panels below show the same variables in both themes.
      </p>

      <h2 style="margin-block:var(--kiff-space-6) var(--kiff-space-3)">Colour scales</h2>
      <div class="kiff-grid" style="--kiff-grid-min:min(100%,26rem)">
        {#each themes as theme (theme)}
          <div data-theme={theme} class="panel">
            <h3 class="panel-title">{theme === "light" ? "Light" : "Dark"}</h3>
            {#each scales as scale (scale)}
              <div role="group" aria-label="{scale} scale">
                <p class="scale-name">{scale}</p>
                <div class="swatches">
                  {#each steps as n (n)}
                    <span class="swatch" style="background:var(--kiff-{scale}-{n})" title="--kiff-{scale}-{n}"><span class="kiff-visually-hidden">{scale} {n}</span></span>
                  {/each}
                </div>
              </div>
            {/each}
            <p class="scale-name">Chart: categorical</p>
            <div class="swatches">
              {#each categorical as n (n)}<span class="swatch" style="background:var(--kiff-chart-{n})" title="--kiff-chart-{n}"></span>{/each}
            </div>
            <p class="scale-name">Chart: sequential</p>
            <div class="swatches">
              {#each sequential as n (n)}<span class="swatch" style="background:var(--kiff-chart-seq-{n})" title="--kiff-chart-seq-{n}"></span>{/each}
            </div>
          </div>
        {/each}
      </div>
      <p class="kiff-hint" style="margin-block-start:var(--kiff-space-2)">Steps run 1 to 12, left to right. 1 to 2 are backgrounds, 3 to 5 are component backgrounds, 6 to 8 are borders, 9 to 10 are solid colours, and 11 to 12 are text.</p>

      <h2 style="margin-block:var(--kiff-space-7) var(--kiff-space-3)">Type scale</h2>
      <p class="kiff-text-muted">Fluid: sizes grow smoothly between a 360px and a 1280px window. Resize the window to see it.</p>
      <div class="kiff-card">
        {#each textSizes as size (size)}
          <div class="type-row">
            <code>--kiff-text-{size}</code>
            <span style="font-size:var(--kiff-text-{size});line-height:1.2">Quick brown fox</span>
          </div>
        {/each}
      </div>

      <h2 style="margin-block:var(--kiff-space-7) var(--kiff-space-3)">Spacing</h2>
      <div class="kiff-card">
        {#each spaces as s (s)}
          <div class="type-row">
            <code>--kiff-space-{s}</code>
            <span class="bar" style="inline-size:var(--kiff-space-{s})"></span>
          </div>
        {/each}
      </div>

      <h2 style="margin-block:var(--kiff-space-7) var(--kiff-space-3)">Radii and shadows</h2>
      <div class="kiff-cluster" style="--kiff-cluster-gap:var(--kiff-space-5)">
        {#each radii as r (r)}
          <div class="chip" style="border-radius:var(--kiff-radius-{r})"><code>radius-{r}</code></div>
        {/each}
      </div>
      <div class="kiff-cluster" style="--kiff-cluster-gap:var(--kiff-space-5);margin-block-start:var(--kiff-space-5)">
        {#each shadows as s (s)}
          <div class="chip" style="box-shadow:var(--kiff-shadow-{s})"><code>shadow-{s}</code></div>
        {/each}
      </div>

      <h2 style="margin-block:var(--kiff-space-7) var(--kiff-space-3)">Breakpoints</h2>
      <p class="kiff-text-muted">CSS variables cannot be used in media or container queries, so these are documented values. Prefer container queries.</p>
      <table>
        <caption class="kiff-visually-hidden">Breakpoints</caption>
        <thead><tr><th scope="col">Name</th><th scope="col">Width</th></tr></thead>
        <tbody>
          <tr><th scope="row">sm</th><td>40rem (640px)</td></tr>
          <tr><th scope="row">md</th><td>48rem (768px)</td></tr>
          <tr><th scope="row">lg</th><td>64rem (1024px)</td></tr>
          <tr><th scope="row">xl</th><td>80rem (1280px)</td></tr>
        </tbody>
      </table>
    </div>
  </Section>
</SiteShell>

<style>
  .panel {
    padding: var(--kiff-space-4);
    background: var(--kiff-bg);
    color: var(--kiff-text);
    border: 1px solid var(--kiff-border);
    border-radius: var(--kiff-radius-lg);
  }
  .panel-title {
    font-size: var(--kiff-text-md);
    margin-block-end: var(--kiff-space-3);
  }
  .scale-name {
    margin: var(--kiff-space-3) 0 var(--kiff-space-1);
    font-size: var(--kiff-text-sm);
    font-weight: 500;
    text-transform: capitalize;
  }
  .swatches {
    display: grid;
    /* One row of 12 steps at any width, so a narrow phone never wraps two swatches onto a second row. */
    grid-auto-flow: column;
    grid-auto-columns: minmax(0, 1fr);
    gap: 2px;
  }
  .swatch {
    block-size: 2.25rem;
    border-radius: var(--kiff-radius-sm);
  }
  .type-row {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    gap: var(--kiff-space-1) var(--kiff-space-4);
  }
  .type-row code {
    flex: 0 0 10rem;
  }
  .bar {
    display: block;
    block-size: 0.75rem;
    background: var(--kiff-accent);
    border-radius: var(--kiff-radius-sm);
  }
  .chip {
    display: grid;
    place-items: center;
    inline-size: 7rem;
    block-size: 5rem;
    background: var(--kiff-surface);
    border: 1px solid var(--kiff-border);
  }
</style>
