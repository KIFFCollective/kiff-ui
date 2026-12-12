<script lang="ts">
  import { Select } from "bits-ui";
  import Check from "@lucide/svelte/icons/check";
  import ChevronsUpDown from "@lucide/svelte/icons/chevrons-up-down";

  import { getField } from "../field.ts";
  import type { SelectOption as Option } from "../types.ts";
  type Props = {
    items: Option[];
    value?: string;
    placeholder?: string;
    /** Submitted with a form under this name. */
    name?: string;
    id?: string;
    disabled?: boolean;
    "aria-label"?: string;
    "aria-describedby"?: string;
    "aria-invalid"?: boolean;
    "aria-required"?: boolean;
  };
  let {
    items,
    value = $bindable(),
    placeholder = "Choose an option",
    name,
    id,
    disabled = false,
    ...aria
  }: Props = $props();

  const field = getField();

  let selected = $derived(items.find((i) => i.value === value));
</script>

<Select.Root type="single" bind:value={() => value ?? "", (v) => (value = v)} {items} {name} {disabled}>
  <Select.Trigger {...field} {...aria} id={id ?? field?.id}>
    <span>{selected?.label ?? placeholder}</span>
    <ChevronsUpDown aria-hidden="true" size={16} />
  </Select.Trigger>
  <Select.Portal>
    <Select.Content sideOffset={4}>
      <Select.Viewport>
        {#each items as item (item.value)}
          <Select.Item value={item.value} label={item.label} disabled={item.disabled}>
            {#snippet children({ selected })}
              <span>{item.label}</span>
              {#if selected}<Check aria-hidden="true" size={16} />{/if}
            {/snippet}
          </Select.Item>
        {/each}
      </Select.Viewport>
    </Select.Content>
  </Select.Portal>
</Select.Root>
