// Library-neutral chart props and data helpers. Nothing here imports a chart library,
// so another wrapper (or a hand-written SVG one) can keep the same props.

export type Row = Record<string, unknown>;

export interface ChartProps<T extends Row = Row> {
  /** Rows to plot. */
  data: readonly T[];
  /** Field on each row for the x axis (a category or a label such as "Mon"). */
  x: string;
  /** One field, or several fields (wide data, one series per field). */
  y: string | readonly string[];
  /** Field that names the series when the data is long (one row per point per series). */
  series?: string;
  /** Accessible name. Required. */
  label: string;
  /** Longer accessible description. */
  description?: string;
  /** Axis titles. */
  xLabel?: string;
  yLabel?: string;
  /** Format y values on the axis, in tooltips and in the data table. */
  formatY?: (value: number) => string;
  /** Height in px. Width follows the container. */
  height?: number;
  /** Width the server assumes before the browser measures, in px. */
  initialWidth?: number;
  /** Show a "View data" table under the chart. Default true. */
  table?: boolean;
  /** Series order and colour order. Default: order of first appearance. */
  seriesOrder?: readonly string[];
  /** Line and area charts: give each series its own dash. Default true. */
  patterns?: boolean;
}

export interface PointRow {
  x: string;
  series: string;
  value: number;
}

/** Turn wide or long rows into one shape: { x, series, value }. */
export function toPoints(p: Pick<ChartProps, "data" | "x" | "y" | "series">): PointRow[] {
  const ys = typeof p.y === "string" ? [p.y] : p.y;
  const out: PointRow[] = [];
  for (const row of p.data) {
    const x = String(row[p.x]);
    if (p.series) {
      out.push({ x, series: String(row[p.series]), value: Number(row[ys[0]]) });
    } else {
      for (const key of ys) out.push({ x, series: key, value: Number(row[key]) });
    }
  }
  return out;
}

export function seriesOf(points: readonly PointRow[], order?: readonly string[]): string[] {
  const seen = [...new Set(points.map((d) => d.series))];
  return order
    ? [...order.filter((s) => seen.includes(s)), ...seen.filter((s) => !order.includes(s))]
    : seen;
}

export function xValuesOf(points: readonly PointRow[]): string[] {
  return [...new Set(points.map((d) => d.x))];
}

export const numberFormat = (n: number) => n.toLocaleString("en-GB");
