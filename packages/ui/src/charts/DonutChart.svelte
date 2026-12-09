<script lang="ts">
  import { Chart } from "@tanstack/svelte-charts";
  import { defineChart } from "@tanstack/charts";
  import { colorLegend } from "@tanstack/charts/legend";
  import { pie, polar, radialArc } from "@tanstack/charts/polar";
  import { tooltip } from "@tanstack/charts/tooltip";
  import ChartFrame from "./ChartFrame.svelte";
  import { numberFormat, type Row } from "./shared.ts";

  interface Props {
    data: readonly Row[];
    /** Field with each slice's name (here `x`, to match the other charts). */
    x: string;
    /** Field with each slice's value. */
    y: string;
    label: string;
    description?: string;
    formatY?: (value: number) => string;
    height?: number;
    initialWidth?: number;
    table?: boolean;
    /** 0 draws a pie. */
    hole?: number;
  }
  let { data, x, y, label, description, formatY = numberFormat, height = 260, initialWidth = 360, table = true, hole = 0.58 }: Props = $props();

  const rows = $derived(data.map((r) => ({ name: String(r[x]), value: Number(r[y]) })));
  const names = $derived(rows.map((r) => r.name));
  const total = $derived(rows.reduce((a, r) => a + r.value, 0));
  const definition = $derived(
    defineChart(
      {
        marks: [
          polar({
            inset: 8,
            radiusRatio: 0.86,
            marks: [radialArc(pie(rows, { value: "value" }), { innerRadius: ({ radius }) => radius * hole, cornerRadius: 3, color: "name", key: "name" })],
            scales: { angle: null, radius: null },
          }),
        ],
        scales: { x: null, y: null },
        color: { domain: names, legend: colorLegend({ placement: "bottom" }) },
      },
      { tooltip },
    ),
  );
  const points = $derived(rows.map((r) => ({ x: r.name, series: "Value", value: r.value })));
</script>

<ChartFrame {label} {points} xs={names} series={["Value"]} {formatY} {table} xHeader={x}>
  <Chart {definition} ariaLabel={label} ariaDescription={description ?? `Total ${formatY(total)}.`} {height} {initialWidth} />
</ChartFrame>
