<script lang="ts">
  import type { Snippet } from "svelte";

  import type { FooterColumn } from "../types.ts";

  type Props = {
    brand?: Snippet;
    tagline?: string;
    /** Replaces the default columns. See defaultFooterColumns for the shape. */
    columns?: FooterColumn[];
    /** Each app puts its own licence text here. */
    licence?: Snippet;
    /** Anything else for the bottom row, such as a version number. */
    legal?: Snippet;
    githubUrl?: string;
    docsUrl?: string;
    licenceUrl?: string;
    openCollectiveUrl?: string;
  };

  let {
    brand,
    tagline,
    columns,
    licence,
    legal,
    githubUrl = "https://github.com/KIFFCollective",
    docsUrl = "https://github.com/KIFFCollective/kiff-ui#readme",
    licenceUrl = "https://www.gnu.org/licenses/agpl-3.0.html",
    openCollectiveUrl = "https://opencollective.com/kiff",
  }: Props = $props();

  let cols = $derived(
    columns ?? [
      {
        title: "Project",
        links: [
          { href: githubUrl, label: "GitHub" },
          { href: docsUrl, label: "Documentation" },
          { href: licenceUrl, label: "Licence" },
        ],
      },
      {
        title: "Community",
        links: [{ href: openCollectiveUrl, label: "Open Collective" }],
      },
    ],
  );
</script>

<footer class="kiff-footer">
  <div class="kiff-footer__inner">
    <div class="kiff-footer__top">
      <div class="kiff-footer__brand">
        {@render brand?.()}
        {#if tagline}<p>{tagline}</p>{/if}
      </div>
      <nav class="kiff-footer__columns" aria-label="Footer">
        {#each cols as col (col.title)}
          <div>
            <h2>{col.title}</h2>
            <ul>
              {#each col.links as link (link.href)}
                <li><a href={link.href}>{link.label}</a></li>
              {/each}
            </ul>
          </div>
        {/each}
      </nav>
    </div>
    <div class="kiff-footer__bottom">
      <p>
        <strong>Free software, kept free.</strong>
        <a href={openCollectiveUrl}>Support KIFF on Open Collective</a>.
      </p>
      {#if licence}<p>{@render licence()}</p>{/if}
      {#if legal}<p>{@render legal()}</p>{/if}
    </div>
  </div>
</footer>
