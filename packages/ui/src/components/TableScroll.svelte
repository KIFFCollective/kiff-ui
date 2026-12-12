<script lang="ts">
  import type { Snippet } from "svelte";

  type Props = {
    /** Names the scrolling region for screen readers. */
    label: string;
    children: Snippet;
  };
  let { label, children }: Props = $props();
</script>

<!-- Focusable so keyboard users can scroll it sideways. -->
<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
<div class="kiff-table-scroll" role="region" aria-label={label} tabindex="0">
  {@render children()}
</div>
