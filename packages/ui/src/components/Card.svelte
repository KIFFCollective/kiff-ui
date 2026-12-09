<script lang="ts">
  import type { Snippet } from "svelte";
  import { cx } from "../utils.ts";

  type Props = {
    title?: string;
    description?: string;
    /** Heading level for the title. Pick the one that fits the page outline. */
    level?: 2 | 3 | 4;
    /** Dashed, empty look for something that is coming later. */
    placeholder?: boolean;
    class?: string;
    actions?: Snippet;
    footer?: Snippet;
    children?: Snippet;
  };
  let { title, description, level = 3, placeholder = false, class: className, actions, footer, children }: Props = $props();
  const uid = $props.id();
</script>

<section class={cx("kiff-card", placeholder && "kiff-card--placeholder", className)} aria-labelledby={title ? `${uid}-t` : undefined}>
  {#if title || actions}
    <div class="kiff-card__header">
      <div>
        {#if title}<svelte:element this={`h${level}`} class="kiff-card__title" id="{uid}-t">{title}</svelte:element>{/if}
        {#if description}<p class="kiff-card__description">{description}</p>{/if}
      </div>
      {@render actions?.()}
    </div>
  {/if}
  {@render children?.()}
  {#if footer}<div class="kiff-card__footer">{@render footer()}</div>{/if}
</section>
