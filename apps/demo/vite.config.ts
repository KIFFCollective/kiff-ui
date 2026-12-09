import { defineConfig } from "vite-plus";
import { voidPlugin } from "void";
import { voidSvelte } from "@void/svelte/plugin";

export default defineConfig({
  plugins: [voidPlugin(), voidSvelte()],
  fmt: { ignorePatterns: [".void/**", "dist/**", "test-results/**"] },
  // `vp check` type-checks .ts files only when both options are on. It does not see .svelte files.
  lint: { options: { typeAware: true, typeCheck: true } },
  test: { include: ["test/**/*.test.ts"], passWithNoTests: true },
});
