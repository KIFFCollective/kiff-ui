<script lang="ts">
  import type { Snippet } from "svelte";
  import { cx } from "../utils.ts";

  type Props = {
    variant?: "primary" | "secondary" | "ghost" | "danger";
    size?: "sm" | "md" | "lg";
    /** Square button for an icon alone. Add an aria-label. */
    icon?: boolean;
    /** With an href the button is rendered as a link. */
    href?: string;
    class?: string;
    children?: Snippet;
    [key: string]: unknown;
  };

  let {
    variant = "secondary",
    size = "md",
    icon = false,
    href,
    class: className,
    children,
    ...rest
  }: Props = $props();

  let classes = $derived(
    cx(
      "kiff-button",
      `kiff-button--${variant}`,
      size !== "md" && `kiff-button--${size}`,
      icon && "kiff-button--icon",
      className,
    ),
  );
</script>

{#if href}
  <a {href} class={classes} {...rest}>{@render children?.()}</a>
{:else}
  <button type="button" class={classes} {...rest}>{@render children?.()}</button>
{/if}
