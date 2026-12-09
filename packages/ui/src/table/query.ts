/**
 * Table state lives in the URL: ?sort=name&dir=desc&q=ada&page=2&size=25
 *
 * These helpers are plain functions with no framework in them. A server loader calls
 * parseTableQuery on the request URL and applyTableQuery on its rows. The table
 * component calls buildTableHref to make every sort, page and size link.
 * Because the state is in the URL, links can be shared and the back button works.
 */

export type SortDir = "asc" | "desc";

export type TableQuery = {
  /** Column key to sort by, or null for the source order. */
  sort: string | null;
  dir: SortDir;
  /** Search text, trimmed. Empty string means no filter. */
  q: string;
  /** 1-based page number. */
  page: number;
  size: number;
};

export type TableQueryOptions = {
  /** Column keys that may be sorted. Anything else in ?sort= is ignored. */
  sortable?: readonly string[];
  defaultSort?: string | null;
  defaultDir?: SortDir;
  /** Page sizes a visitor may pick. Anything else in ?size= falls back to defaultSize. */
  sizes?: readonly number[];
  defaultSize?: number;
  /** Longest search text kept. */
  maxQueryLength?: number;
};

export const DEFAULT_SIZES = [10, 25, 50] as const;

type Input = string | URL | URLSearchParams | Record<string, string | string[] | undefined | null>;

function toParams(input: Input): URLSearchParams {
  if (input instanceof URLSearchParams) return input;
  if (input instanceof URL) return input.searchParams;
  if (typeof input === "string") {
    // Accept a full URL, a path with a query, or a bare query string.
    const at = input.indexOf("?");
    const query = at === -1 ? (input.includes("=") ? input : "") : input.slice(at + 1);
    return new URLSearchParams(query.split("#")[0]);
  }
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(input)) {
    const first = Array.isArray(value) ? value[0] : value;
    if (first != null) params.set(key, first);
  }
  return params;
}

/** Reads table state from a URL, query string or object. Always returns safe values. */
export function parseTableQuery(input: Input, options: TableQueryOptions = {}): TableQuery {
  const {
    sortable,
    defaultSort = null,
    defaultDir = "asc",
    sizes = DEFAULT_SIZES,
    maxQueryLength = 100,
  } = options;
  const defaultSize = options.defaultSize ?? sizes[0] ?? 10;
  const params = toParams(input);

  const sortParam = params.get("sort");
  const sort = sortParam && (!sortable || sortable.includes(sortParam)) ? sortParam : defaultSort;

  const dirParam = params.get("dir");
  const dir: SortDir = dirParam === "asc" || dirParam === "desc" ? dirParam : defaultDir;

  const q = (params.get("q") ?? "").trim().slice(0, maxQueryLength);

  const pageNumber = Number(params.get("page"));
  const page = Number.isInteger(pageNumber) && pageNumber >= 1 ? pageNumber : 1;

  const sizeNumber = Number(params.get("size"));
  const size = sizes.includes(sizeNumber) ? sizeNumber : defaultSize;

  return { sort, dir, q, page, size };
}

/**
 * Makes a link to the table in a new state. `changes` is applied on top of `query`.
 * Values that equal the defaults are left out, so the first page of the default view is
 * just the base path. Changing sort, direction, search or size goes back to page 1,
 * unless the change names a page.
 */
export function buildTableHref(
  basePath: string,
  query: TableQuery,
  changes: Partial<TableQuery> = {},
  options: TableQueryOptions = {},
  hash = "",
): string {
  const { defaultSort = null, defaultDir = "asc", sizes = DEFAULT_SIZES } = options;
  const defaultSize = options.defaultSize ?? sizes[0] ?? 10;
  const next: TableQuery = { ...query, ...changes };
  const resetsPage = ["sort", "dir", "q", "size"].some((k) => k in changes) && !("page" in changes);
  if (resetsPage) next.page = 1;

  const params = new URLSearchParams();
  if (next.sort && next.sort !== defaultSort) params.set("sort", next.sort);
  // Direction only matters when something is sorted.
  if (next.sort && (next.dir !== defaultDir || next.sort !== defaultSort))
    params.set("dir", next.dir);
  if (next.q) params.set("q", next.q);
  if (next.page > 1) params.set("page", String(next.page));
  if (next.size !== defaultSize) params.set("size", String(next.size));

  const qs = params.toString();
  return `${basePath}${qs ? `?${qs}` : ""}${hash ? (hash.startsWith("#") ? hash : `#${hash}`) : ""}`;
}

/** What a click on a column header should do: flip the direction of the sorted column, or start ascending. */
export function nextSort(
  query: Pick<TableQuery, "sort" | "dir">,
  key: string,
): { sort: string; dir: SortDir } {
  return { sort: key, dir: query.sort === key && query.dir === "asc" ? "desc" : "asc" };
}

export function pageCount(total: number, size: number): number {
  return Math.max(1, Math.ceil(total / size));
}

/** Page numbers to show, with "gap" for skipped runs: 1 … 4 5 6 … 20. */
export function pageWindow(page: number, pages: number, siblings = 1): Array<number | "gap"> {
  const wanted = new Set([1, pages]);
  for (let p = page - siblings; p <= page + siblings; p++) if (p >= 1 && p <= pages) wanted.add(p);
  const sorted = [...wanted].sort((a, b) => a - b);
  const out: Array<number | "gap"> = [];
  sorted.forEach((p, i) => {
    const before = sorted[i - 1];
    if (before !== undefined && p - before === 2) out.push(before + 1);
    else if (before !== undefined && p - before > 2) out.push("gap");
    out.push(p);
  });
  return out;
}

export type ApplyOptions<Row> = {
  /** Keys searched for the text in ?q=. Case-insensitive "contains". */
  searchKeys: readonly (keyof Row & string)[];
};

export type ApplyResult<Row> = {
  /** Rows for the current page only. */
  rows: Row[];
  /** Rows that matched the search, across all pages. */
  total: number;
  /** The page actually returned. It is clamped if the URL asked for a page past the end. */
  page: number;
};

function compareValues(a: unknown, b: unknown): number {
  if (typeof a === "number" && typeof b === "number") return a - b;
  if (a instanceof Date && b instanceof Date) return a.getTime() - b.getTime();
  return String(a).localeCompare(String(b), "en", { numeric: true, sensitivity: "base" });
}

/**
 * Filters, sorts and pages an array of rows. Meant for server loaders over small data
 * (a few thousand rows). For a database, turn the same TableQuery into SQL instead.
 */
export function applyTableQuery<Row extends Record<string, unknown>>(
  all: readonly Row[],
  query: TableQuery,
  options: ApplyOptions<Row>,
): ApplyResult<Row> {
  const needle = query.q.toLowerCase();
  let rows = needle
    ? all.filter((row) =>
        options.searchKeys.some((key) =>
          String(row[key] ?? "")
            .toLowerCase()
            .includes(needle),
        ),
      )
    : [...all];

  const { sort, dir } = query;
  if (sort) {
    const sign = dir === "desc" ? -1 : 1;
    // Array.prototype.sort is stable, so ties keep their source order in both directions.
    // Empty values go last whichever way the column is sorted.
    rows.sort((a, b) => {
      const x = a[sort];
      const y = b[sort];
      if (x == null || y == null) return x == null ? (y == null ? 0 : 1) : -1;
      return sign * compareValues(x, y);
    });
  }

  const total = rows.length;
  const page = Math.min(query.page, pageCount(total, query.size));
  rows = rows.slice((page - 1) * query.size, page * query.size);
  return { rows, total, page };
}
