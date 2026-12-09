<script lang="ts">
  import { Card, Section } from "@kiffcollective/ui";
  import { AreaChart, BarChart, DonutChart, LineChart, Sparkline } from "@kiffcollective/ui/charts";
  import SiteShell from "../client/SiteShell.svelte";
  import type { Props } from "./charts.server.ts";

  let { requests, statuses, traffic, revenue, regions, sparks }: Props = $props();
  const k = (v: number) => `${v.toLocaleString("en-GB")}k`;
  const gbp = (v: number) => `£${v.toLocaleString("en-GB")}k`;
  const sparkLabels = ["Requests, rising", "Latency, falling", "Signups, rising fast", "Errors, flat"];
</script>

<SiteShell current="/charts">
  <Section>
    <div class="kiff-container">
      <h1>Charts</h1>
      <p class="kiff-text-muted kiff-prose">
        Five chart components with one small set of props: <code>data</code>, <code>x</code>, <code>y</code>, <code>series</code>, <code>label</code>. Colours come from
        <code>--kiff-chart-1..6</code>, so dark mode needs no extra code. Each chart is drawn on the server and has a data table under it. The numbers are made up.
      </p>

      <div class="kiff-grid" style="--kiff-grid-min:min(100%,28rem);margin-block-start:var(--kiff-space-6)">
        <Card title="Line: requests per day" description="Thousands, last 30 days" level={2}>
          <LineChart data={requests} x="day" y={["total", "cached"]} label="Requests per day over 30 days, total and cached" xLabel="Day" yLabel="Requests (thousands)" formatY={k} />
        </Card>
        <Card title="Area: traffic by channel" description="Stacked, thousands of visits" level={2}>
          <AreaChart data={traffic} x="month" y={["Organic", "Direct", "Referral", "Social"]} label="Monthly visits by channel, stacked" yLabel="Visits (thousands)" formatY={k} />
        </Card>
        <Card title="Bar: revenue by region" description="Grouped, per quarter" level={2}>
          <BarChart data={revenue} x="quarter" y="revenue" series="region" label="Quarterly revenue by region" yLabel="Revenue" formatY={gbp} />
        </Card>
        <Card title="Bar: projects by status" description="Counted from the dashboard table" level={2}>
          <BarChart data={statuses} x="status" y="projects" label="Number of projects by status" yLabel="Projects" />
        </Card>
        <Card title="Stacked bar: traffic by channel" description="Same data as the area chart" level={2}>
          <BarChart stacked data={traffic} x="month" y={["Organic", "Direct", "Referral", "Social"]} label="Monthly visits by channel, stacked bars" yLabel="Visits (thousands)" formatY={k} />
        </Card>
        <Card title="Donut: requests by region" description="Thousands of requests" level={2}>
          <DonutChart data={regions} x="region" y="requests" label="Requests by region" formatY={k} />
        </Card>
      </div>

      <h2 style="margin-block:var(--kiff-space-7) var(--kiff-space-3)">Sparklines</h2>
      <p class="kiff-text-muted">Small, no axes. They need an accessible name that states the trend, because there is no table.</p>
      <div class="kiff-grid" style="--kiff-grid-min:12rem">
        {#each sparks as s, i (i)}
          <Card title={sparkLabels[i].split(",")[0]} level={3}>
            <Sparkline data={s} x="i" y="v" label="{sparkLabels[i]} over 14 days" colour={(i + 1) as 1 | 2 | 3 | 4} />
          </Card>
        {/each}
      </div>

      <h2 style="margin-block:var(--kiff-space-7) var(--kiff-space-3)">Both themes, side by side</h2>
      <p class="kiff-text-muted">Each panel forces a theme with <code>data-theme</code>. The chart colours come from the same variables.</p>
      <div class="kiff-grid" style="--kiff-grid-min:min(100%,28rem)">
        {#each ["light", "dark"] as theme (theme)}
          <div data-theme={theme} class="panel">
            <LineChart data={requests} x="day" y={["total", "cached"]} label="Requests per day, {theme} theme" yLabel="Requests (thousands)" formatY={k} table={false} />
          </div>
        {/each}
      </div>
    </div>
  </Section>
</SiteShell>

<style>
  .panel {
    padding: var(--kiff-space-5);
    background: var(--kiff-surface);
    color: var(--kiff-text);
    border: 1px solid var(--kiff-border);
    border-radius: var(--kiff-radius-lg);
  }
</style>
