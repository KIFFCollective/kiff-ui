<script lang="ts">
  import type { HTMLInputAttributes } from "svelte/elements";
  import { getField } from "../field.ts";
  import { cx } from "../utils.ts";

  type Props = Omit<HTMLInputAttributes, "value" | "files" | "class"> & {
    value?: HTMLInputAttributes["value"];
    /** The chosen files of a `type="file"` input. */
    files?: FileList | null;
    /** The element itself, for focus and the like. */
    ref?: HTMLInputElement | null;
    class?: string;
  };
  // No fallbacks: Svelte refuses `bind:x={undefined}` on a prop that has one.
  let { value = $bindable(), files = $bindable(), ref = $bindable(), class: className, type, ...rest }: Props = $props();
  const field = getField();
</script>

{#if type === "file"}
  <input {...field} {...rest} type="file" class={cx("kiff-input", className)} bind:files bind:this={ref} />
{:else}
  <input {...field} {...rest} {type} class={cx("kiff-input", className)} bind:value bind:this={ref} />
{/if}
