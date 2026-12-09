<script lang="ts">
  import type { Snippet } from "svelte";
  import { Button, Footer, LandingLayout, Navbar, ThemeToggle } from "@kiffcollective/ui";
  import Brand from "./Brand.svelte";
  import { SITE_LINKS } from "./site.ts";

  let { current, children }: { current: string; children: Snippet } = $props();
</script>

<LandingLayout>
  {#snippet header()}
    <Navbar links={SITE_LINKS} {current}>
      {#snippet brand()}<Brand />{/snippet}
      {#snippet actions()}
        <ThemeToggle />
        <Button variant="primary" size="sm" href="/dashboard">Sign in</Button>
      {/snippet}
    </Navbar>
  {/snippet}

  {@render children()}

  {#snippet footer()}
    <Footer tagline="This is a demo of the KIFF UI kit: plain CSS, layouts and components shared by KIFF apps. All data is made up.">
      {#snippet brand()}<span class="kiff-navbar__brand"><Brand /></span>{/snippet}
      {#snippet licence()}
        This demo is free software under the GNU AGPL, version 3 or later.
      {/snippet}
    </Footer>
  {/snippet}
</LandingLayout>
