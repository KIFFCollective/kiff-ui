<script lang="ts">
  import type { Component } from "svelte";

  type Feature = { title: string; description: string; icon?: Component<any> };
  type Props = { items: Feature[] };
  let { items }: Props = $props();
</script>

<ul class="kiff-features">
  {#each items as item (item.title)}
    <li>
      <div class="kiff-card kiff-feature">
        {#if item.icon}
          <span class="kiff-feature__icon"><item.icon aria-hidden="true" /></span>
        {/if}
        <h3>{item.title}</h3>
        <p>{item.description}</p>
      </div>
    </li>
  {/each}
</ul>
