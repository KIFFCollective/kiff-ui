<script lang="ts">
  import { Chart } from "@tanstack/svelte-charts";
  import ChartFrame from "./ChartFrame.svelte";
  import { cartesian, type Kind } from "./cartesian.ts";
  import { numberFormat, seriesOf, toPoints, xValuesOf, type ChartProps, type Row } from "./shared.ts";

  interface Props extends ChartProps<Row> {
    /** "line" (default), "area" (stacked), "bar" (grouped) or "stacked-bar". */
    kind?: Kind;
  }
  let { data, x, y, series, label, description, xLabel, yLabel, formatY = numberFormat, height = 280, initialWidth = 560, table = true, seriesOrder, kind = "line", patterns = true }: Props = $props();

  const points = $derived(toPoints({ data, x, y, series }));
  const names = $derived(seriesOf(points, seriesOrder));
  const definition = $derived(cartesian({ kind, points, series: names, xLabel, yLabel, formatY, patterns }));
</script>

<ChartFrame {label} {points} xs={xValuesOf(points)} series={names} {formatY} {table} xHeader={xLabel ?? x}>
  <Chart {definition} ariaLabel={label} ariaDescription={description} {height} {initialWidth} />
</ChartFrame>
