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
  /** Give each series its own line dash, so colour is not the only signal. */
  patterns?: boolean;
}

const DASHES = [undefined, "7 4", "2 3", "10 3 2 3", "4 2", "1 4"];

export function cartesian({
  kind,
  points,
  series,
  xLabel,
  yLabel,
  formatY = numberFormat,
  patterns = true,
}: Build) {
  const channels = { x: "x", y: "value", color: "series" } as const;
  const order = stack({ order: [...series] });
  const marks =
    kind === "line"
      ? patterns
        ? series.map((name, i) =>
            lineY(
              points.filter((d) => d.series === name),
              { ...channels, points: true, strokeDasharray: DASHES[i % DASHES.length] },
            ),
          )
        : [lineY(points, { ...channels, points: true })]
      : kind === "area"
        ? [
            areaY(points, { ...channels, layout: order, fillOpacity: 0.6 }),
            ...(patterns
              ? series.map((name, i) =>
                  lineY(stackedTops(points, series, name), {
                    ...channels,
                    strokeWidth: 1.5,
                    strokeDasharray: DASHES[i % DASHES.length],
                  }),
                )
              : []),
          ]
        : [
            barY(points, {
              ...channels,
              radius: 3,
              inset: 1,
              layout: kind === "stacked-bar" ? order : group(),
            }),
          ];
  return defineChart(
    {
      marks,
      scales: {
        x: {
          scale:
            kind === "bar" || kind === "stacked-bar"
              ? () => scaleBand<string>().padding(0.2)
              : () => scalePoint<string>().padding(0.3),
          axis: xLabel ? { label: xLabel } : undefined,
        },
        y: {
          scale: scaleLinear,
          nice: true,
          grid: true,
          axis: { label: yLabel, ticks: { format: (v: number) => formatY(v) } },
        },
      },
      color: {
        domain: [...series],
        ...(series.length > 1 ? { legend: colorLegend({ placement: "top" }) } : {}),
      },
    },
    {
      tooltip: {
        use: tooltip,
        format: (p: { datum: unknown }) => {
          const d = p.datum as PointRow & { shown?: number };
          return `${d.series}, ${d.x}: ${formatY(d.shown ?? d.value)}`;
        },
      },
    },
  );
}

/** The top edge of one series in a stacked area: its value plus every series before it. */
function stackedTops(
  points: readonly PointRow[],
  series: readonly string[],
  name: string,
): (PointRow & { shown: number })[] {
  const upto = series.slice(0, series.indexOf(name) + 1);
  const totals = new Map<string, number>();
  for (const d of points)
    if (upto.includes(d.series)) totals.set(d.x, (totals.get(d.x) ?? 0) + d.value);
  const own = new Map(points.filter((d) => d.series === name).map((d) => [d.x, d.value]));
  return [...totals].map(([x, value]) => ({ x, series: name, value, shown: own.get(x) ?? 0 }));
}
