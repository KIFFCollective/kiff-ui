<script lang="ts">
  import type { Snippet } from "svelte";
  import "@kiffcollective/ui/css";
  import { Toaster } from "@kiffcollective/ui";

  let { children }: { children: Snippet } = $props();
</script>

{@render children()}
<Toaster />
