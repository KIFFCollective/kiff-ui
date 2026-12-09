<script lang="ts">
  import { Checkbox } from "bits-ui";
  import Check from "@lucide/svelte/icons/check";
  import Minus from "@lucide/svelte/icons/minus";

  type Props = {
    label: string;
    checked?: boolean;
    indeterminate?: boolean;
    disabled?: boolean;
    name?: string;
    value?: string;
  };
  const uid = $props.id();
  let { label, checked = $bindable(false), indeterminate = $bindable(false), disabled = false, name, value }: Props = $props();
</script>

<div class="kiff-check">
  <Checkbox.Root id={uid} bind:checked bind:indeterminate {disabled} {name} {value}>
    {#snippet children({ checked, indeterminate })}
      {#if indeterminate}<Minus aria-hidden="true" />{:else if checked}<Check aria-hidden="true" />{/if}
    {/snippet}
  </Checkbox.Root>
  <label for={uid}>{label}</label>
</div>
