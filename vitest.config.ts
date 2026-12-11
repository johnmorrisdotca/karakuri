import { defineConfig } from "vitest/config";

// The simulations play whole levels, which takes a few seconds on a slow runner: give each test room.
export default defineConfig({
  test: {
    testTimeout: 30000,
    coverage: {
      provider: "v8",
      include: ["src/**/*.ts"],
      exclude: ["src/**/*.test.ts"],
      reporter: ["text", "json-summary", "html"],
      thresholds: { lines: 32, branches: 40, functions: 36, statements: 34 },
    },
  },
});
