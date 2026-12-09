<script lang="ts">
  import ChevronLeft from "@lucide/svelte/icons/chevron-left";
  import ChevronRight from "@lucide/svelte/icons/chevron-right";
  import { pageWindow } from "../table/query.ts";

  type Props = {
    page: number;
    pages: number;
    /** Where page n lives. Real links, so it works without JavaScript. */
    href: (page: number) => string;
    label?: string;
  };
  let { page, pages, href, label = "Pagination" }: Props = $props();
  let items = $derived(pageWindow(page, pages));
</script>

{#if pages > 1}
  <nav class="kiff-pagination" aria-label={label}>
    <ul>
      <li>
        {#if page > 1}
          <a href={href(page - 1)} rel="prev"><ChevronLeft aria-hidden="true" size={16} /><span class="kiff-pagination__text">Previous</span></a>
        {:else}
          <span aria-disabled="true"><ChevronLeft aria-hidden="true" size={16} /><span class="kiff-pagination__text">Previous</span></span>
        {/if}
      </li>
      {#each items as item, i (i)}
        <li>
          {#if item === "gap"}
            <span aria-hidden="true">…</span>
          {:else}
            <a href={href(item)} aria-current={item === page ? "page" : undefined} aria-label="Page {item}">{item}</a>
          {/if}
        </li>
      {/each}
      <li>
        {#if page < pages}
          <a href={href(page + 1)} rel="next"><span class="kiff-pagination__text">Next</span><ChevronRight aria-hidden="true" size={16} /></a>
        {:else}
          <span aria-disabled="true"><span class="kiff-pagination__text">Next</span><ChevronRight aria-hidden="true" size={16} /></span>
        {/if}
      </li>
    </ul>
  </nav>
{/if}
