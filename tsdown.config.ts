import { defineConfig } from "tsdown";

export default defineConfig({
  entry: "./src/lib/index.ts",
  outDir: "./src/lib",
  clean: false,
  format: "es",
  unbundle: true,
  skipNodeModulesBundle: true,
  platform: "browser",
});
