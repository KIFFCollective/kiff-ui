import { defineConfig } from "void/config";
import { themeInitScript } from "@kiffcollective/ui/theme";

export default defineConfig({
  worker: { compatibility_date: "2026-11-24" },
  cloudflare: {
    name: "kiff-ui-demo",
    workers_dev: false,
    preview_urls: false,
    routes: [{ pattern: "ui.kiff.website", custom_domain: true }],
  },
  head: {
    titleTemplate: "%s · KIFF UI",
    htmlAttrs: { lang: "en" },
    meta: [
      { charset: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      // Tells the browser both themes are supported, so it does not flash white in dark mode.
      { name: "color-scheme", content: "light dark" },
      {
        name: "description",
        content:
          "KIFF UI: plain CSS layers, Svelte 5 components on Bits UI, page layouts and a server-driven data table. A demo of every piece.",
      },
      { name: "theme-color", content: "#6159e1" },
      { name: "robots", content: "index,follow" },
    ],
    link: [
      {
        rel: "icon",
        type: "image/svg+xml",
        href: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 28 28'%3E%3Crect width='28' height='28' rx='7' fill='%236159e1'/%3E%3Cpath d='M9 7v14M9 14.5 18 7M12.5 12.2 18.5 21' stroke='white' stroke-width='2.4' stroke-linecap='round' fill='none'/%3E%3C/svg%3E",
      },
    ],
    // Applies a saved theme before first paint, so there is no flash.
    script: [{ innerHTML: themeInitScript }],
  },
});
