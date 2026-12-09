<script lang="ts">
  import type { Snippet } from "svelte";

  type Props = { title?: string; lead?: string; id?: string; narrow?: boolean; children: Snippet };
  let { title, lead, id, narrow = false, children }: Props = $props();
</script>

<section class="kiff-section" aria-labelledby={title && id ? `${id}-h` : undefined} {id}>
  <div class={["kiff-container", narrow && "kiff-container--narrow"]}>
    {#if title}
      <div class="kiff-section__header">
        <h2 id={id ? `${id}-h` : undefined}>{title}</h2>
        {#if lead}<p>{lead}</p>{/if}
      </div>
    {/if}
    {@render children()}
  </div>
</section>
