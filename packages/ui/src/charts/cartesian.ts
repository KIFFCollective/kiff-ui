// Builds TanStack chart definitions from the neutral props. This is the only file
// (with DonutChart and Sparkline) that knows about the chart library.
import { areaY, barY, defineChart, group, lineY, stack } from "@tanstack/charts";
import { colorLegend } from "@tanstack/charts/legend";
import { scaleBand } from "@tanstack/charts/scales/band";
import { scaleLinear } from "@tanstack/charts/scales/linear";
import { scalePoint } from "@tanstack/charts/scales/point";
import { tooltip } from "@tanstack/charts/tooltip";
import { numberFormat, type PointRow } from "./shared.ts";

export type Kind = "line" | "area" | "bar" | "stacked-bar";

interface Build {
  kind: Kind;
  points: readonly PointRow[];
  series: readonly string[];
  xLabel?: string;
  yLabel?: string;
  formatY?: (v: number) => string;
}

export function cartesian({ kind, points, series, xLabel, yLabel, formatY = numberFormat }: Build) {
  const channels = { x: "x", y: "value", color: "series" } as const;
  const order = stack({ order: [...series] });
  const marks =
    kind === "line"
      ? [lineY(points, { ...channels, points: true })]
      : kind === "area"
        ? [areaY(points, { ...channels, layout: order, fillOpacity: 0.6 })]
        : [barY(points, { ...channels, radius: 3, inset: 1, layout: kind === "stacked-bar" ? order : group() })];
  return defineChart(
    {
      marks,
      scales: {
        x: { scale: kind === "bar" || kind === "stacked-bar" ? () => scaleBand<string>().padding(0.2) : () => scalePoint<string>().padding(0.3), axis: xLabel ? { label: xLabel } : undefined },
        y: { scale: scaleLinear, nice: true, grid: true, axis: { label: yLabel, ticks: { format: (v: number) => formatY(v) } } },
      },
      color: { domain: [...series], ...(series.length > 1 ? { legend: colorLegend({ placement: "top" }) } : {}) },
    },
    { tooltip: { use: tooltip, format: (p: { datum: unknown }) => { const d = p.datum as PointRow; return `${d.series}, ${d.x}: ${formatY(d.value)}`; } } },
  );
}
