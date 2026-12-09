<script lang="ts">
  // Wraps a chart: gives it the kit's colour tokens and adds a plain HTML table of the values.
  import type { Snippet } from "svelte";
  import { numberFormat, type PointRow } from "./shared.ts";

  interface Props {
    label: string;
    children: Snippet;
    points?: readonly PointRow[];
    xs?: readonly string[];
    series?: readonly string[];
    formatY?: (value: number) => string;
    table?: boolean;
    xHeader?: string;
    class?: string;
  }
  let { label, children, points = [], xs = [], series = [], formatY = numberFormat, table = true, xHeader = "", class: klass = "" }: Props = $props();

  const lookup = $derived(new Map(points.map((d) => [`${d.series}\u0000${d.x}`, d.value])));
</script>

<div class="kiff-chart {klass}">
  {@render children()}
  {#if table && points.length}
    <details class="kiff-chart__data">
      <summary>View data as a table</summary>
      <div class="kiff-chart__table" tabindex="0" role="region" aria-label="{label}, data table">
        <table>
          <caption class="kiff-visually-hidden">{label}</caption>
          <thead>
            <tr>
              <th scope="col">{xHeader || "Category"}</th>
              {#each series as s (s)}<th scope="col">{s}</th>{/each}
            </tr>
          </thead>
          <tbody>
            {#each xs as x (x)}
              <tr>
                <th scope="row">{x}</th>
                {#each series as s (s)}
                  {@const v = lookup.get(`${s}\u0000${x}`)}
                  <td>{v === undefined ? "" : formatY(v)}</td>
                {/each}
              </tr>
            {/each}
          </tbody>
        </table>
      </div>
    </details>
  {/if}
</div>
