<script lang="ts">
  import type { Component } from "svelte";
  import ArrowUpRight from "@lucide/svelte/icons/arrow-up-right";
  import ArrowDownRight from "@lucide/svelte/icons/arrow-down-right";
  import Minus from "@lucide/svelte/icons/minus";

  type Props = {
    label: string;
    value: string;
    /** For example "+12.5%". The sign and arrow carry the meaning, not only the colour. */
    change?: string;
    trend?: "up" | "down" | "flat";
    hint?: string;
    icon?: Component<any>;
  };
  let { label, value, change, trend = "flat", hint, icon: Icon }: Props = $props();
  let TrendIcon = $derived(trend === "up" ? ArrowUpRight : trend === "down" ? ArrowDownRight : Minus);
</script>

<div class="kiff-card kiff-stat">
  <p class="kiff-stat__label" style="margin:0">
    <span>{label}</span>
    {#if Icon}<Icon aria-hidden="true" size={18} />{/if}
  </p>
  <p class="kiff-stat__value" style="margin:0">{value}</p>
  {#if change}
    <p class="kiff-stat__change" data-trend={trend} style="margin:0">
      <TrendIcon aria-hidden="true" />
      <span>{change}</span>
      {#if hint}<span class="kiff-text-muted" style="font-weight:400">{hint}</span>{/if}
    </p>
  {/if}
</div>
