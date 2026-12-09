<script lang="ts">
  import type { Snippet } from "svelte";
  import Badge from "./Badge.svelte";

  type Props = { title: string; lead?: string; eyebrow?: string; actions?: Snippet; children?: Snippet };
  let { title, lead, eyebrow, actions, children }: Props = $props();
</script>

<section class="kiff-hero">
  <div class="kiff-container">
    <div class="kiff-hero__inner">
      {#if eyebrow}<p class="kiff-hero__eyebrow"><Badge variant="accent">{eyebrow}</Badge></p>{/if}
      <h1>{title}</h1>
      {#if lead}<p class="kiff-hero__lead">{lead}</p>{/if}
      {#if actions}<div class="kiff-hero__actions">{@render actions()}</div>{/if}
      {@render children?.()}
    </div>
  </div>
</section>
