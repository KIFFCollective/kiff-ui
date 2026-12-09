import { describe, expect, it } from "vite-plus/test";
import {
  applyTableQuery,
  buildTableHref,
  nextSort,
  pageCount,
  pageWindow,
  parseTableQuery,
  type TableQuery,
} from "../src/table/query.ts";

const options = {
  sortable: ["name", "age"],
  defaultSort: "name",
  defaultDir: "asc",
  sizes: [10, 25, 50],
} as const;

describe("parseTableQuery", () => {
  it("returns the defaults for an empty query", () => {
    expect(parseTableQuery("", options)).toEqual({
      sort: "name",
      dir: "asc",
      q: "",
      page: 1,
      size: 10,
    });
  });

  it("reads every parameter from a URL", () => {
    const url = new URL("https://example.com/people?sort=age&dir=desc&q=%20ada%20&page=3&size=25");
    expect(parseTableQuery(url, options)).toEqual({
      sort: "age",
      dir: "desc",
      q: "ada",
      page: 3,
      size: 25,
    });
  });

  it("accepts a path with a query, a bare query string, URLSearchParams and a plain object", () => {
    const expected = { sort: "age", dir: "asc", q: "", page: 2, size: 10 };
    expect(parseTableQuery("/people?sort=age&page=2", options)).toEqual(expected);
    expect(parseTableQuery("sort=age&page=2", options)).toEqual(expected);
    expect(parseTableQuery(new URLSearchParams("sort=age&page=2"), options)).toEqual(expected);
    expect(parseTableQuery({ sort: "age", page: "2" }, options)).toEqual(expected);
  });

  it("ignores a fragment", () => {
    expect(parseTableQuery("/people?page=2#table", options).page).toBe(2);
  });

  it("ignores columns that are not sortable", () => {
    expect(parseTableQuery("?sort=password", options).sort).toBe("name");
  });

  it("falls back when direction, page or size are invalid", () => {
    expect(parseTableQuery("?dir=sideways&page=-2&size=7", options)).toMatchObject({
      dir: "asc",
      page: 1,
      size: 10,
    });
    expect(parseTableQuery("?page=abc", options).page).toBe(1);
    expect(parseTableQuery("?page=1.5", options).page).toBe(1);
    expect(parseTableQuery("?page=0", options).page).toBe(1);
  });

  it("takes the first value when a parameter is repeated in an object", () => {
    expect(parseTableQuery({ q: ["a", "b"] }, options).q).toBe("a");
  });

  it("limits the search text length", () => {
    expect(parseTableQuery({ q: "x".repeat(500) }, options).q).toHaveLength(100);
    expect(parseTableQuery({ q: "x".repeat(500) }, { ...options, maxQueryLength: 5 }).q).toBe(
      "xxxxx",
    );
  });

  it("allows any sort key when no list is given", () => {
    expect(parseTableQuery("?sort=anything").sort).toBe("anything");
  });
});

describe("buildTableHref", () => {
  const base: TableQuery = { sort: "name", dir: "asc", q: "", page: 1, size: 10 };

  it("is just the path for the default view", () => {
    expect(buildTableHref("/people", base, {}, options)).toBe("/people");
  });

  it("leaves out values that equal the defaults", () => {
    expect(buildTableHref("/people", base, { sort: "name", dir: "asc", size: 10 }, options)).toBe(
      "/people",
    );
  });

  it("adds changed values", () => {
    expect(buildTableHref("/people", base, { sort: "age", dir: "desc" }, options)).toBe(
      "/people?sort=age&dir=desc",
    );
    expect(buildTableHref("/people", base, { q: "ada lovelace" }, options)).toBe(
      "/people?q=ada+lovelace",
    );
    expect(buildTableHref("/people", base, { size: 25 }, options)).toBe("/people?size=25");
  });

  it("goes back to page 1 when sort, search or size change", () => {
    const onPage4 = { ...base, page: 4 };
    expect(buildTableHref("/p", onPage4, { sort: "age" }, options)).not.toContain("page=");
    expect(buildTableHref("/p", onPage4, { q: "x" }, options)).not.toContain("page=");
    expect(buildTableHref("/p", onPage4, { size: 50 }, options)).not.toContain("page=");
  });

  it("keeps the other values when only the page changes", () => {
    const state: TableQuery = { sort: "age", dir: "desc", q: "ada", page: 1, size: 25 };
    expect(buildTableHref("/p", state, { page: 3 }, options)).toBe(
      "/p?sort=age&dir=desc&q=ada&page=3&size=25",
    );
  });

  it("keeps the direction of the default sort when it is not the default direction", () => {
    expect(buildTableHref("/p", base, { dir: "desc" }, options)).toBe("/p?dir=desc");
  });

  it("drops the direction when nothing is sorted", () => {
    expect(buildTableHref("/p", { ...base, sort: null }, { dir: "desc" }, { sizes: [10] })).toBe(
      "/p",
    );
  });

  it("encodes special characters", () => {
    expect(buildTableHref("/p", base, { q: "a&b=c#d" }, options)).toBe("/p?q=a%26b%3Dc%23d");
  });

  it("adds a fragment, with or without the hash sign", () => {
    expect(buildTableHref("/p", base, { page: 2 }, options, "table")).toBe("/p?page=2#table");
    expect(buildTableHref("/p", base, { page: 2 }, options, "#table")).toBe("/p?page=2#table");
  });

  it("round-trips through parseTableQuery", () => {
    const state: TableQuery = { sort: "age", dir: "desc", q: "ada & co", page: 3, size: 25 };
    const href = buildTableHref("/p", state, {}, options);
    expect(parseTableQuery(href, options)).toEqual(state);
  });
});

