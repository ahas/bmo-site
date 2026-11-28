import { afterAll, beforeAll, describe, expect, test } from "bun:test";
import { existsSync } from "node:fs";
import { join } from "node:path";

import { chromium } from "playwright-core";

import { DIST, serveDist } from "./serve";

import type { Browser, Page } from "playwright-core";

// The built pages opened in a real browser at a desktop's width, a tablet's and a phone's, in the dark colour scheme
// and the light one: every key section stands on the page with its heading, what's new holds its ten items and the
// download section its two desktop apps, no captured picture stands on the page and every screen it shows is drawn in
// it, read as a picture by its words, its own words in the page's language and its colours the scheme's the page
// stands in, the comparison stands whole, the language menu reaches every version, and nothing is wider than the
// window. Run `bun run build` first; the test reads dist/ as a static host serves it, and is
// skipped where the browser build Playwright pins is not on the machine.

const ready = (() => {
  try {
    return existsSync(chromium.executablePath());
  } catch {
    return false;
  }
})();

const WIDTHS = [
  { name: "desktop", viewport: { width: 1440, height: 900 }, mobile: false },
  { name: "tablet", viewport: { width: 1024, height: 768 }, mobile: false },
  { name: "phone", viewport: { width: 390, height: 844 }, mobile: true },
];

// Each page with the script its drawn screens' words are written in, and the scripts of the other languages, which
// those words never hold.
const KANA = /[\u3040-\u30ff]/;
const HANGUL = /[\uac00-\ud7af]/;
const HAN = /[\u4e00-\u9fff]/;
const PAGES = [
  { path: "/", lang: "en", script: /[A-Za-z]/, foreign: [KANA, HANGUL, HAN] },
  { path: "/ko/", lang: "ko", script: HANGUL, foreign: [KANA] },
  { path: "/ja/", lang: "ja", script: KANA, foreign: [HANGUL] },
  { path: "/zh/", lang: "zh-Hans", script: HAN, foreign: [KANA, HANGUL] },
];

const SCHEMES = ["dark", "light"] as const;

const SECTIONS = ["#hero-title", "#difference-title", "#new-title", "#how-title", "#features-title", "#screens-title", "#compare-title", "#start-title", "#download-title", "#repositories-title", "#closing-title"];

// The comparison's capabilities and the products BMO is set beside, as src/lib/comparison.ts holds them.
const CAPABILITIES = 6;
const PRODUCTS = 4;

// The console's screens the home page draws: the room in the hero, the settings beside what's new, and four more in
// the screens section.
const DRAWN = 6;

/** The relative luminance of a computed colour, `rgb(r, g, b)`. */
function luminance(colour: string): number {
  const [r, g, b] = (colour.match(/[\d.]+/g) ?? []).slice(0, 3).map((part) => {
    const value = Number(part) / 255;
    return value <= 0.03928 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  });

  return 0.2126 * r! + 0.7152 * g! + 0.0722 * b!;
}

let browser: Browser;
let site: ReturnType<typeof serveDist>;

beforeAll(async () => {
  if (!ready) return;
  if (!existsSync(join(DIST, "index.html"))) throw new Error("dist/ holds no built site: run `bun run build` first");

  site = serveDist();
  browser = await chromium.launch();
});

afterAll(async () => {
  await browser?.close();
  site?.stop();
});

async function opened(width: (typeof WIDTHS)[number], path: string, scheme: (typeof SCHEMES)[number] = "dark"): Promise<Page> {
  const context = await browser.newContext({ viewport: width.viewport, isMobile: width.mobile, hasTouch: width.mobile, reducedMotion: "reduce", colorScheme: scheme });
  const page = await context.newPage();

  await page.goto(`${site.origin}${path}`, { waitUntil: "load" });

  return page;
}

// The runbook a coding agent is handed reads at /install.md as Markdown, opening with its title, whether the build
// read the index's runbook or wrote the pointer to it; every page's get-started section names that address.
test("/install.md answers the install runbook as Markdown", async () => {
  if (!existsSync(join(DIST, "install.md"))) throw new Error("dist/ holds no install.md: run `bun run build` first");

  const text = await Bun.file(join(DIST, "install.md")).text();

  expect(text.startsWith("# ")).toBe(true);
  expect(text).toMatch(/install\.md/i);
});

