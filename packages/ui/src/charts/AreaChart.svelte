<script lang="ts">
  import LineChart from "./LineChart.svelte";
  import type { ChartProps, Row } from "./shared.ts";

  // Stacked areas: the total is the top edge.
  let props: ChartProps<Row> = $props();
</script>

<LineChart {...props} kind="area" />
