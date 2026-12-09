<script lang="ts">
  import type { Snippet } from "svelte";
  import { Dialog } from "bits-ui";
  import X from "@lucide/svelte/icons/x";

  type Props = {
    open?: boolean;
    title: string;
    description?: string;
    /** Text of the button that opens the dialog. Leave out to open it with `open` yourself. */
    triggerLabel?: string;
    triggerVariant?: "primary" | "secondary" | "ghost" | "danger";
    children?: Snippet;
    /** Buttons at the bottom. Use <Dialog.Close> from bits-ui, or your own, to close. */
    footer?: Snippet<[{ close: () => void }]>;
  };
  let { open = $bindable(false), title, description, triggerLabel, triggerVariant = "secondary", children, footer }: Props = $props();
</script>

<Dialog.Root bind:open>
  {#if triggerLabel}
    <Dialog.Trigger class="kiff-button kiff-button--{triggerVariant}">{triggerLabel}</Dialog.Trigger>
  {/if}
  <Dialog.Portal>
    <Dialog.Overlay />
    <Dialog.Content>
      <Dialog.Title>{title}</Dialog.Title>
      {#if description}
        <Dialog.Description>{description}</Dialog.Description>
      {:else}
        <Dialog.Description class="kiff-visually-hidden">{title}</Dialog.Description>
      {/if}
      {@render children?.()}
      {#if footer}
        <div class="kiff-dialog__footer">{@render footer({ close: () => (open = false) })}</div>
      {/if}
      <Dialog.Close class="kiff-button kiff-button--ghost kiff-button--icon kiff-dialog__close" aria-label="Close">
        <X aria-hidden="true" size={18} />
      </Dialog.Close>
    </Dialog.Content>
  </Dialog.Portal>
</Dialog.Root>
