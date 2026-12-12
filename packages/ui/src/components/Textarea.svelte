<script lang="ts">
  import type { HTMLTextareaAttributes } from "svelte/elements";
  import { getField } from "../field.ts";
  import { cx } from "../utils.ts";

  type Props = Omit<HTMLTextareaAttributes, "value" | "class"> & {
    value?: HTMLTextareaAttributes["value"];
    /** The element itself, for focus and the like. */
    ref?: HTMLTextAreaElement | null;
    class?: string;
  };
  // No fallback: Svelte refuses `bind:value={undefined}` on a prop that has one.
  let { value = $bindable(), ref = $bindable(), class: className, ...rest }: Props = $props();
  const field = getField();
</script>

<textarea {...field} {...rest} class={cx("kiff-textarea", className)} bind:value bind:this={ref}></textarea>
