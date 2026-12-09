// Checks that a nested data-theme flips the tokens, in both page schemes.
// Needs Playwright outside the repo, like audit.mjs:
//   AUDIT_MODULES=../kiff-audit/node_modules node scripts/theme-scope.mjs http://localhost:4173
import { createRequire } from "node:module";
import path from "node:path";

const modules = process.env.AUDIT_MODULES;
if (!modules) throw new Error("Set AUDIT_MODULES to the node_modules folder that holds playwright.");
const { chromium } = createRequire(path.resolve(modules) + "/")("playwright");
const base = process.argv[2] ?? "http://localhost:4173";

const browser = await chromium.launch();
let failed = false;
for (const scheme of ["light", "dark"]) {
  const page = await browser.newPage({ colorScheme: scheme });
  await page.goto(base + "/tokens", { waitUntil: "load" });
  const bg = await page.evaluate(() => {
    const colour = (el) => { const probe = document.createElement("i"); el.append(probe); probe.style.background = "var(--kiff-bg)"; const v = getComputedStyle(probe).backgroundColor; probe.remove(); return v; };
    return { light: colour(document.querySelector('[data-theme="light"]')), dark: colour(document.querySelector('[data-theme="dark"]')) };
  });
  const ok = bg.light !== bg.dark;
  failed ||= !ok;
  console.log(`${ok ? "ok  " : "FAIL"} page ${scheme}: light panel ${bg.light}, dark panel ${bg.dark}`);
  await page.close();
}
await browser.close();
process.exit(failed ? 1 : 0);
