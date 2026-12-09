// Made-up numbers for the chart demos, generated the same way every time.
import { PROJECTS } from "./sample-data.ts";

function seeded(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** Requests per day for 30 days (thousands). Weekly rhythm, slow growth. */
export function requestsByDay() {
  const rand = seeded(11);
  return Array.from({ length: 30 }, (_, i) => {
    const weekday = (i + 2) % 7; // 5 and 6 are the weekend
    const base = 36 + i * 0.6 + (weekday >= 5 ? -9 : 4) + rand() * 5;
    const total = Math.round(base * 10) / 10;
    return {
      day: `${i + 1} Nov`,
      total,
      cached: Math.round(total * (0.58 + rand() * 0.08) * 10) / 10,
    };
  });
}

/** Projects by status, counted from the same 200 projects the table shows. */
export function projectsByStatus() {
  const counts = new Map<string, number>();
  for (const p of PROJECTS) counts.set(p.status, (counts.get(p.status) ?? 0) + 1);
  return ["Active", "Paused", "Failing", "Archived"].map((status) => ({
    status,
    projects: counts.get(status) ?? 0,
  }));
}

/** Monthly traffic by channel (thousands of visits), for the area and stacked charts. */
export function trafficByChannel() {
  const rand = seeded(5);
  return MONTHS.map((month, i) => ({
    month,
    Organic: Math.round(40 + i * 3.2 + rand() * 6),
    Direct: Math.round(24 + i * 1.4 + rand() * 5),
    Referral: Math.round(14 + i * 1.1 + rand() * 4),
    Social: Math.round(8 + (i % 5) * 1.5 + rand() * 4),
  }));
}

/** Quarterly regional revenue (GBP thousands), grouped bars. */
export const revenueByRegion = ["Q1", "Q2", "Q3", "Q4"].flatMap((quarter, q) => [
  { quarter, region: "UK", revenue: 182 + q * 14 },
  { quarter, region: "EU", revenue: 141 + q * 21 },
  { quarter, region: "US", revenue: 96 + q * 33 },
]);

/** Where requests came from, for the donut. */
export const requestsByRegion = [
  { region: "Europe", requests: 612 },
  { region: "North America", requests: 388 },
  { region: "Asia Pacific", requests: 174 },
  { region: "South America", requests: 71 },
  { region: "Africa", requests: 35 },
];

export function sparkSeries(seed: number, n = 14, start = 50, drift = 1.2) {
  const rand = seeded(seed);
  let v = start;
  return Array.from({ length: n }, (_, i) => ({
    i: String(i + 1),
    v: Math.round((v += (rand() - 0.42) * 8 + drift) * 10) / 10,
  }));
}
