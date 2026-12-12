/**
 * A small toast store. Bits UI has no toast, and a toast is only a list of messages
 * that go away, so this is that and nothing more. Render <Toaster /> once in the
 * app's root layout, then call `toast.show(...)` from anywhere in the browser.
 *
 * Plain JavaScript on purpose, with types in toast.svelte.d.ts. Vite's dependency
 * pre-bundler cannot parse TypeScript in a `.svelte.ts` file from an installed
 * package, and that breaks `vp dev` in every app that installs the kit.
 */
class ToastStore {
  /** @type {import("./toast.svelte.js").ToastItem[]} */
  items = $state([]);
  #next = 1;

  /** @param {Parameters<import("./toast.svelte.js").ToastStore["show"]>[0]} input */
  show(input) {
    const id = this.#next++;
    this.items.push({ variant: "neutral", duration: 6000, ...input, id });
    return id;
  }

  /** @param {number} id */
  dismiss(id) {
    this.items = this.items.filter((t) => t.id !== id);
  }
}

export const toast = new ToastStore();
