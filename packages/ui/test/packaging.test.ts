import { readdirSync, readFileSync } from "node:fs";
import { compileModule } from "svelte/compiler";
import { describe, expect, it } from "vite-plus/test";

const src = new URL("../src/", import.meta.url);
const files = readdirSync(src, { recursive: true, encoding: "utf8" });

// Installed from outside the workspace, these files go through Vite's dependency
// pre-bundler, which cannot parse TypeScript in a Svelte module and fails `vp dev`.
describe("packaging", () => {
  it("has no TypeScript Svelte modules", () => {
    expect(files.filter((f) => f.endsWith(".svelte.ts") && !f.endsWith(".d.ts"))).toEqual([]);
  });

  it("has Svelte modules that compile as plain JavaScript", () => {
    const modules = files.filter((f) => f.endsWith(".svelte.js"));
    expect(modules).not.toEqual([]);
    for (const file of modules) {
      const code = readFileSync(new URL(file.replaceAll("\\", "/"), src), "utf8");
      expect(() => compileModule(code, { filename: file })).not.toThrow();
    }
  });
});
