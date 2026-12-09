import { defineHandler, defineHead } from "void";
import {
  projectsByStatus,
  requestsByDay,
  requestsByRegion,
  revenueByRegion,
  sparkSeries,
  trafficByChannel,
} from "../server/chart-data.ts";

export type Props = ReturnType<typeof loadData>;

function loadData() {
  return {
    requests: requestsByDay(),
    statuses: projectsByStatus(),
    traffic: trafficByChannel(),
    revenue: revenueByRegion,
    regions: requestsByRegion,
    sparks: [
      sparkSeries(1),
      sparkSeries(2, 14, 60, -0.6),
      sparkSeries(3, 14, 30, 1.8),
      sparkSeries(4, 14, 40, 0),
    ],
  };
}

export const loader = defineHandler(() => loadData());
export const head = defineHead(() => ({ title: "Charts" }));
