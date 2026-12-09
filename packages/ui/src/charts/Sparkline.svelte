<script lang="ts">
  import { Chart } from "@tanstack/svelte-charts";
  import { areaY, defineChart, lineY } from "@tanstack/charts";
  import { scaleLinear } from "@tanstack/charts/scales/linear";
  import { scalePoint } from "@tanstack/charts/scales/point";
  import type { Row } from "./shared.ts";

  interface Props {
    data: readonly Row[];
    x: string;
    y: string;
    /** Accessible name; say what it shows and the trend, e.g. "Requests, last 14 days, rising". */
    label: string;
    height?: number;
    initialWidth?: number;
    /** Colour token number 1 to 6. */
    colour?: 1 | 2 | 3 | 4 | 5 | 6;
  }
  let { data, x, y, label, height = 40, initialWidth = 160, colour = 1 }: Props = $props();

  const rows = $derived(data.map((r) => ({ x: String(r[x]), y: Number(r[y]) })));
  const definition = $derived(
    defineChart({
      marks: [areaY(rows, { x: "x", y1: Math.min(...rows.map((r) => r.y)), y2: "y", fillOpacity: 0.18 }), lineY(rows, { x: "x", y: "y", strokeWidth: 1.75 })],
      scales: {
        x: { scale: () => scalePoint<string>(), axis: false },
        y: { scale: () => scaleLinear<number>().domain([Math.min(...rows.map((r) => r.y)), Math.max(...rows.map((r) => r.y))]), axis: false },
      },
      margin: 3,
    } as never),
  );
</script>

<span class="kiff-sparkline" style:--ts-chart-1="var(--kiff-chart-{colour})">
  <Chart {definition} ariaLabel={label} {height} {initialWidth} tabIndex={-1} />
</span>
