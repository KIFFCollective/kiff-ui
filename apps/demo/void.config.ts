import { defineConfig } from "void/config";
import { themeInitScript } from "@kiffcollective/ui/theme";

export default defineConfig({
  worker: { compatibility_date: "2026-11-24" },
  cloudflare: {
    name: "kiff-ui-demo",
    workers_dev: true,
    preview_urls: false,
    routes: [],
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
    ],
    // Applies a saved theme before first paint, so there is no flash.
    script: [{ innerHTML: themeInitScript }],
  },
});
