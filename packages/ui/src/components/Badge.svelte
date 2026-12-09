<script lang="ts">
  import type { Snippet } from "svelte";
  import { cx } from "../utils.ts";

  type Props = {
    variant?: "neutral" | "accent" | "success" | "warning" | "danger" | "info";
    class?: string;
    children?: Snippet;
  };
  let { variant = "neutral", class: className, children }: Props = $props();
</script>

<span class={cx("kiff-badge", variant !== "neutral" && `kiff-badge--${variant}`, className)}>
  {@render children?.()}
</span>
