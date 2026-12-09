<script lang="ts">
  import type { Snippet } from "svelte";

  type Crumb = { label: string; href?: string };
  type Props = { title: string; description?: string; breadcrumbs?: Crumb[]; actions?: Snippet };
  let { title, description, breadcrumbs = [], actions }: Props = $props();
</script>

<div class="kiff-page-header">
  <div class="kiff-page-header__text">
    {#if breadcrumbs.length}
      <nav class="kiff-breadcrumb" aria-label="Breadcrumb">
        <ol>
          {#each breadcrumbs as crumb, i (i)}
            <li>
              {#if crumb.href && i < breadcrumbs.length - 1}
                <a href={crumb.href}>{crumb.label}</a>
              {:else}
                <span aria-current="page">{crumb.label}</span>
              {/if}
            </li>
          {/each}
        </ol>
      </nav>
    {/if}
    <h1>{title}</h1>
    {#if description}<p>{description}</p>{/if}
  </div>
  {#if actions}<div class="kiff-page-header__actions">{@render actions()}</div>{/if}
</div>
