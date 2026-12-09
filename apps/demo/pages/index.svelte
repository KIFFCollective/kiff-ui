<script lang="ts">
  import Zap from "@lucide/svelte/icons/zap";
  import ShieldCheck from "@lucide/svelte/icons/shield-check";
  import Layers from "@lucide/svelte/icons/layers";
  import Palette from "@lucide/svelte/icons/palette";
  import Accessibility from "@lucide/svelte/icons/accessibility";
  import Gauge from "@lucide/svelte/icons/gauge";
  import { Badge, Button, CallToAction, FeatureGrid, Hero, Section, StatCard } from "@kiffcollective/ui";
  import SiteShell from "../client/SiteShell.svelte";

  const features = [
    { icon: Palette, title: "Plain CSS, in layers", description: "One stylesheet with design tokens, a small base and component classes. Light and dark themes come from the same variables." },
    { icon: Layers, title: "Layouts that work everywhere", description: "Landing, dashboard and pricing layouts that fit a 360px phone and a wide monitor." },
    { icon: Accessibility, title: "Accessible by default", description: "Visible focus, 4.5:1 text contrast in both themes, reduced motion, and 44px touch targets on phones." },
    { icon: Zap, title: "Works without JavaScript", description: "Navigation, sorting, searching and paging are real links and forms. Scripts only add comfort." },
    { icon: ShieldCheck, title: "Behaviour from Bits UI", description: "Dialogs, menus, selects and tabs use headless Bits UI parts. We only write the look." },
    { icon: Gauge, title: "Small on the wire", description: "No CSS framework and no runtime styling. The pages in this demo ship a few kilobytes of CSS." },
  ];
</script>

<SiteShell current="/">
  <Hero
    fill
    eyebrow="Experiment"
    title="One look and feel for every KIFF app"
    lead="A shared UI kit made of plain CSS, Svelte 5 components and a few ready-made layouts. This site shows all of it."
  >
    {#snippet actions()}
      <Button variant="primary" size="lg" href="/components">See the components</Button>
      <Button size="lg" href="/dashboard">Open the dashboard</Button>
    {/snippet}
    {#snippet visual()}
      <!-- A real preview made from kit parts. It is a picture, so it is hidden from assistive tech and has no tab stops. -->
      <div class="preview kiff-card" aria-hidden="true" inert>
        <div class="preview__bar">
          <Badge variant="success">Live</Badge>
          <span class="kiff-text-muted">Same kit, any KIFF app</span>
        </div>
        <div class="preview__stats">
          <StatCard label="Requests" value="1.28M" change="+12.5%" trend="up" icon={Gauge} />
          <StatCard label="Active projects" value="119" change="+4" trend="up" icon={Layers} />
          <StatCard label="Error rate" value="0.42%" change="-0.08%" trend="up" icon={ShieldCheck} />
        </div>
      </div>
    {/snippet}
  </Hero>

  <Section title="What is in the kit" lead="Everything an app needs to look like it belongs with the others." id="features">
    <FeatureGrid items={features} />
  </Section>

  <Section id="cta">
    <CallToAction title="Try it in your app" text="Import one stylesheet, add the components you need, and the rest follows. The README explains each step.">
      <Button variant="primary" href="/tokens">Browse the tokens</Button>
      <Button href="/pricing">See the pricing layout</Button>
    </CallToAction>
  </Section>
</SiteShell>

<style>
  .preview {
    max-inline-size: 44rem;
    margin-inline: auto;
    display: grid;
    gap: var(--kiff-space-4);
    box-shadow: var(--kiff-shadow-md);
  }
  .preview__bar {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: var(--kiff-space-2) var(--kiff-space-4);
    font-size: var(--kiff-text-sm);
  }
  .preview__stats {
    display: grid;
    gap: var(--kiff-space-3);
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 11rem), 1fr));
  }
</style>
