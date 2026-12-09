<script lang="ts">
  import { cx } from "../utils.ts";

  type Props = { value?: string; class?: string; [key: string]: unknown };
  let { value = $bindable(""), class: className, ...rest }: Props = $props();
</script>

<textarea class={cx("kiff-textarea", className)} bind:value {...rest}></textarea>
