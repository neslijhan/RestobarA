import { randomUUID } from "node:crypto";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { defineConfig } from "@playwright/test";
export default defineConfig({
  testDir: "./tests/e2e",
  use: { baseURL: "http://localhost:4200", headless: true },
  webServer: [
    {
      command: "npm run api",
      url: "http://127.0.0.1:3000/api/v1/tables",
      reuseExistingServer: false,
      env: {
        RESTOBAR_DB: join(tmpdir(), "restobar-" + randomUUID() + ".sqlite"),
      },
    },
    {
      command: "npm start",
      url: "http://localhost:4200",
      reuseExistingServer: false,
      timeout: 120000,
    },
  ],
  projects: [
    { name: "desktop", use: { viewport: { width: 1440, height: 1000 } } },
    { name: "mobile", use: { viewport: { width: 390, height: 844 } } },
  ],
});
