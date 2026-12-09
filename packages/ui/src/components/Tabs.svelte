<script lang="ts">
  import type { Snippet } from "svelte";
  import { Tabs } from "bits-ui";

  type Tab = { value: string; label: string; disabled?: boolean };
  type Props = { items: Tab[]; value?: string; label: string; panel: Snippet<[Tab]> };
  let { items, value = $bindable(items[0]?.value ?? ""), label, panel }: Props = $props();
</script>

<Tabs.Root bind:value>
  <Tabs.List aria-label={label}>
    {#each items as item (item.value)}
      <Tabs.Trigger value={item.value} disabled={item.disabled}>{item.label}</Tabs.Trigger>
    {/each}
  </Tabs.List>
  {#each items as item (item.value)}
    <Tabs.Content value={item.value}>{@render panel(item)}</Tabs.Content>
  {/each}
</Tabs.Root>
