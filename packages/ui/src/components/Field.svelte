<script lang="ts">
  import type { Snippet } from "svelte";

  type Props = {
    label: string;
    hint?: string;
    error?: string;
    required?: boolean;
    /** Use a stable id when the server renders the field. Defaults to a generated one. */
    id?: string;
    class?: string;
    /** Receives what the control needs: its id, aria-describedby and whether it is invalid. */
    children: Snippet<[{ id: string; describedby: string | undefined; invalid: boolean }]>;
  };
  const uid = $props.id();
  let { label, hint, error, required = false, id: idProp, class: className, children }: Props = $props();

  let id = $derived(idProp ?? `${uid}-control`);
  let describedby = $derived([hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(" ") || undefined);
</script>

<div class={["kiff-field", className]} data-invalid={error ? "" : undefined}>
  <label class="kiff-label" for={id}>
    {label}{#if required}<span class="kiff-label__required" aria-hidden="true"> *</span>{/if}
  </label>
  {@render children({ id, describedby, invalid: Boolean(error) })}
  {#if hint}<p class="kiff-hint" id="{id}-hint">{hint}</p>{/if}
  {#if error}<p class="kiff-error" id="{id}-error">{error}</p>{/if}
</div>
