<script lang="ts">
  import { Checkbox } from "bits-ui";
  import Check from "@lucide/svelte/icons/check";
  import type { Snippet } from "svelte";

  import type { SelectOption as Option } from "../types.ts";
  type Props = {
    /** Names the group. Shown above it unless `hideLegend` is set. */
    legend: string;
    hideLegend?: boolean;
    items: Option[];
    /** The values that are ticked. */
    value?: string[];
    /** Each ticked box is submitted with a form under this name. */
    name?: string;
    disabled?: boolean;
    /** Side by side, wrapping, instead of one per line. */
    inline?: boolean;
    /** Draws an item's label, for more than text. */
    item?: Snippet<[Option]>;
  };
  const uid = $props.id();
  let { legend, hideLegend = false, items, value = $bindable(), name, disabled = false, inline = false, item: label }: Props =
    $props();
</script>

<div class="kiff-group">
  <span class={["kiff-label", hideLegend && "kiff-visually-hidden"]} id="{uid}-legend">{legend}</span>
  <Checkbox.Group
    bind:value={() => value ?? [], (v) => (value = v)}
    {name}
    {disabled}
    aria-labelledby="{uid}-legend"
    class={inline ? "kiff-cluster" : "kiff-choices"}
  >
    {#each items as option, i (option.value)}
      <div class="kiff-check">
        <Checkbox.Root id="{uid}-{i}" value={option.value} disabled={option.disabled}>
          {#snippet children({ checked })}
            {#if checked}<Check aria-hidden="true" />{/if}
          {/snippet}
        </Checkbox.Root>
        <label for="{uid}-{i}">{#if label}{@render label(option)}{:else}{option.label}{/if}</label>
      </div>
    {/each}
  </Checkbox.Group>
</div>
