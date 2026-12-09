import type { Snippet } from "svelte";

export type Column<Row> = {
  /** Which property of the row to show, and the value used for ?sort=. */
  key: string;
  label: string;
  sortable?: boolean;
  align?: "start" | "center" | "end";
  /** Marks the column that names the row, so it is a row header (`th scope="row"`). */
  rowHeader?: boolean;
  /** Custom cell. Gets the whole row. Without it the plain value is shown. */
  cell?: Snippet<[Row]>;
};
