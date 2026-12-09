import { defineHandler, defineHead, type InferProps } from "void";
import { applyTableQuery, parseTableQuery, type TableQueryOptions } from "@kiffcollective/ui/query";
import { projectsByStatus, requestsByDay } from "../server/chart-data.ts";
import { PROJECTS } from "../server/sample-data.ts";

// What the URL may ask for. Anything else is ignored by parseTableQuery.
export const TABLE_OPTIONS: TableQueryOptions = {
  sortable: ["name", "status", "owner", "region", "requests", "updated"],
  defaultSort: "name",
  defaultDir: "asc",
  sizes: [10, 25, 50],
  defaultSize: 10,
};

export type Props = InferProps<typeof loader>;

// The whole table runs here, on the server. The page gets one page of rows and the state
// that produced it. Sorting, searching and paging are plain links and a GET form, so the
// table works with JavaScript turned off.
export const loader = defineHandler((c) => {
  const query = parseTableQuery(new URL(c.req.url), TABLE_OPTIONS);
  const { rows, total, page } = applyTableQuery(PROJECTS, query, {
    searchKeys: ["name", "owner", "region", "status"],
  });
  return {
    rows,
    total,
    table: { ...query, page },
    requestSeries: requestsByDay(),
    statuses: projectsByStatus(),
  };
});

export const head = defineHead(() => ({ title: "Dashboard" }));
