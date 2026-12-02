import { defineConfig } from "@playwright/test";
import { AUDIO_HOST } from "@shawared/contracts";
import base from "./playwright.config";

export default defineConfig({
  testDir: "./tests",
  testMatch: "web.smoke.ts",
  workers: 1,
  use: { ...base.use, baseURL: "http://127.0.0.1:8791" },
  webServer: {
    cwd: "./apps/app",
    command: "bun run expo serve .expo/smoke --port 8791",
    port: 8791,
    env: { NODE_ENV: "production", EXPO_PUBLIC_AUDIO_URL: AUDIO_HOST },
    reuseExistingServer: false,
  },
});
