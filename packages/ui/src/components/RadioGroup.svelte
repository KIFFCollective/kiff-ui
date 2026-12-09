<script lang="ts">
  import { RadioGroup } from "bits-ui";

  import type { SelectOption as Option } from "../types.ts";
  type Props = {
    /** Names the group for screen readers. */
    legend: string;
    items: Option[];
    value?: string;
    name?: string;
    disabled?: boolean;
  };
  const uid = $props.id();
  let { legend, items, value = $bindable(""), name, disabled = false }: Props = $props();
</script>

<RadioGroup.Root bind:value {name} {disabled} aria-label={legend} class="kiff-choices">
  {#each items as item, i (item.value)}
    <div class="kiff-check">
      <RadioGroup.Item id="{uid}-{i}" value={item.value} disabled={item.disabled} />
      <label for="{uid}-{i}">{item.label}</label>
    </div>
  {/each}
</RadioGroup.Root>
