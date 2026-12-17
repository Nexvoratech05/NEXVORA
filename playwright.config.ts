import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "./tests/browser",
  timeout: 300_000,
  use: { baseURL: "http://127.0.0.1:3001", headless: true },
  webServer: {
    command: "npx next start -p 3001",
    url: "http://127.0.0.1:3001",
    reuseExistingServer: false,
    timeout: 45_000,
  },
});
