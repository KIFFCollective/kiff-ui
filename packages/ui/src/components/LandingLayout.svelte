<script lang="ts">
  import type { Snippet } from "svelte";

  type Props = { header?: Snippet; footer?: Snippet; children: Snippet };
  let { header, footer, children }: Props = $props();
</script>

<div class="kiff-landing">
  <a class="kiff-skip-link" href="#main">Skip to main content</a>
  {@render header?.()}
  <main id="main" tabindex="-1">
    {@render children()}
  </main>
  {@render footer?.()}
</div>
