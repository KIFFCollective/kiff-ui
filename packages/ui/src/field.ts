import { getContext, setContext } from "svelte";

/** What `Field` hands to the control inside it, so the caller does not wire it by hand. */
export type FieldControl = {
  readonly id: string;
  readonly "aria-describedby": string | undefined;
  readonly "aria-invalid": true | undefined;
  readonly "aria-required": true | undefined;
};

const KEY = Symbol("kiff-field");

export function setField(control: FieldControl): void {
  setContext(KEY, control);
}

/** Undefined outside a `Field`. Call it while the component is being set up. */
export function getField(): FieldControl | undefined {
  return getContext<FieldControl | undefined>(KEY);
}
