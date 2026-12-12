export type ToastVariant = "neutral" | "success" | "danger" | "warning" | "info";

export type ToastItem = {
  id: number;
  title: string;
  description?: string;
  variant: ToastVariant;
  /** Milliseconds before it closes by itself. 0 keeps it until dismissed. */
  duration: number;
};

export declare class ToastStore {
  items: ToastItem[];
  show(input: {
    title: string;
    description?: string;
    variant?: ToastVariant;
    duration?: number;
  }): number;
  dismiss(id: number): void;
}

export declare const toast: ToastStore;
