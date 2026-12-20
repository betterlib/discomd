import { defineConfig } from "tsup";

export default defineConfig({
  entry: ["src/index.ts"],
  format: ["esm", "cjs"],
  dts: true,
  clean: true,
  // Matches engines.node (>= 20.19.0, the floor the current dev
  // toolchain supports: mocha 12 / eslint 10 / c8 12).
  target: "node20",
  platform: "node",
});
