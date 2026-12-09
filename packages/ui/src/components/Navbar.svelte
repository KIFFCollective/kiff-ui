<script lang="ts">
  import type { Snippet } from "svelte";
  import { onMount } from "svelte";
  import { Dialog } from "bits-ui";
  import Menu from "@lucide/svelte/icons/menu";
  import X from "@lucide/svelte/icons/x";
  import { cx, isCurrent, type NavLink } from "../utils.ts";

  type Props = {
    /** Logo and name. Rendered inside a link to brandHref. */
    brand: Snippet;
    brandHref?: string;
    links?: NavLink[];
    /** The current path, for aria-current. For example "/pricing". */
    current?: string;
    /** Right side: theme toggle, sign-in button and so on. */
    actions?: Snippet;
    /** Before the brand. The dashboard puts its sidebar buttons here. */
    leading?: Snippet;
    /** Stretch to the full window width instead of the page container. */
    full?: boolean;
  };
  let { brand, brandHref = "/", links = [], current = "", actions, leading, full = false }: Props = $props();

  // Links are plain <a> elements and work with no JavaScript. Once mounted, narrow
  // screens swap them for a menu button that opens a drawer.
  let mounted = $state(false);
  let open = $state(false);
  onMount(() => (mounted = true));
</script>

<header class={cx("kiff-navbar", full && "kiff-navbar--full")} data-js={mounted ? "" : undefined}>
  <div class="kiff-navbar__inner">
    {@render leading?.()}
    <a class="kiff-navbar__brand" href={brandHref}>{@render brand()}</a>
    {#if links.length}
      <nav aria-label="Main">
        <ul class="kiff-navbar__links">
          {#each links as link (link.href)}
            <li>
              <a class="kiff-navlink" href={link.href} aria-current={isCurrent(link.href, current) ? "page" : undefined}>{link.label}</a>
            </li>
          {/each}
        </ul>
      </nav>
    {/if}
    <div class="kiff-navbar__actions">
      {@render actions?.()}
      {#if links.length && mounted}
        <Dialog.Root bind:open>
          <Dialog.Trigger class="kiff-button kiff-button--ghost kiff-button--icon kiff-navbar__menu-button" aria-label="Open menu">
            <Menu aria-hidden="true" size={20} />
          </Dialog.Trigger>
          <Dialog.Portal>
            <Dialog.Overlay />
            <Dialog.Content class="kiff-drawer">
              <div class="kiff-drawer__header">
                <Dialog.Title style="margin:0;font-size:var(--kiff-text-md)">Menu</Dialog.Title>
                <Dialog.Close class="kiff-button kiff-button--ghost kiff-button--icon" aria-label="Close menu">
                  <X aria-hidden="true" size={20} />
                </Dialog.Close>
              </div>
              <Dialog.Description class="kiff-visually-hidden">Site navigation</Dialog.Description>
              <nav class="kiff-drawer__body" aria-label="Main">
                <ul class="kiff-drawer__links">
                  {#each links as link (link.href)}
                    <li>
                      <a class="kiff-navlink" href={link.href} aria-current={isCurrent(link.href, current) ? "page" : undefined} onclick={() => (open = false)}>{link.label}</a>
                    </li>
                  {/each}
                </ul>
              </nav>
            </Dialog.Content>
          </Dialog.Portal>
        </Dialog.Root>
      {/if}
    </div>
  </div>
</header>
