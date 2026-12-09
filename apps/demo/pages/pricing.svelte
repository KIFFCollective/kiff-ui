<script lang="ts">
  import { PricingPage } from "@kiffcollective/ui";
  import SiteShell from "../client/SiteShell.svelte";

  // Every price and feature on this page is a placeholder for layout purposes.
  const tiers = [
    {
      name: "Self-host",
      description: "Run it yourself, on your own account.",
      price: { monthly: "Free", yearly: "Free" },
      features: ["All features", "Your own Cloudflare account", "Community support", "Updates from the repository"],
      cta: { label: "Read the setup guide", href: "https://github.com/KIFFCollective" },
    },
    {
      name: "Hosted Starter",
      description: "We run it for you. Good for one person or a small team.",
      price: { monthly: "€9", yearly: "€90" },
      period: { monthly: "a month", yearly: "a year" },
      features: ["Everything in Self-host", "Managed hosting and backups", "Email support"],
      cta: { label: "Choose Starter", href: "#" },
      featured: true,
      badge: "Placeholder",
    },
    {
      name: "Hosted Team",
      description: "More room and a faster reply when you need help.",
      price: { monthly: "€29", yearly: "€290" },
      period: { monthly: "a month", yearly: "a year" },
      features: ["Everything in Starter", "More members and storage", "Priority email support"],
      cta: { label: "Choose Team", href: "#" },
    },
  ];

  const compare = [
    { feature: "All app features", values: [true, true, true] },
    { feature: "Managed hosting", values: [false, true, true] },
    { feature: "Automatic backups", values: [false, true, true] },
    { feature: "Members", values: ["Unlimited", "3", "15"] },
    { feature: "Support", values: ["Community", "Email", "Priority email"] },
  ];

  const faqs = [
    { value: "free", title: "Is the software really free?", content: "Yes. KIFF apps are free software. You can run, study, change and share them." },
    { value: "why", title: "Why would I pay for hosting?", content: "Hosted plans are for people who prefer not to run the app themselves. They fund the work on the project." },
    { value: "leave", title: "Can I move from hosted to self-hosted later?", content: "That is the plan. Your data should be exportable, so you are never locked in. (Placeholder answer.)" },
    { value: "final", title: "Are these prices final?", content: "No. All prices and plans on this page are placeholders for the layout." },
  ];
</script>

<SiteShell current="/pricing">
  <PricingPage
    title="Simple pricing"
    lead="Run it yourself for free, or let us host it."
    {tiers}
    {compare}
    {faqs}
    note="Hosted plans are for people who prefer not to self-host. Pricing is not final."
  />
</SiteShell>
