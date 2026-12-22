import { describe, expect, test } from "bun:test";
import { existsSync } from "node:fs";
import { join } from "node:path";

import { DESKTOP, PHONE, TABLET, openSite, ready } from "./browser";
import { DIST } from "./serve";

import type { Page } from "playwright-core";

// The built pages opened in a real browser. At a desktop's width, a tablet's and a phone's, every language's home page
// stands in its language with every section's heading, its drawn screens' words in that language, every footnote of
// the comparison, a language menu reaching every version and nothing wider than the window. The drawn screens are drawn
// light in the light scheme, live while they are idle in view and stand still out of it and under reduced motion, the
// story's stage follows the step crossing the window's middle, and every part stands drawn before it is scrolled to.
// Run `bun run build` first; the test reads dist/ as a static host serves it.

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

const SECTIONS = ["#hero-title", "#difference-title", "#new-title", "#how-title", "#features-title", "#screens-title", "#compare-title", "#start-title", "#download-title", "#repositories-title", "#faq-title", "#closing-title"];

/** The relative luminance of a computed colour, `rgb(r, g, b)`. */
function luminance(colour: string): number {
  const [r, g, b] = (colour.match(/[\d.]+/g) ?? []).slice(0, 3).map((part) => {
    const value = Number(part) / 255;
    return value <= 0.03928 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  });

  return 0.2126 * r! + 0.7152 * g! + 0.0722 * b!;
}

/** Waits for the observers the page's script set up to have seen where the page now stands. */
const settled = (page: Page) =>
  page.evaluate(
    () =>
      new Promise<void>((resolve) => {
        const observer = new IntersectionObserver(() => {
          observer.disconnect();
          resolve();
        });
        observer.observe(document.body);
      })
  );

/** Brings a story step across the window's middle. */
async function reach(page: Page, step: string, index = 0) {
  await page
    .locator(step)
    .nth(index)
    .evaluate((element) => {
      const box = element.getBoundingClientRect();
      window.scrollTo({ top: window.scrollY + box.top + box.height / 2 - window.innerHeight / 2, behavior: "instant" });
    });
  await settled(page);
}

/** Whether each step of the story shows a scene of its own. */
const scenesInSteps = (page: Page) =>
  page.locator("#how .st").evaluateAll((steps) => steps.map((step) => step.querySelector(".console")?.checkVisibility({ visibilityProperty: true }) ?? false));

// The runbook a coding agent is handed reads at /install.md as Markdown, opening with its title, whether the build
// read the index's runbook or wrote the pointer to it; every page's get-started section names that address.
test("/install.md answers the install runbook as Markdown", async () => {
  if (!existsSync(join(DIST, "install.md"))) throw new Error("dist/ holds no install.md: run `bun run build` first");

  const text = await Bun.file(join(DIST, "install.md")).text();

  expect(text.startsWith("# ")).toBe(true);
  expect(text).toMatch(/install\.md/i);
});

