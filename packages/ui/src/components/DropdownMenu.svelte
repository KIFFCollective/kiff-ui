<script lang="ts">
  import { DropdownMenu } from "bits-ui";
  import ChevronDown from "@lucide/svelte/icons/chevron-down";

  import type { MenuItem } from "../types.ts";
  type Props = { label: string; items: MenuItem[]; variant?: "primary" | "secondary" | "ghost" };
  let { label, items, variant = "secondary" }: Props = $props();
</script>

<DropdownMenu.Root>
  <DropdownMenu.Trigger class="kiff-button kiff-button--{variant}">
    {label}
    <ChevronDown aria-hidden="true" size={16} />
  </DropdownMenu.Trigger>
  <DropdownMenu.Portal>
    <DropdownMenu.Content sideOffset={6} align="start">
      {#each items as item}
        {#if "separator" in item}
          <DropdownMenu.Separator />
        {:else if item.href}
          <DropdownMenu.Item disabled={item.disabled}>
            {#snippet child({ props })}
              <a {...props} href={item.href}>{item.label}</a>
            {/snippet}
          </DropdownMenu.Item>
        {:else}
          <DropdownMenu.Item onSelect={item.onSelect} disabled={item.disabled} data-danger={item.danger ? "" : undefined}>
            {item.label}
          </DropdownMenu.Item>
        {/if}
      {/each}
    </DropdownMenu.Content>
  </DropdownMenu.Portal>
</DropdownMenu.Root>
