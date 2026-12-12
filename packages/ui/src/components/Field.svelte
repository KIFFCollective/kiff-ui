<script lang="ts">
  import type { Snippet } from "svelte";
  import { setField } from "../field.ts";

  type Props = {
    label: string;
    hint?: string;
    error?: string;
    required?: boolean;
    /** Use a stable id when the server renders the field. Defaults to a generated one. */
    id?: string;
    class?: string;
    /**
     * One control. `Input`, `Textarea`, `Select` and `Combobox` pick up the id, description
     * and error state by themselves. A plain element uses these values.
     */
    children: Snippet<[{ id: string; describedby: string | undefined; invalid: boolean }]>;
  };
  const uid = $props.id();
  let { label, hint, error, required = false, id: idProp, class: className, children }: Props = $props();

  let id = $derived(idProp ?? `${uid}-control`);
  let describedby = $derived([hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(" ") || undefined);

  setField({
    get id() {
      return id;
    },
    get "aria-describedby"() {
      return describedby;
    },
    get "aria-invalid"() {
      return error ? true : undefined;
    },
    get "aria-required"() {
      return required ? true : undefined;
    },
  });
</script>

<div class={["kiff-field", className]} data-invalid={error ? "" : undefined}>
  <label class="kiff-label" for={id}>
    {label}{#if required}<span class="kiff-label__required" aria-hidden="true"> *</span>{/if}
  </label>
  {@render children({ id, describedby, invalid: Boolean(error) })}
  {#if hint}<p class="kiff-hint" id="{id}-hint">{hint}</p>{/if}
  {#if error}<p class="kiff-error" id="{id}-error" role="alert">{error}</p>{/if}
</div>
