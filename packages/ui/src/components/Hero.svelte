<script lang="ts">
  import type { Snippet } from "svelte";
  import Badge from "./Badge.svelte";

  type Props = {
    title: string;
    lead?: string;
    eyebrow?: string;
    actions?: Snippet;
    /** A picture or a live preview shown under the text. Decorative content should carry aria-hidden. */
    visual?: Snippet;
    /** Make the hero fill the first screen (under the navbar). Use it on a home page, not on inner pages. */
    fill?: boolean;
    children?: Snippet;
  };
  let { title, lead, eyebrow, actions, visual, fill = false, children }: Props = $props();
</script>

<section class="kiff-hero" class:kiff-hero--fill={fill}>
  <div class="kiff-container">
    <div class="kiff-hero__inner">
      {#if eyebrow}<p class="kiff-hero__eyebrow"><Badge variant="accent">{eyebrow}</Badge></p>{/if}
      <h1>{title}</h1>
      {#if lead}<p class="kiff-hero__lead">{lead}</p>{/if}
      {#if actions}<div class="kiff-hero__actions">{@render actions()}</div>{/if}
      {#if visual}<div class="kiff-hero__visual">{@render visual()}</div>{/if}
      {@render children?.()}
    </div>
  </div>
</section>
