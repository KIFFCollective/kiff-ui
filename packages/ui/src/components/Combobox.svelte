<script lang="ts">
  import { Combobox } from "bits-ui";
  import Check from "@lucide/svelte/icons/check";
  import ChevronsUpDown from "@lucide/svelte/icons/chevrons-up-down";

  import { getField } from "../field.ts";
  import type { SelectOption as Option } from "../types.ts";
  type Props = {
    items: Option[];
    value?: string;
    placeholder?: string;
    name?: string;
    id?: string;
    disabled?: boolean;
    "aria-describedby"?: string;
    "aria-invalid"?: boolean;
    "aria-required"?: boolean;
  };
  let { items, value = $bindable(), placeholder = "Search…", name, id, disabled = false, ...aria }: Props = $props();

  const field = getField();

  // The list narrows as you type. Bits UI handles keyboard use and announcements.
  let query = $state("");
  let shown = $derived(
    query === "" ? items : items.filter((i) => i.label.toLowerCase().includes(query.toLowerCase())),
  );
</script>

<Combobox.Root
  type="single"
  bind:value={() => value ?? "", (v) => (value = v)}
  {items}
  {name}
  {disabled}
  onOpenChange={(open) => {
    if (!open) query = "";
  }}
>
  <div class="kiff-combobox">
    <Combobox.Input {...field} {...aria} id={id ?? field?.id} {placeholder} oninput={(e) => (query = e.currentTarget.value)} />
    <Combobox.Trigger aria-label="Show options">
      <ChevronsUpDown aria-hidden="true" size={16} />
    </Combobox.Trigger>
  </div>
  <Combobox.Portal>
    <Combobox.Content sideOffset={4}>
      <Combobox.Viewport>
        {#each shown as item (item.value)}
          <Combobox.Item value={item.value} label={item.label} disabled={item.disabled}>
            {#snippet children({ selected })}
              <span>{item.label}</span>
              {#if selected}<Check aria-hidden="true" size={16} />{/if}
            {/snippet}
          </Combobox.Item>
        {:else}
          <p class="kiff-hint" style="padding:var(--kiff-space-2) var(--kiff-space-3)">No results</p>
        {/each}
      </Combobox.Viewport>
    </Combobox.Content>
  </Combobox.Portal>
</Combobox.Root>
