import { defineConfig } from "vite-plus";

export default defineConfig({
  fmt: { ignorePatterns: ["src/css/tokens-colors.css", "../../docs/CONTRAST.md", "../../LICENSE"] },
  // `vp check` type-checks .ts files only when both options are on. It does not see .svelte files.
  lint: { options: { typeAware: true, typeCheck: true } },
  test: { include: ["test/**/*.test.ts"] },
});
