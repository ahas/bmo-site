import { afterAll, beforeAll } from "bun:test";
import { existsSync } from "node:fs";
import { join } from "node:path";

import { chromium } from "playwright-core";

import { DIST, serveDist } from "./serve";

import type { Browser, BrowserContextOptions } from "playwright-core";

// The built site in a real browser, for the tests that open pages. They are skipped where the browser build Playwright
// pins is not on the machine.

export const ready = (() => {
  try {
    return existsSync(chromium.executablePath());
  } catch {
    return false;
  }
})();

export const DESKTOP = { name: "desktop", viewport: { width: 1440, height: 900 }, mobile: false };
export const TABLET = { name: "tablet", viewport: { width: 1024, height: 768 }, mobile: false };
export const PHONE = { name: "phone", viewport: { width: 390, height: 844 }, mobile: true };

/** Serves dist/ and launches the browser around the tests of the block that calls it. */
export function openSite() {
  let browser: Browser;
  let server: ReturnType<typeof serveDist>;

  beforeAll(async () => {
    if (!existsSync(join(DIST, "index.html"))) throw new Error("dist/ holds no built site: run `bun run build` first");

    server = serveDist();
    browser = await chromium.launch();
  });

  afterAll(async () => {
    await browser?.close();
    server?.stop();
  });

  return {
    url: (path: string) => `${server.origin}${path}`,
    // An English device away from Korea, whatever this machine is set to: the first address moves no other reader.
    context: (width: typeof DESKTOP, options: BrowserContextOptions = {}) =>
      browser.newContext({ viewport: width.viewport, isMobile: width.mobile, hasTouch: width.mobile, locale: "en-US", timezoneId: "America/New_York", ...options }),
  };
}