describe.skipIf(!ready)("the built pages", () => {
  for (const width of WIDTHS) {
    for (const entry of PAGES) {
      for (const scheme of SCHEMES) test(`${entry.path} at the ${width.name}'s width in the ${scheme} scheme`, async () => {
        const page = await opened(width, entry.path, scheme);

        expect(await page.locator("html").getAttribute("lang")).toBe(entry.lang);

        for (const selector of SECTIONS) {
          const heading = page.locator(selector);

          await heading.scrollIntoViewIfNeeded();
          expect(await heading.isVisible()).toBe(true);
          expect(((await heading.textContent()) ?? "").trim().length).toBeGreaterThan(0);
        }

        expect(await page.locator("#features .feature").count()).toBe(9);
        // The story follows one request through its six steps, each with its words and a drawing of the console; the
        // difference strikes three things through; the call to action stands over its reassurance.
        expect(await page.locator("#how .story-step").count()).toBe(6);
        expect(await page.locator("#how .story-step .mock").count()).toBe(6);
        expect(await page.locator("#difference .struck li").count()).toBe(3);
        expect(await page.locator(".hero .assurances li").count()).toBe(3);
        // What the release adds, every item with its words, and the two desktop apps, each with its words.
        expect(await page.locator("#new .feature").count()).toBe(10);
        for (const text of await page.locator("#new .feature p").allTextContents()) expect(text.trim().length).toBeGreaterThan(20);
        expect(await page.locator("#download .desktop-app").count()).toBe(2);
        // The release's version line where a release is published, the words saying none is yet where none is.
        expect(await page.locator("#download .release-line, #download .release-missing").count()).toBe(1);
        for (const text of await page.locator("#download .desktop-app p").allTextContents()) expect(text.trim().length).toBeGreaterThan(20);
        expect(await page.locator("#start pre").textContent()).toContain("https://bmo.ahas.io/install.md");
        expect(await page.locator("a.repo").count()).toBeGreaterThan(30);

        // No captured picture stands on the page: every screen is drawn in it, a picture to a screen reader by its words,
        // its own words written in the page's language, and drawn light or dark as the page stands.
        expect(await page.locator("main img").count()).toBe(0);
        const drawn = await page.locator(".console").evaluateAll((all) =>
          all.map((screen) => ({ role: screen.getAttribute("role"), label: screen.getAttribute("aria-label") ?? "", text: screen.textContent ?? "", background: getComputedStyle(screen).backgroundColor }))
        );

        expect(drawn.length).toBe(DRAWN);
        for (const screen of drawn) {
          expect(screen.role).toBe("img");
          expect(screen.label.length).toBeGreaterThan(10);
          expect(screen.text).toMatch(entry.script);
          for (const script of entry.foreign) expect(screen.text).not.toMatch(script);
          expect(luminance(screen.background) < 0.2).toBe(scheme === "dark");
        }

        // The page stands in the scheme asked for.
        expect(await page.evaluate(() => getComputedStyle(document.documentElement).colorScheme)).toContain(scheme);

        // The comparison holds a row for every capability, BMO's answer and a mark for every product in each, and every
        // footnote a mark points to stands under it.
        const compare = page.locator("table.compare");

        await compare.scrollIntoViewIfNeeded();
        expect(await compare.locator("tbody tr").count()).toBe(CAPABILITIES);
        expect(await compare.locator("tbody td.compare-bmo").count()).toBe(CAPABILITIES);
        expect(await compare.locator("tbody td[data-mark]").count()).toBe(CAPABILITIES * PRODUCTS);
        for (const href of await compare.locator("a.note-ref").evaluateAll((links) => links.map((link) => link.getAttribute("href")!))) {
          expect(((await page.locator(href).textContent()) ?? "").trim().length).toBeGreaterThan(10);
        }
        if (width.mobile) {
          // Stacked at a phone's width, each footnote mark is a target a finger reaches.
          for (const box of await compare.locator("a.note-ref").evaluateAll((links) => links.map((link) => link.getBoundingClientRect().toJSON()))) {
            expect(box.height).toBeGreaterThanOrEqual(44);
          }
        }

        if (width.mobile) {
          // At a phone's width every link, button and menu toggle the page draws is a target a finger reaches, the skip
          // link that waits above the window among them.
          const small = await page.evaluate(() =>
            Array.from(document.querySelectorAll("a, button, summary"))
              .filter((control) => !control.closest("[aria-hidden=true]"))
              .map((control) => ({ control, box: control.getBoundingClientRect() }))
              .filter(({ box }) => box.width > 0 && box.height > 0 && box.height < 44)
              .map(({ control, box }) => `${control.tagName}.${(control as HTMLElement).className} "${(control.textContent ?? "").trim().slice(0, 30)}" ${Math.round(box.height)}px`)
          );

          expect(small).toEqual([]);
        }

        // Nothing reaches past the window's right edge, at the top or after scrolling to the end.
        for (const at of ["top", "end"]) {
          if (at === "end") await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
          const widths = await page.evaluate(() => ({ page: document.documentElement.scrollWidth, window: window.innerWidth }));

          expect(widths.page).toBeLessThanOrEqual(widths.window);
        }

        const wider = await page.evaluate(() =>
          Array.from(document.querySelectorAll("body *"))
            .filter((element) => {
              const box = element.getBoundingClientRect();
              return box.width > 0 && box.right > window.innerWidth + 1 && getComputedStyle(element).position !== "fixed";
            })
            .filter((element) => !element.closest(".hero-glow"))
            .map((element) => element.tagName + "." + (element as HTMLElement).className)
        );

        expect(wider).toEqual([]);

        // Beside a desktop's or a tablet's links the footer's legal line stands on one line, never narrowed to a column.
        if (!width.mobile) {
          const legal = await page.locator(".footer-legal").boundingBox();

          expect(legal!.height).toBeLessThan(60);
        }

        // The language menu opens, stands inside the window and reaches every version.
        await page.evaluate(() => window.scrollTo(0, 0));
        await page.locator(".lang-menu summary").click();
        const links = page.locator(".lang-list a");

        expect(await links.evaluateAll((all) => all.map((link) => link.getAttribute("href")))).toEqual(["/", "/ko/", "/ja/", "/zh/"]);
        for (const box of await links.evaluateAll((all) => all.map((link) => link.getBoundingClientRect().toJSON()))) {
          expect(box.left).toBeGreaterThanOrEqual(0);
          expect(box.right).toBeLessThanOrEqual(width.viewport.width);
          expect(box.height).toBeGreaterThanOrEqual(44);
        }
        expect(await page.locator(".lang-list a[aria-current=page]").getAttribute("href")).toBe(entry.path);

        await page.context().close();
      }, 60_000);
    }
  }

  // On a phone the story's drawing follows its words and stays in the flow, and the call to action takes the whole
  // width; on a desktop and a tablet the six drawings share one panel beside the words that holds still through the
  // whole story and shows only the drawing of the last step whose words have reached the window's middle.
  for (const width of WIDTHS) {
    test(`the story and the call to action at the ${width.name}'s width`, async () => {
      const page = await opened(width, "/ko/");
      const layout = () =>
        page.locator("#how .story-step").evaluateAll((all) =>
          all.map((step) => {
            const text = step.querySelector(".story-text")!.getBoundingClientRect();
            const mock = step.querySelector(".mock")!;
            const box = mock.getBoundingClientRect();
            return { position: getComputedStyle(mock).position, shown: getComputedStyle(mock).visibility === "visible", textBottom: text.bottom, textRight: text.right, mockTop: box.top, mockBottom: box.bottom, mockLeft: box.left };
          })
        );
      const steps = await layout();

      for (const step of steps) {
        if (width.mobile) {
          expect(step.position).toBe("static");
          expect(step.shown).toBe(true);
          expect(step.mockTop).toBeGreaterThanOrEqual(step.textBottom);
        } else {
          expect(step.position).toBe("sticky");
          expect(step.mockLeft).toBe(steps[0]!.mockLeft);
          expect(step.mockLeft).toBeGreaterThanOrEqual(Math.max(...steps.map((one) => one.textRight)));
        }
      }

      if (!width.mobile) {
        // Each step's words brought to the window's middle: its drawing alone shows, whole inside the window.
        for (let index = 0; index < steps.length; index++) {
          await page.locator("#how .story-text").nth(index).evaluate((text) => text.scrollIntoView({ block: "center" }));
          await page.waitForTimeout(250);
          const now = await layout();

          expect(now.flatMap((step, at) => (step.shown ? [at] : []))).toEqual([index]);
          expect(now[index]!.mockTop).toBeGreaterThanOrEqual(0);
          expect(now[index]!.mockBottom).toBeLessThanOrEqual(width.viewport.height);
        }

        // The third step's words scrolled up to just within a tenth of the window's height under its middle make the
        // third step current; scrolled back until they stand a little lower, the second is current again, so a drawing
        // never runs ahead of its words.
        const third = await page.locator("#how .story-text").nth(2).evaluate((text) => {
          const box = text.getBoundingClientRect();
          return (box.top + box.bottom) / 2 + window.scrollY;
        });
        const line = width.viewport.height * 0.6;

        await page.evaluate((y) => window.scrollTo({ top: y, behavior: "instant" }), third - line + 20);
        await page.waitForTimeout(250);
        expect((await layout()).flatMap((step, at) => (step.shown ? [at] : []))).toEqual([2]);
        await page.evaluate((y) => window.scrollTo({ top: y, behavior: "instant" }), third - line - 60);
        await page.waitForTimeout(250);
        expect((await layout()).flatMap((step, at) => (step.shown ? [at] : []))).toEqual([1]);
      }

      const button = await page.locator("#primary-download").boundingBox();
      const column = await page.locator(".hero-title").boundingBox();

      if (width.mobile) expect(Math.abs(button!.width - column!.width)).toBeLessThanOrEqual(1);
      else expect(button!.width).toBeLessThan(column!.width / 2);
      await page.context().close();
    });
  }

  // Without the script a desktop shows every step's drawing beside its own words, none of them held still.
  test("the story without the script at the desktop's width", async () => {
    const context = await browser.newContext({ viewport: WIDTHS[0]!.viewport, javaScriptEnabled: false });
    const page = await context.newPage();

    await page.goto(`${site.origin}/`, { waitUntil: "load" });
    const steps = await page.locator("#how .story-step").evaluateAll((all) =>
      all.map((step) => {
        const text = step.querySelector(".story-text")!.getBoundingClientRect();
        const mock = step.querySelector(".mock")!;
        const box = mock.getBoundingClientRect();
        return { position: getComputedStyle(mock).position, shown: getComputedStyle(mock).visibility === "visible", textRight: text.right, textTop: text.top, mockLeft: box.left, mockTop: box.top, mockBottom: box.bottom };
      })
    );

    for (const [at, step] of steps.entries()) {
      expect(step.position).toBe("static");
      expect(step.shown).toBe(true);
      expect(step.mockLeft).toBeGreaterThanOrEqual(step.textRight);
      if (at > 0) expect(step.mockTop).toBeGreaterThanOrEqual(steps[at - 1]!.mockBottom);
    }
    await context.close();
  });

  // Motion only adds: with the script off, or with it on before anything is scrolled to, every part stands drawn and
  // fully opaque once the page's first entrance has played.
  for (const javaScriptEnabled of [false, true]) {
    test(`every part stands drawn without scrolling, the script ${javaScriptEnabled ? "on" : "off"}`, async () => {
      const context = await browser.newContext({ viewport: WIDTHS[0]!.viewport, reducedMotion: "no-preference", javaScriptEnabled });
      const page = await context.newPage();

      await page.goto(`${site.origin}/`, { waitUntil: "load" });
      await page.waitForTimeout(2000);
      const faint = await page.evaluate(() =>
        Array.from(document.querySelectorAll("main *"))
          .filter((element) => element.getBoundingClientRect().top > window.innerHeight)
          .filter((element) => Number(getComputedStyle(element).opacity) < 1 && !element.closest("[aria-hidden=true]"))
          .map((element) => element.tagName + "." + (element as HTMLElement).className)
      );
      const strikes = await page.locator(".struck-word").evaluateAll((words) => words.map((word) => getComputedStyle(word, "::after").transform));

      expect(faint).toEqual([]);
      for (const transform of strikes) expect(["none", "matrix(1, 0, 0, 1, 0, 0)"]).toContain(transform);
      await context.close();
    });
  }

  test("an unknown address answers with the not-found page", async () => {
    const answer = await fetch(`${site.origin}/no-such-page`);

    expect(answer.status).toBe(404);
    expect(await answer.text()).toContain("404");
  });

  test("the hero's download button points at an installer or the download section", async () => {
    const page = await opened(WIDTHS[0]!, "/");
    const href = (await page.locator("#primary-download").getAttribute("href")) ?? "";

    expect(href === "#download" || href.startsWith("https://")).toBe(true);
    await page.context().close();
  });
});
