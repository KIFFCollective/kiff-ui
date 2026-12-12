<script lang="ts">
  import { RadioGroup } from "bits-ui";

  import type { SelectOption as Option } from "../types.ts";
  type Props = {
    /** Names the group. Shown above it unless `hideLegend` is set. */
    legend: string;
    /** Keep the name for screen readers only, when the page already shows one. */
    hideLegend?: boolean;
    items: Option[];
    value?: string;
    name?: string;
    disabled?: boolean;
  };
  const uid = $props.id();
  let { legend, hideLegend = false, items, value = $bindable(), name, disabled = false }: Props = $props();
</script>

<div class="kiff-group">
  <span class={["kiff-label", hideLegend && "kiff-visually-hidden"]} id="{uid}-legend">{legend}</span>
  <RadioGroup.Root
    bind:value={() => value ?? "", (v) => (value = v)}
    {name}
    {disabled}
    aria-labelledby="{uid}-legend"
    class="kiff-choices"
  >
    {#each items as item, i (item.value)}
      <div class="kiff-check">
        <RadioGroup.Item id="{uid}-{i}" value={item.value} disabled={item.disabled} />
        <label for="{uid}-{i}">{item.label}</label>
      </div>
    {/each}
  </RadioGroup.Root>
</div>
