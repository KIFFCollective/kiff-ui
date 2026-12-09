<script lang="ts">
  import { onMount } from "svelte";
  import { Accordion } from "bits-ui";

  type Item = { value: string; title: string; content: string };
  type Props = { items: Item[]; type?: "single" | "multiple" };
  let { items, type = "single" }: Props = $props();

  // Progressive enhancement. The server (and a browser without scripts) gets native
  // <details> elements, which already open and close with no JavaScript. Once the page
  // is running, Bits UI takes over for the animations and arrow-key navigation.
  let mounted = $state(false);
  onMount(() => (mounted = true));
</script>

<div class="kiff-accordion">
  {#if mounted}
    {#if type === "single"}
      <Accordion.Root type="single">
        {@render bitsItems()}
      </Accordion.Root>
    {:else}
      <Accordion.Root type="multiple">
        {@render bitsItems()}
      </Accordion.Root>
    {/if}
  {:else}
    {#each items as item (item.value)}
      <details>
        <summary>{item.title}</summary>
        <p class="kiff-accordion__panel">{item.content}</p>
      </details>
    {/each}
  {/if}
</div>

{#snippet bitsItems()}
  {#each items as item (item.value)}
    <Accordion.Item value={item.value}>
      <Accordion.Header level={3}>
        <Accordion.Trigger>{item.title}</Accordion.Trigger>
      </Accordion.Header>
      <Accordion.Content>
        <div>{item.content}</div>
      </Accordion.Content>
    </Accordion.Item>
  {/each}
{/snippet}
