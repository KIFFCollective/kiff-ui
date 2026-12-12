<script lang="ts">
  import type { Snippet } from "svelte";
  import { onMount } from "svelte";
  import { Dialog } from "bits-ui";
  import Menu from "@lucide/svelte/icons/menu";
  import PanelLeft from "@lucide/svelte/icons/panel-left";
  import X from "@lucide/svelte/icons/x";
  import Navbar from "./Navbar.svelte";
  import Sidebar from "./Sidebar.svelte";
  import type { SidebarGroup } from "../types.ts";
  import type { NavLink } from "../utils.ts";

  type Props = {
    groups: SidebarGroup[];
    current?: string;
    brand: Snippet;
    brandHref?: string;
    /** Optional links in the top bar. */
    links?: NavLink[];
    actions?: Snippet;
    /** Bottom of the sidebar and of the drawer, for things like Sign out. */
    sidebarFooter?: Snippet<[{ rail: boolean }]>;
    children: Snippet;
  };
  let { groups, current = "", brand, brandHref = "/", links = [], actions, sidebarFooter, children }: Props = $props();

  // Wide screens: the sidebar can shrink to an icon rail. Narrow screens: it becomes a
  // drawer. Without scripts it stays in the page as a plain list of links.
  let mounted = $state(false);
  let collapsed = $state(false);
  // An icon rail needs an icon on every item, so without them it is not offered.
  let railable = $derived(groups.every((g) => g.items.every((i) => i.icon)));
  let rail = $derived(collapsed && railable);
  let drawer = $state(false);
  onMount(() => (mounted = true));
</script>

<div class="kiff-dashboard" data-js={mounted ? "" : undefined} data-rail={rail ? "" : undefined}>
  <a class="kiff-skip-link" href="#main">Skip to main content</a>
  <Navbar {brand} {brandHref} {links} {current} {actions} full>
    {#snippet leading()}
      <button type="button" class="kiff-button kiff-button--ghost kiff-button--icon kiff-dashboard__toggle kiff-dashboard__toggle--drawer" aria-label="Open sidebar menu" aria-haspopup="dialog" aria-expanded={drawer} onclick={() => (drawer = true)}>
        <Menu aria-hidden="true" size={20} />
      </button>
      {#if railable}
        <button type="button" class="kiff-button kiff-button--ghost kiff-button--icon kiff-dashboard__toggle kiff-dashboard__toggle--rail" aria-label={rail ? "Expand sidebar" : "Collapse sidebar to icons"} aria-pressed={rail} onclick={() => (collapsed = !collapsed)}>
        <PanelLeft aria-hidden="true" size={20} />
      </button>
      {/if}
    {/snippet}
  </Navbar>

  <div class="kiff-dashboard__body">
    <aside class="kiff-dashboard__sidebar" aria-label="Sidebar">
      <Sidebar {groups} {current} {rail} />
      {#if sidebarFooter}<div class="kiff-dashboard__sidebar-footer">{@render sidebarFooter({ rail })}</div>{/if}
    </aside>
    <main id="main" class="kiff-dashboard__main" tabindex="-1">
      {@render children()}
    </main>
  </div>

  {#if mounted}
    <Dialog.Root bind:open={drawer}>
      <Dialog.Portal>
        <Dialog.Overlay />
        <Dialog.Content class="kiff-drawer">
          <div class="kiff-drawer__header">
            <Dialog.Title style="margin:0;font-size:var(--kiff-text-md)">Dashboard menu</Dialog.Title>
            <Dialog.Close class="kiff-button kiff-button--ghost kiff-button--icon" aria-label="Close menu">
              <X aria-hidden="true" size={20} />
            </Dialog.Close>
          </div>
          <Dialog.Description class="kiff-visually-hidden">Dashboard navigation</Dialog.Description>
          <div class="kiff-drawer__body">
            <Sidebar {groups} {current} label="Dashboard menu" />
            {#if sidebarFooter}<div class="kiff-dashboard__sidebar-footer">{@render sidebarFooter({ rail: false })}</div>{/if}
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  {/if}
</div>
