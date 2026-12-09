<script lang="ts">
  import { cx } from "../utils.ts";

  type Props = { width?: string; height?: string; circle?: boolean; class?: string };
  let { width = "100%", height = "1em", circle = false, class: className }: Props = $props();
</script>

<span
  class={cx("kiff-skeleton", circle && "kiff-skeleton--circle", className)}
  style:inline-size={width}
  style:block-size={height}
  aria-hidden="true"
></span>
