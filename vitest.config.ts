import { defineConfig } from "vitest/config";
import { resolve } from "node:path";

export default defineConfig({
  resolve: {
    alias: {
      "@ragam-ui/theme-engine": resolve(__dirname, "packages/theme-engine/src/index.ts"),
      "@ragam-ui/registry/node": resolve(__dirname, "packages/registry/src/components/libs.ts"),
      "@ragam-ui/registry": resolve(__dirname, "packages/registry/src/index.ts"),
    },
  },
  test: {
    include: ["packages/**/src/**/*.test.ts", "apps/**/src/**/*.test.ts"],
    environment: "node",
  },
});
