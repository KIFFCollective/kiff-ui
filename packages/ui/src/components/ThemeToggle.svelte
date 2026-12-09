<script lang="ts">
  import { onMount } from "svelte";
  import Sun from "@lucide/svelte/icons/sun";
  import Moon from "@lucide/svelte/icons/moon";
  import Monitor from "@lucide/svelte/icons/monitor";
  import { applyTheme, readTheme, type Theme } from "../theme.ts";

  // Three choices: light, dark, or follow the system. It needs scripts, so it stays
  // hidden until the page is running.
  let theme = $state<Theme>("system");
  let mounted = $state(false);
  onMount(() => {
    theme = readTheme();
    mounted = true;
  });

  const choices = [
    { value: "light", label: "Light", icon: Sun },
    { value: "dark", label: "Dark", icon: Moon },
    { value: "system", label: "System", icon: Monitor },
  ] as const;

  function choose(value: Theme) {
    theme = value;
    applyTheme(value);
  }
</script>

<div class="kiff-segmented" role="group" aria-label="Theme" hidden={!mounted}>
  {#each choices as c (c.value)}
    <button type="button" aria-pressed={theme === c.value} aria-label={c.label} title={c.label} onclick={() => choose(c.value)} style="display:grid;place-items:center;padding:0 var(--kiff-space-3)">
      <c.icon size={16} aria-hidden="true" />
    </button>
  {/each}
</div>