describe("nextSort", () => {
  it("starts ascending on a new column", () => {
    expect(nextSort({ sort: "name", dir: "desc" }, "age")).toEqual({ sort: "age", dir: "asc" });
  });
  it("flips the direction of the sorted column", () => {
    expect(nextSort({ sort: "age", dir: "asc" }, "age")).toEqual({ sort: "age", dir: "desc" });
    expect(nextSort({ sort: "age", dir: "desc" }, "age")).toEqual({ sort: "age", dir: "asc" });
  });
});

describe("pageCount and pageWindow", () => {
  it("counts pages, with at least one", () => {
    expect(pageCount(0, 10)).toBe(1);
    expect(pageCount(10, 10)).toBe(1);
    expect(pageCount(11, 10)).toBe(2);
    expect(pageCount(200, 25)).toBe(8);
  });

  it("shows every page when there are few", () => {
    expect(pageWindow(2, 4)).toEqual([1, 2, 3, 4]);
  });

  it("skips runs with a gap", () => {
    expect(pageWindow(1, 20)).toEqual([1, 2, "gap", 20]);
    expect(pageWindow(10, 20)).toEqual([1, "gap", 9, 10, 11, "gap", 20]);
    expect(pageWindow(20, 20)).toEqual([1, "gap", 19, 20]);
  });

  it("fills a gap of a single page instead of showing an ellipsis", () => {
    expect(pageWindow(4, 20)).toEqual([1, 2, 3, 4, 5, "gap", 20]);
  });
});

describe("applyTableQuery", () => {
  const people = [
    { name: "Ada", age: 36, city: "London" },
    { name: "grace", age: 85, city: "New York" },
    { name: "Linus", age: 55, city: "Portland" },
    { name: "Margaret", age: 87, city: "Boston" },
    { name: "Alan", age: 41, city: "London" },
  ];
  const q = (changes: Partial<TableQuery> = {}): TableQuery => ({
    sort: null,
    dir: "asc",
    q: "",
    page: 1,
    size: 10,
    ...changes,
  });
  const opts = { searchKeys: ["name", "city"] } as const;

  it("keeps source order when there is no sort", () => {
    expect(applyTableQuery(people, q(), opts).rows.map((r) => r.name)).toEqual([
      "Ada",
      "grace",
      "Linus",
      "Margaret",
      "Alan",
    ]);
  });

  it("sorts text without regard to case, and numbers as numbers", () => {
    expect(applyTableQuery(people, q({ sort: "name" }), opts).rows.map((r) => r.name)).toEqual([
      "Ada",
      "Alan",
      "grace",
      "Linus",
      "Margaret",
    ]);
    expect(
      applyTableQuery(people, q({ sort: "age", dir: "desc" }), opts).rows.map((r) => r.age),
    ).toEqual([87, 85, 55, 41, 36]);
  });

  it("sorts numbers inside text naturally", () => {
    const rows = [{ v: "item 10" }, { v: "item 2" }, { v: "item 1" }];
    expect(
      applyTableQuery(rows, q({ sort: "v" }), { searchKeys: ["v"] }).rows.map((r) => r.v),
    ).toEqual(["item 1", "item 2", "item 10"]);
  });

  it("puts empty values last in both directions", () => {
    const rows = [{ v: 2 }, { v: null }, { v: 1 }];
    expect(
      applyTableQuery(rows, q({ sort: "v" }), { searchKeys: ["v"] }).rows.map((r) => r.v),
    ).toEqual([1, 2, null]);
    expect(
      applyTableQuery(rows, q({ sort: "v", dir: "desc" }), { searchKeys: ["v"] }).rows.map(
        (r) => r.v,
      ),
    ).toEqual([2, 1, null]);
  });

  it("filters on the search keys, ignoring case", () => {
    const result = applyTableQuery(people, q({ q: "LONDON" }), opts);
    expect(result.rows.map((r) => r.name)).toEqual(["Ada", "Alan"]);
    expect(result.total).toBe(2);
  });

  it("does not search keys that are not listed", () => {
    expect(applyTableQuery(people, q({ q: "36" }), opts).total).toBe(0);
  });

  it("pages the rows and reports the total across pages", () => {
    const result = applyTableQuery(people, q({ page: 2, size: 2 }), opts);
    expect(result.rows.map((r) => r.name)).toEqual(["Linus", "Margaret"]);
    expect(result.total).toBe(5);
    expect(result.page).toBe(2);
  });

  it("clamps a page past the end to the last page", () => {
    const result = applyTableQuery(people, q({ page: 99, size: 2 }), opts);
    expect(result.page).toBe(3);
    expect(result.rows.map((r) => r.name)).toEqual(["Alan"]);
  });

  it("returns no rows and page 1 for no matches", () => {
    expect(applyTableQuery(people, q({ q: "zzz", page: 4 }), opts)).toEqual({
      rows: [],
      total: 0,
      page: 1,
    });
  });

  it("does not change the input array", () => {
    const copy = structuredClone(people);
    applyTableQuery(people, q({ sort: "age", dir: "desc" }), opts);
    expect(people).toEqual(copy);
  });
});
