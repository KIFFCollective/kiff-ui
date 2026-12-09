<script lang="ts" generics="Row extends Record<string, unknown>">
  import Pagination from "../components/Pagination.svelte";
  import Skeleton from "../components/Skeleton.svelte";
  import { buildTableHref, DEFAULT_SIZES, nextSort, pageCount, type SortDir, type TableQueryOptions } from "./query.ts";
  import type { Column } from "./types.ts";

  type Props = {
    columns: Column<Row>[];
    /** The rows for this page only. The server has already sorted, filtered and paged. */
    rows: Row[];
    /** Current state, as parsed from the URL by parseTableQuery. */
    sort?: string | null;
    dir?: SortDir;
    q?: string;
    page?: number;
    size?: number;
    /** Rows that match the search, across all pages. */
    total: number;
    /** Names the table for screen readers. Always visible. */
    caption: string;
    /** Path the links point to. Defaults to the current page, so no value is needed. */
    baseHref?: string;
    /** Page sizes offered in the picker. */
    sizes?: readonly number[];
    /** What counts as "default" in the URL: those values are left out of links. */
    defaults?: TableQueryOptions;
    /** Fragment added to links so the page stays at the table after a click. */
    hash?: string;
    /** Keep the header row visible while the body scrolls. Needs maxHeight. */
    stickyHeader?: boolean;
    /** CSS length, such as "28rem". The table body scrolls past it. */
    maxHeight?: string;
    loading?: boolean;
    emptyMessage?: string;
    searchLabel?: string;
    /** Set false to hide the search box. */
    searchable?: boolean;
    rowKey?: (row: Row) => string | number;
  };

  let {
    columns,
    rows,
    sort = null,
    dir = "asc",
    q = "",
    page = 1,
    size = 10,
    total,
    caption,
    baseHref = "",
    sizes = DEFAULT_SIZES,
    defaults = {},
    hash = "",
    stickyHeader = false,
    maxHeight,
    loading = false,
    emptyMessage = "No rows to show.",
    searchLabel = "Search",
    searchable = true,
    rowKey,
  }: Props = $props();

  const uid = $props.id();
  let options = $derived<TableQueryOptions>({ sizes, ...defaults });
  let state = $derived({ sort, dir, q, page, size });
  let pages = $derived(pageCount(total, size));
  let first = $derived(total === 0 ? 0 : (page - 1) * size + 1);
  let last = $derived(Math.min(total, page * size));

  const href = (changes: Parameters<typeof buildTableHref>[2]) => buildTableHref(baseHref, state, changes, options, hash);
  const sortHref = (key: string) => href(nextSort(state, key));
  const ariaSort = (key: string) => (sort === key ? (dir === "asc" ? "ascending" : "descending") : undefined);
  // A hidden input only for values that differ from the defaults, so a plain search
  // gives a clean URL like ?q=ada.
  let hiddenParams = $derived(
    Object.entries({ sort: sort && sort !== (defaults.defaultSort ?? null) ? sort : null, dir: sort ? dir : null }).filter(([, v]) => v),
  );
</script>

<div class="kiff-datatable" data-sticky={stickyHeader ? "" : undefined}>
  {#if searchable}
    <div class="kiff-datatable__toolbar">
      <!-- A plain GET form. Submitting it reloads the page with ?q=…, with or without JavaScript. -->
      <form class="kiff-datatable__search" method="get" action="{baseHref}{hash ? (hash.startsWith('#') ? hash : '#' + hash) : ''}" role="search">
        {#each hiddenParams as [name, value] (name)}<input type="hidden" {name} {value} />{/each}
        <div class="kiff-field">
          <label class="kiff-label" for="{uid}-q">{searchLabel}</label>
          <input id="{uid}-q" type="search" name="q" value={q} autocomplete="off" />
        </div>
        <div class="kiff-field kiff-field--size">
          <label class="kiff-label" for="{uid}-size">Rows per page</label>
          <select id="{uid}-size" name="size">
            {#each sizes as s (s)}<option value={s} selected={s === size}>{s}</option>{/each}
          </select>
        </div>
        <button type="submit" class="kiff-button kiff-button--primary">Apply</button>
      </form>
    </div>
  {/if}

  <!-- tabindex makes the scroll area reachable by keyboard, so a narrow screen can still scroll it. -->
  <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
  <div class="kiff-datatable__scroll" role="region" aria-labelledby="{uid}-caption" tabindex="0" style:--kiff-table-max-height={maxHeight}>
    <table aria-busy={loading ? "true" : undefined}>
      <caption id="{uid}-caption">{caption}</caption>
      <thead>
        <tr>
          {#each columns as col (col.key)}
            <th scope="col" data-align={col.align} aria-sort={col.sortable ? ariaSort(col.key) : undefined}>
              {#if col.sortable}
                <a class="kiff-sortlink" href={sortHref(col.key)}>
                  {col.label}
                  <span class="kiff-sortlink__arrow" aria-hidden="true"></span>
                </a>
              {:else}
                {col.label}
              {/if}
            </th>
          {/each}
        </tr>
      </thead>
      <tbody>
        {#if loading}
          {#each { length: Math.min(size, 5) } as _, i (i)}
            <tr>
              {#each columns as col (col.key)}<td><Skeleton width="70%" /></td>{/each}
            </tr>
          {/each}
        {:else if rows.length === 0}
          <tr>
            <td colspan={columns.length}>
              <div class="kiff-datatable__empty">
                <p>{q ? `Nothing matches “${q}”.` : emptyMessage}</p>
                {#if q}<a class="kiff-button kiff-button--sm" href={href({ q: "" })}>Clear search</a>{/if}
              </div>
            </td>
          </tr>
        {:else}
          {#each rows as row, i (rowKey ? rowKey(row) : i)}
            <tr>
              {#each columns as col (col.key)}
                {#if col.rowHeader}
                  <th scope="row" data-align={col.align}>
                    {#if col.cell}{@render col.cell(row)}{:else}{row[col.key]}{/if}
                  </th>
                {:else}
                  <td data-align={col.align}>
                    {#if col.cell}{@render col.cell(row)}{:else}{row[col.key]}{/if}
                  </td>
                {/if}
              {/each}
            </tr>
          {/each}
        {/if}
      </tbody>
    </table>
  </div>

  <div class="kiff-datatable__footer">
    <p class="kiff-datatable__summary">
      {#if loading}Loading…{:else if total === 0}No rows{:else}Showing {first}–{last} of {total}{/if}
    </p>
    <Pagination {page} {pages} href={(p) => href({ page: p })} label="Table pages" />
  </div>
</div>
