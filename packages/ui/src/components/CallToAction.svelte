<script lang="ts">
  import type { Snippet } from "svelte";

  type Props = { title: string; text?: string; children?: Snippet };
  let { title, text, children }: Props = $props();
</script>

<div class="kiff-cta">
  <h2>{title}</h2>
  {#if text}<p>{text}</p>{/if}
  {#if children}<div class="kiff-cluster" style="justify-content:center">{@render children()}</div>{/if}
</div>
