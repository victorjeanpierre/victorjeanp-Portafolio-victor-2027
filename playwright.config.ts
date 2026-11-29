import { defineConfig } from "@playwright/test";

const liveLlm = process.env.PLAYWRIGHT_LIVE_LLM === "1";

export default defineConfig({
  testDir: "./tests/e2e",
  fullyParallel: false,
  workers: 1,
  timeout: 45_000,
  expect: {
    timeout: 10_000,
  },
  reporter: "list",
  use: {
    baseURL: "http://127.0.0.1:4173",
    browserName: "chromium",
    headless: true,
  },
  webServer: {
    command: "node scripts/playwright-test-server.mjs",
    url: "http://127.0.0.1:4173/__test/health",
    reuseExistingServer: false,
    timeout: 30_000,
    env: {
      PLAYWRIGHT_LIVE_LLM: liveLlm ? "1" : "0",
    },
  },
});
