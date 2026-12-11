// The demo's own tests: a real browser, real taps. `pnpm test:demo` builds the demo and runs them.
import process from "node:process";

import { defineConfig, devices } from "@playwright/test";

const port = process.env.KARAKURI_BROWSER_PORT ?? "8651";
const phone = { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true };
const small = { viewport: { width: 360, height: 740 }, hasTouch: true, isMobile: true };

export default defineConfig({
  testDir: "e2e",
  testMatch: "*.demo.mjs",
  fullyParallel: true,
  forbidOnly: true,
  reporter: "list",
  use: {
    // The fixture intercepts this address. No server listens on the port.
    baseURL: `http://karakuri.test:${port}`,
    reducedMotion: "reduce",
    locale: "en-US",
  },
  projects: [
    { name: "chromium-phone", use: { ...devices["Desktop Chrome"], ...phone } },
    // A small Android: the narrowest width the page is made for.
    { name: "chromium-phone-small", use: { ...devices["Desktop Chrome"], ...small } },
    { name: "chromium-desk", use: { ...devices["Desktop Chrome"], viewport: { width: 1280, height: 900 } } },
    // WebKit on a desktop viewport with touch: `isMobile` is Chromium's to honour.
    { name: "webkit-phone", use: { ...devices["Desktop Safari"], viewport: phone.viewport, hasTouch: true } },
  ],
});
