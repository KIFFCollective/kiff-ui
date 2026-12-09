<script lang="ts">
  import X from "@lucide/svelte/icons/x";
  import { toast, type ToastItem } from "../toast.svelte.ts";
</script>

<!-- Render once, in the root layout. New toasts are announced politely. -->
<section class="kiff-toaster" aria-live="polite" aria-label="Notifications">
  {#each toast.items as item (item.id)}
    {@render one(item)}
  {/each}
</section>

{#snippet one(item: ToastItem)}
  <div
    class="kiff-toast kiff-toast--{item.variant}"
    role={item.variant === "danger" ? "alert" : "status"}
    {@attach (node) => {
      // Close after the set time, but never while the pointer or keyboard focus is on it.
      if (item.duration === 0) return;
      let timer: ReturnType<typeof setTimeout>;
      const start = () => (timer = setTimeout(() => toast.dismiss(item.id), item.duration));
      const stop = () => clearTimeout(timer);
      start();
      node.addEventListener("pointerenter", stop);
      node.addEventListener("focusin", stop);
      node.addEventListener("pointerleave", () => (stop(), start()));
      node.addEventListener("focusout", () => (stop(), start()));
      return stop;
    }}
  >
    <div class="kiff-toast__text">
      <div class="kiff-toast__title">{item.title}</div>
      {#if item.description}<div class="kiff-toast__description">{item.description}</div>{/if}
    </div>
    <button type="button" class="kiff-button kiff-button--ghost kiff-button--icon kiff-button--sm" aria-label="Dismiss" onclick={() => toast.dismiss(item.id)}>
      <X aria-hidden="true" size={16} />
    </button>
  </div>
{/snippet}