describe.skipIf(!ready)("the built pages", () => {
  const site = openSite();

  async function opened(width: typeof DESKTOP, path: string, scheme: "dark" | "light" = "dark"): Promise<Page> {
    const context = await site.context(width, { reducedMotion: "reduce", colorScheme: scheme });
    const page = await context.newPage();

    await page.goto(site.url(path), { waitUntil: "load" });

    return page;
  }

  for (const width of [DESKTOP, TABLET, PHONE]) {
    for (const entry of PAGES) {
      test(`${entry.path} at the ${width.name}'s width`, async () => {
        const page = await opened(width, entry.path);

        expect(await page.locator("html").getAttribute("lang")).toBe(entry.lang);

        for (const selector of SECTIONS) {
          const heading = page.locator(selector);

          await heading.scrollIntoViewIfNeeded();
          expect(await heading.isVisible()).toBe(true);
          expect(((await heading.textContent()) ?? "").trim().length).toBeGreaterThan(0);
        }

        const drawn = await page.locator(".console").allTextContents();

        expect(drawn.length).toBeGreaterThan(0);
        for (const text of drawn) {
          expect(text).toMatch(entry.script);
          for (const script of entry.foreign) expect(text).not.toMatch(script);
        }

        // Every footnote a mark of the comparison points to stands under it.
        const notes = await page.locator("table.compare a.note-ref").evaluateAll((links) => links.map((link) => link.getAttribute("href")!));

        expect(notes.length).toBeGreaterThan(0);
        for (const href of notes) expect(((await page.locator(href).textContent()) ?? "").trim().length).toBeGreaterThan(0);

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
            // A drawn screen clips what its own panes hold, as the console does.
            .filter((element) => !element.closest(".cv"))
            .map((element) => element.tagName + "." + (element as HTMLElement).className)
        );

        expect(wider).toEqual([]);

        // The language menu opens, stands inside the window and reaches every version.
        await page.evaluate(() => window.scrollTo(0, 0));
        await page.locator(".lang-menu summary").click();
        const links = page.locator(".lang-list a");

        expect(await links.evaluateAll((all) => all.map((link) => link.getAttribute("href")))).toEqual(PAGES.map((one) => one.path));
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

  test("the drawn screens are drawn light where the page stands light", async () => {
    const page = await opened(DESKTOP, "/", "light");
    const backgrounds = await page.locator(".console").evaluateAll((all) => all.map((screen) => getComputedStyle(screen.querySelector(".pg") ?? screen).backgroundColor));

    expect(backgrounds.length).toBeGreaterThan(0);
    for (const background of backgrounds) expect(luminance(background)).toBeGreaterThan(0.2);
    await page.context().close();
  });

  test("the story's stage follows the step crossing the window's middle, down and back up", async () => {
    const page = await opened(DESKTOP, "/ko/");

    for (const index of [0, 1, 2, 3, 2, 1, 0]) {
      await reach(page, "#how .st", index);
      const shown = await page.locator("#how .console").evaluateAll((all) =>
        all.flatMap((scene, at) => (scene.classList.contains("is-on") && scene.checkVisibility({ visibilityProperty: true }) ? [at] : []))
      );

      expect(shown).toEqual([index]);
    }
    await page.context().close();
  });

  test("on a phone each scene of the story stands in its own step", async () => {
    const page = await opened(PHONE, "/ko/");

    expect(await scenesInSteps(page)).toEqual([true, true, true, true]);
    await page.context().close();
  });

  // Motion only adds: with the script off, or with it on before anything is scrolled to, every part stands drawn and
  // fully opaque once the page's entrance has played. Without the script every scene of the story is shown.
  for (const javaScriptEnabled of [false, true]) {
    test(`every part stands drawn without scrolling, the script ${javaScriptEnabled ? "on" : "off"}`, async () => {
      const context = await site.context(DESKTOP, { reducedMotion: "no-preference", javaScriptEnabled });
      const page = await context.newPage();

      await page.goto(site.url("/"), { waitUntil: "load" });
      await page.evaluate(() => {
        for (const animation of document.getAnimations()) if (animation.effect?.getComputedTiming().iterations !== Infinity) animation.finish();
      });
      const faint = await page.evaluate(() =>
        Array.from(document.querySelectorAll("main *"))
          .filter((element) => element.getBoundingClientRect().top > window.innerHeight)
          .filter((element) => Number(getComputedStyle(element).opacity) < 1 && !element.closest("[aria-hidden=true]"))
          .map((element) => element.tagName + "." + (element as HTMLElement).className)
      );
      const strikes = await page.locator(".strike").evaluateAll((words) => words.map((word) => getComputedStyle(word).backgroundSize));

      expect(faint).toEqual([]);
      expect(strikes.length).toBeGreaterThan(0);
      for (const size of strikes) expect(size.startsWith("0")).toBe(false);
      if (!javaScriptEnabled) expect(await scenesInSteps(page)).toEqual([true, true, true, true]);
      await context.close();
    });
  }

  // The page under a clock the test moves, so no wait is a real one.
  async function clocked(reducedMotion: "no-preference" | "reduce"): Promise<Page> {
    const context = await site.context(DESKTOP, { reducedMotion });
    const page = await context.newPage();

    await page.clock.install();
    await page.goto(site.url("/"), { waitUntil: "load" });
    await settled(page);

    return page;
  }

  async function scrollTo(page: Page, top: number) {
    await page.evaluate((y) => window.scrollTo({ top: y, behavior: "instant" }), top);
    await settled(page);
  }

  test("the hero's console lives in view and stands still out of it", async () => {
    const page = await clocked("no-preference");
    const drawn = () => page.locator(".hv").innerHTML();

    await scrollTo(page, 420);
    let last = await drawn();
    for (let turn = 0; turn < 4; turn++) {
      await page.clock.runFor(4500);
      const now = await drawn();

      expect(now).not.toBe(last);
      last = now;
    }

    await page.locator("#download").evaluate((section) => section.scrollIntoView({ behavior: "instant" }));
    await settled(page);
    await page.clock.runFor(600);
    const away = await drawn();
    await page.clock.runFor(9000);
    expect(await drawn()).toBe(away);

    await scrollTo(page, 420);
    await page.clock.runFor(4600);
    expect(await drawn()).not.toBe(away);
    await page.context().close();
  });

  test("the story's current scene lives in the stage", async () => {
    const page = await clocked("no-preference");
    const drawn = () => page.locator(".stage-card .console.is-on").innerHTML();

    await reach(page, "#how-memory");
    let last = await drawn();
    for (let turn = 0; turn < 3; turn++) {
      await page.clock.runFor(4500);
      const now = await drawn();

      expect(now).not.toBe(last);
      last = now;
    }
    await page.context().close();
  });

  // Under reduced motion no screen moves: each stands at the moment it is built at.
  test("nothing plays under reduced motion", async () => {
    const page = await clocked("reduce");

    await page.evaluate(() => {
      (window as unknown as { moved: number }).moved = 0;
      // The story's choice of its current scene is no motion; what a live screen plays inside itself is.
      new MutationObserver((records) => {
        (window as unknown as { moved: number }).moved += records.filter((record) => {
          const target = record.target instanceof Element ? record.target : record.target.parentElement;
          return target !== null && target.closest("[data-live]") !== null && !target.matches("[data-live]");
        }).length;
      }).observe(document.querySelector("main")!, { subtree: true, childList: true, attributes: true, characterData: true });
    });
    for (const at of [0, 420, 4000]) {
      await scrollTo(page, at);
      await page.clock.runFor(3000);
    }
    expect(await page.evaluate(() => (window as unknown as { moved: number }).moved)).toBe(0);
    await page.context().close();
  });
});
