<script lang="ts">
  import type { Snippet } from "svelte";
  import Info from "@lucide/svelte/icons/info";
  import CircleCheck from "@lucide/svelte/icons/circle-check";
  import TriangleAlert from "@lucide/svelte/icons/triangle-alert";
  import OctagonAlert from "@lucide/svelte/icons/octagon-alert";
  import { cx } from "../utils.ts";

  type Props = {
    variant?: "info" | "success" | "warning" | "danger";
    title?: string;
    class?: string;
    children?: Snippet;
  };
  let { variant = "info", title, class: className, children }: Props = $props();

  const icons = { info: Info, success: CircleCheck, warning: TriangleAlert, danger: OctagonAlert };
  let Icon = $derived(icons[variant]);
</script>

<!-- Danger interrupts a screen reader. The others wait for a pause. -->
<div class={cx("kiff-alert", `kiff-alert--${variant}`, className)} role={variant === "danger" ? "alert" : "status"}>
  <Icon aria-hidden="true" />
  <div>
    {#if title}<p class="kiff-alert__title">{title}</p>{/if}
    <div class="kiff-alert__body">{@render children?.()}</div>
  </div>
</div>
