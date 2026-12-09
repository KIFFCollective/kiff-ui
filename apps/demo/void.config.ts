import { defineConfig } from "void/config";

export default defineConfig({
  worker: { compatibility_date: "2026-11-24" },
  // State the traffic settings so deploys and `void secret put` agree (TECH_STACK trap 9.22).
  cloudflare: {
    name: "kiff-ui-demo",
    workers_dev: true,
    preview_urls: false,
    routes: [],
  },
});
