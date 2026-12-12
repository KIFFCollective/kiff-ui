// Screenshots, accessibility check (axe-core) and asset sizes for every demo page.
//
// Playwright and axe-core are NOT dependencies of this repo. Install them somewhere
// else and point AUDIT_MODULES at that folder:
//
//   mkdir ../kiff-audit && cd ../kiff-audit && npm init -y && npm i playwright axe-core
//   npx playwright install chromium
//   AUDIT_MODULES=../kiff-audit/node_modules node scripts/audit.mjs http://localhost:4173 ./audit-out
//
// Start the demo first: `pnpm --filter @kiffcollective/ui-demo build` then `... preview`.

import { createRequire } from "node:module";
import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { gzipSync } from "node:zlib";
import path from "node:path";

const modules = process.env.AUDIT_MODULES;
if (!modules) throw new Error("Set AUDIT_MODULES to the node_modules folder that holds playwright and axe-core.");
const require = createRequire(path.resolve(modules) + "/");
const { chromium } = require("playwright");
const axeSource = readFileSync(require.resolve("axe-core/axe.min.js"), "utf8");

const base = process.argv[2] ?? "http://localhost:4173";
const out = path.resolve(process.argv[3] ?? "audit-out");
const pages = ["/", "/dashboard", "/pricing", "/components", "/charts", "/tokens", "/signin"];
const name = (p) => (p === "/" ? "home" : p.slice(1));
const viewports = { desktop: { width: 1280, height: 800 }, mobile: { width: 390, height: 844 } };
mkdirSync(out + "/screenshots", { recursive: true });

const browser = await chromium.launch();
const report = { axe: [], sizes: [], horizontalOverflow: [] };

async function runAxe(page, label) {
  await page.evaluate(axeSource);
  const result = await page.evaluate(() =>
    // @ts-ignore axe is injected above
    axe.run(document, { runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa", "best-practice"] } }),
  );
  report.axe.push({
    label,
    violations: result.violations.map((v) => ({
      id: v.id, impact: v.impact, help: v.help, nodes: v.nodes.length,
      targets: v.nodes.slice(0, 3).map((n) => n.target.join(" ")),
    })),
    passes: result.passes.length,
  });
}

for (const scheme of ["light", "dark"]) {
  for (const [vpName, viewport] of Object.entries(viewports)) {
    const context = await browser.newContext({ viewport, colorScheme: scheme, reducedMotion: "reduce" });
    for (const p of pages) {
      const page = await context.newPage();
      const assets = [];
      page.on("response", async (res) => {
        const type = res.request().resourceType();
        if (type !== "script" && type !== "stylesheet") return;
        try {
          const body = await res.body();
          assets.push({ type, url: res.url(), raw: body.length, gzip: gzipSync(body).length });
        } catch {}
      });
      await page.goto(base + p, { waitUntil: "networkidle" });
      await page.waitForTimeout(300);
      await page.screenshot({ path: `${out}/screenshots/${name(p)}-${scheme}-${vpName}.png`, fullPage: true });
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      if (overflow > 0) report.horizontalOverflow.push({ page: p, scheme, vpName, overflow });
      if (vpName === "desktop") await runAxe(page, `${p} (${scheme})`);
      if (vpName === "mobile") await runAxe(page, `${p} (${scheme}, 390px)`);
      if (scheme === "light" && vpName === "desktop") {
        const sum = (t, k) => assets.filter((a) => a.type === t).reduce((n, a) => n + a[k], 0);
        report.sizes.push({
          page: p,
          jsRaw: sum("script", "raw"), jsGzip: sum("script", "gzip"),
          cssRaw: sum("stylesheet", "raw"), cssGzip: sum("stylesheet", "gzip"),
          files: assets.map((a) => ({ file: a.url.replace(base, ""), type: a.type, raw: a.raw, gzip: a.gzip })),
        });
      }
      await page.close();
    }
    await context.close();
  }
}

// JavaScript turned off: the pages that must work without scripts.
for (const scheme of ["light", "dark"]) {
  for (const [vpName, viewport] of Object.entries(viewports)) {
    const context = await browser.newContext({ viewport, colorScheme: scheme, javaScriptEnabled: false });
    for (const p of ["/dashboard", "/charts", "/pricing"]) {
      const page = await context.newPage();
      await page.goto(base + p, { waitUntil: "load" });
      await page.screenshot({ path: `${out}/screenshots/${name(p)}-nojs-${scheme}-${vpName}.png`, fullPage: true });
      await page.close();
    }
    await context.close();
  }
}

await browser.close();
writeFileSync(out + "/report.json", JSON.stringify(report, null, 2));
const bad = report.axe.filter((a) => a.violations.length);
console.log(`axe: ${report.axe.length} runs, ${bad.length} with violations`);
for (const a of bad) for (const v of a.violations) console.log(`  ${a.label}: ${v.id} (${v.impact}) x${v.nodes} ${v.targets[0] ?? ""}`);
console.log("overflow:", JSON.stringify(report.horizontalOverflow));
for (const s of report.sizes) console.log(`${s.page}: js ${s.jsRaw}/${s.jsGzip}  css ${s.cssRaw}/${s.cssGzip}`);
