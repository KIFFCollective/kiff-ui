<script lang="ts">
  import LineChart from "./LineChart.svelte";
  import type { ChartProps, Row } from "./shared.ts";

  interface Props extends ChartProps<Row> {
    /** Stack the series instead of placing them side by side. */
    stacked?: boolean;
  }
  let { stacked = false, ...rest }: Props = $props();
</script>

<LineChart {...rest} kind={stacked ? "stacked-bar" : "bar"} />
