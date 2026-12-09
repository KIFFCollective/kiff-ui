import type { Component } from "svelte";

/** Shared prop types, in one place so components and apps can import them. */

export type SelectOption = { value: string; label: string; disabled?: boolean };

export type MenuItem =
  | { label: string; onSelect?: () => void; href?: string; danger?: boolean; disabled?: boolean }
  | { separator: true };

export type SidebarItem = { href: string; label: string; icon?: Component<any> };
export type SidebarGroup = { label: string; items: SidebarItem[]; collapsible?: boolean };

export type FooterColumn = { title: string; links: { href: string; label: string }[] };
