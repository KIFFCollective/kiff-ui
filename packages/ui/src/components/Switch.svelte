<script lang="ts">
  import { Switch } from "bits-ui";

  type Props = { label: string; checked?: boolean; disabled?: boolean; name?: string };
  const uid = $props.id();
  let { label, checked = $bindable(false), disabled = false, name }: Props = $props();
</script>

<div class="kiff-check">
  <Switch.Root id={uid} bind:checked {disabled} {name}>
    <Switch.Thumb />
  </Switch.Root>
  <label for={uid}>{label}</label>
</div>
