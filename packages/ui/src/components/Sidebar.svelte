<script lang="ts">
  import type { Component } from "svelte";
  import { Collapsible } from "bits-ui";
  import ChevronDown from "@lucide/svelte/icons/chevron-down";
  import { isCurrent } from "../utils.ts";
  import type { SidebarGroup } from "../types.ts";

  type Props = {
    groups: SidebarGroup[];
    current?: string;
    /** Icon rail: labels are hidden visually and stay available to screen readers. */
    rail?: boolean;
    label?: string;
  };
  let { groups, current = "", rail = false, label = "Dashboard" }: Props = $props();

  // Groups start open, so every link is in the page with or without scripts.
  let openGroups = $state<Record<string, boolean>>({});
  const isOpen = (g: SidebarGroup) => rail || openGroups[g.label] !== false;
</script>

<nav class="kiff-sidebar" aria-label={label}>
  {#each groups as group (group.label)}
    <div>
      {#if group.collapsible}
        <Collapsible.Root open={isOpen(group)} onOpenChange={(v) => (openGroups[group.label] = v)}>
          <Collapsible.Trigger class="kiff-sidebar__group-title">
            <span>{group.label}</span>
            <ChevronDown aria-hidden="true" />
          </Collapsible.Trigger>
          <Collapsible.Content>
            {@render items(group)}
          </Collapsible.Content>
        </Collapsible.Root>
      {:else}
        <p class="kiff-sidebar__group-title">{group.label}</p>
        {@render items(group)}
      {/if}
    </div>
  {/each}
</nav>

{#snippet items(group: SidebarGroup)}
  <ul class="kiff-sidebar__items">
    {#each group.items as item (item.href)}
      <li>
        <a class="kiff-sidebar__link" href={item.href} title={rail ? item.label : undefined} aria-current={isCurrent(item.href, current) ? "page" : undefined}>
          {#if item.icon}<item.icon aria-hidden="true" />{/if}
          <span class="kiff-sidebar__label">{item.label}</span>
        </a>
      </li>
    {/each}
  </ul>
{/snippet}
