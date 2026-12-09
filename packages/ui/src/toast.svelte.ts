/**
 * A small toast store. Bits UI has no toast, and a toast is only a list of messages
 * that go away, so this is that and nothing more. Render <Toaster /> once in the
 * app's root layout, then call `toast.show(...)` from anywhere in the browser.
 */
export type ToastVariant = "neutral" | "success" | "danger" | "warning" | "info";

export type ToastItem = {
  id: number;
  title: string;
  description?: string;
  variant: ToastVariant;
  /** Milliseconds before it closes by itself. 0 keeps it until dismissed. */
  duration: number;
};

class ToastStore {
  items = $state<ToastItem[]>([]);
  #next = 1;

  show(input: {
    title: string;
    description?: string;
    variant?: ToastVariant;
    duration?: number;
  }): number {
    const id = this.#next++;
    this.items.push({ variant: "neutral", duration: 6000, ...input, id });
    return id;
  }

  dismiss(id: number): void {
    this.items = this.items.filter((t) => t.id !== id);
  }
}

export const toast = new ToastStore();
