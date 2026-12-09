<script lang="ts">
  import { onMount } from "svelte";
  import Check from "@lucide/svelte/icons/check";
  import Minus from "@lucide/svelte/icons/minus";
  import Accordion from "./Accordion.svelte";
  import Alert from "./Alert.svelte";
  import Badge from "./Badge.svelte";
  import Button from "./Button.svelte";
  import Section from "./Section.svelte";

  type Tier = {
    name: string;
    description: string;
    /** Price strings, already formatted. Use the same text for both when it is free. */
    price: { monthly: string; yearly: string };
    /** Shown after the price. */
    period?: { monthly: string; yearly: string };
    features: string[];
    cta: { label: string; href: string };
    featured?: boolean;
    badge?: string;
  };
  /** One row of the comparison table. One value per tier, in order: true, false or text. */
  type CompareRow = { feature: string; values: (boolean | string)[] };
  type Faq = { value: string; title: string; content: string };

  type Props = {
    title: string;
    lead?: string;
    tiers: Tier[];
    compare: CompareRow[];
    faqs: Faq[];
    note?: string;
  };
  let { title, lead, tiers, compare, faqs, note }: Props = $props();

  // The billing switch needs scripts, so it appears after mount. Until then the page
  // shows monthly prices, which is a complete page on its own.
  let billing = $state<"monthly" | "yearly">("monthly");
  let mounted = $state(false);
  onMount(() => (mounted = true));
</script>

<div class="kiff-pricing">
  <Section>
    <div class="kiff-section__header" style="margin-inline:auto;text-align:center">
      <h1 style="font-size:var(--kiff-text-3xl)">{title}</h1>
      {#if lead}<p>{lead}</p>{/if}
    </div>

    <div class="kiff-pricing__toolbar" hidden={!mounted}>
      <div class="kiff-segmented" role="group" aria-label="Billing period">
        <button type="button" aria-pressed={billing === "monthly"} onclick={() => (billing = "monthly")}>Monthly</button>
        <button type="button" aria-pressed={billing === "yearly"} onclick={() => (billing = "yearly")}>Yearly</button>
      </div>
      <Badge variant="success">Yearly: placeholder discount</Badge>
    </div>

    <ul class="kiff-tiers">
      {#each tiers as tier (tier.name)}
        {@const other = billing === "monthly" ? "yearly" : "monthly"}
        <li>
          <section class={["kiff-card kiff-tier", tier.featured && "kiff-tier--featured"]} aria-labelledby="tier-{tier.name}">
            <h2 id="tier-{tier.name}">
              {tier.name}
              {#if tier.badge}<Badge variant="accent">{tier.badge}</Badge>{/if}
            </h2>
            <p class="kiff-text-muted" style="margin:0">{tier.description}</p>
            <p class="kiff-tier__price">
              <span class="kiff-tier__amount">{tier.price[billing]}</span>
              {#if tier.period}<span class="kiff-tier__period">{tier.period[billing]}</span>{/if}
            </p>
            {#if tier.price.monthly !== tier.price.yearly}
              <p class="kiff-tier__alt">or {tier.price[other]} {tier.period?.[other]}</p>
            {/if}
            <ul class="kiff-tier__features">
              {#each tier.features as feature (feature)}
                <li><Check aria-hidden="true" /><span>{feature}</span></li>
              {/each}
            </ul>
            <Button href={tier.cta.href} variant={tier.featured ? "primary" : "secondary"}>{tier.cta.label}</Button>
          </section>
        </li>
      {/each}
    </ul>

    {#if note}
      <div class="kiff-pricing__note"><Alert variant="info">{note}</Alert></div>
    {/if}
  </Section>

  <Section title="Compare plans" id="compare">
    <!-- svelte-ignore a11y_no_noninteractive_tabindex (a scrollable region must be focusable) -->
    <div class="kiff-compare-wrap" role="region" aria-label="Plan comparison, scrolls sideways on small screens" tabindex="0">
      <table class="kiff-compare">
        <thead>
          <tr>
            <th scope="col"><span class="kiff-visually-hidden">Feature</span></th>
            {#each tiers as tier (tier.name)}<th scope="col" style="text-align:center">{tier.name}</th>{/each}
          </tr>
        </thead>
        <tbody>
          {#each compare as row (row.feature)}
            <tr>
              <th scope="row">{row.feature}</th>
              {#each row.values as value, i (i)}
                <td>
                  {#if value === true}
                    <Check /><span class="kiff-visually-hidden">Included</span>
                  {:else if value === false}
                    <span class="kiff-compare__no"><Minus /></span><span class="kiff-visually-hidden">Not included</span>
                  {:else}
                    {value}
                  {/if}
                </td>
              {/each}
            </tr>
          {/each}
        </tbody>
      </table>
    </div>
  </Section>

  <Section title="Questions" id="faq" narrow>
    <Accordion items={faqs} />
  </Section>
</div>
