<script lang="ts">
  import { cx } from "../utils.ts";

  type Props = { value?: string; class?: string; [key: string]: unknown };
  let { value = $bindable(""), class: className, ...rest }: Props = $props();
</script>

<input class={cx("kiff-input", className)} bind:value {...rest} />
