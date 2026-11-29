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
// window. The drawn screens live while they are idle in view and stand still out of it and under reduced motion, the
// story's stage follows the step crossing the window's middle, and the comparison's head stays under the header. Run
// `bun run build` first; the test reads dist/ as a static host serves it, and is skipped where the browser build
// Playwright pins is not on the machine.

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

const SECTIONS = ["#hero-title", "#difference-title", "#new-title", "#how-title", "#features-title", "#screens-title", "#compare-title", "#start-title", "#download-title", "#repositories-title", "#faq-title", "#closing-title"];

// The comparison's capabilities and the products BMO is set beside, as src/lib/comparison.ts holds them.
const CAPABILITIES = 6;
const PRODUCTS = 4;

// The console's screens the home page draws: the room in the hero, a scene for each of the story's four steps, the
// organisation beside what's new, and four more in the screens section.
const DRAWN = 10;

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
        // The story tells four things only a running system gives, each with its words and a scene of the console; the
        // difference strikes four things through; the call to action stands over its reassurance, a check for each of
        // the four; the FAQ holds its questions, each a target a finger reaches.
        expect(await page.locator("#how .st").count()).toBe(4);
        expect(await page.locator("#how .console").count()).toBe(4);
        expect(await page.locator("#difference .strikes li").count()).toBe(4);
        expect(await page.locator("#faq details").count()).toBeGreaterThanOrEqual(5);
        expect(await page.locator(".hero .assurances li").count()).toBe(4);
        // What the release adds, every item with its words, and the two desktop apps, each with its words.
        expect(await page.locator("#new .feature").count()).toBe(10);
        for (const text of await page.locator("#new .feature p").allTextContents()) expect(text.trim().length).toBeGreaterThan(20);
        expect(await page.locator("#download .desktop-app").count()).toBe(2);
        // The release's version line where a release is published, the words saying none is yet where none is.
        expect(await page.locator("#download .release-line, #download .release-missing").count()).toBe(1);
        for (const text of await page.locator("#download .desktop-app p").allTextContents()) expect(text.trim().length).toBeGreaterThan(20);
        // The package's commands to run, and the runbook's address for a coding agent beside them.
        expect(await page.locator("#start pre").textContent()).toContain("https://pkg.ahas.io/apt");
        expect(await page.locator("#start pre").textContent()).toContain("bmo install --nightly");
        expect(await page.locator("#start").textContent()).toContain("https://bmo.ahas.io/install.md");
        expect(await page.locator("a.repo").count()).toBeGreaterThan(30);

        // No captured picture stands on the page: every screen is drawn in it, a picture to a screen reader by its words,
        // its own words written in the page's language, and drawn light or dark as the page stands.
        expect(await page.locator("main img").count()).toBe(0);
        const drawn = await page.locator(".console").evaluateAll((all) =>
          all.map((screen) => ({
            role: screen.getAttribute("role"),
            label: screen.getAttribute("aria-label") ?? "",
            text: screen.textContent ?? "",
            background: getComputedStyle(screen.querySelector(".pg") ?? screen).backgroundColor,
            console: screen.classList.contains("ui-console"),
          }))
        );

        expect(drawn.length).toBe(DRAWN);
        for (const screen of drawn) {
          expect(screen.console).toBe(true);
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
            // A drawn screen clips what its own panes hold, as the console does.
            .filter((element) => !element.closest(".cv"))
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

  // On a phone each step's scene follows its words, the phone's own console with no sidebar, and the call to action
  // takes the whole width. On a desktop and a tablet the four scenes share one stage that holds still beside the steps
  // and shows the scene of the step crossing the window's middle, whole inside the window, its progress counted under
  // it, scrolling down or back up.
  for (const width of WIDTHS) {
    test(`the story and the call to action at the ${width.name}'s width`, async () => {
      const page = await opened(width, "/ko/");
      const shown = () =>
        page.evaluate(() =>
          Array.from(document.querySelectorAll("#how .console"))
            .map((scene, at) => ({ at, on: scene.classList.contains("is-on"), visible: getComputedStyle(scene).visibility === "visible", box: scene.getBoundingClientRect().toJSON() }))
            .filter((scene) => scene.on && scene.visible),
        );

      if (width.mobile) {
        const steps = await page.locator("#how .st").evaluateAll((all) =>
          all.map((step) => {
            const scene = step.querySelector(".console")!;
            const sidebar = scene.querySelector(".sb")!;
            return { textBottom: step.querySelector(".st-text")!.getBoundingClientRect().bottom, sceneTop: scene.getBoundingClientRect().top, sidebar: getComputedStyle(sidebar).display };
          }),
        );

        expect(steps.length).toBe(4);
        for (const step of steps) {
          expect(step.sceneTop).toBeGreaterThanOrEqual(step.textBottom);
          expect(step.sidebar).toBe("none");
        }
        expect(await page.locator(".story-stage").evaluate((stage) => getComputedStyle(stage).display)).toBe("none");
      } else {
        expect(await page.locator(".story-stage").evaluate((stage) => getComputedStyle(stage).position)).toBe("sticky");
        for (const order of [
          [0, 1, 2, 3],
          [2, 1, 0],
        ]) {
          for (const index of order) {
            await page.locator("#how .st").nth(index).evaluate((step) => {
              const box = step.getBoundingClientRect();
              window.scrollTo({ top: window.scrollY + box.top + box.height / 2 - window.innerHeight / 2, behavior: "instant" });
            });
            await page.waitForTimeout(300);
            const scenes = await shown();

            expect(scenes.map((scene) => scene.at)).toEqual([index]);
            expect(scenes[0]!.box.top).toBeGreaterThanOrEqual(0);
            expect(scenes[0]!.box.bottom).toBeLessThanOrEqual(width.viewport.height);
            expect(scenes[0]!.box.right).toBeLessThanOrEqual(width.viewport.width - 8);
            expect(await page.locator(".stage-now").textContent()).toBe(`0${index + 1}`);
          }
        }
      }

      const button = await page.locator("#primary-download").boundingBox();
      const column = await page.locator(".hero-title").boundingBox();

      if (width.mobile) expect(Math.abs(button!.width - column!.width)).toBeLessThanOrEqual(1);
      else expect(button!.width).toBeLessThan(column!.width / 2);
      await page.context().close();
    });
  }

  // A table drawn in a console keeps to its own column, as the console's tables do: none reaches past the pane it
  // stands in into the panel beside it, at any width.
  for (const width of WIDTHS) {
    test(`a console's table stays inside its pane at ${width.name}`, async () => {
      const page = await opened(width, "/");
      const spills = await page.locator(".ui-console table").evaluateAll((all) =>
        all
          .map((table) => {
            const pane = table.parentElement?.getBoundingClientRect();
            const box = table.getBoundingClientRect();

            if (pane === undefined || pane.width === 0 || box.width === 0) return 0;

            return Math.max(0, box.right - pane.right, pane.left - box.left);
          })
      );

      expect(spills.length).toBeGreaterThan(0);
      expect(Math.max(...spills)).toBeLessThan(0.5);
      await page.context().close();
    });
  }

  // An agent at work turns its ring around its own picture, as the console's busy mark does: the ring's centre is the
  // picture's, at every width, in every drawn console of the page.
  for (const width of WIDTHS) {
    test(`a busy ring stands centred on its agent's picture at ${width.name}`, async () => {
      const page = await opened(width, "/");
      const offsets = await page.locator(".ui-console .busy").evaluateAll((all) =>
        all
          .map((busy) => {
            const picture = busy.querySelector(".av")?.getBoundingClientRect();
            const ring = busy.querySelector(".ring")?.getBoundingClientRect();

            if (picture === undefined || ring === undefined || picture.width === 0) return 0;

            return Math.max(
              Math.abs(ring.left + ring.width / 2 - (picture.left + picture.width / 2)),
              Math.abs(ring.top + ring.height / 2 - (picture.top + picture.height / 2))
            );
          })
      );

      expect(offsets.length).toBeGreaterThan(0);
      expect(Math.max(...offsets)).toBeLessThan(0.5);
      await page.context().close();
    });
  }

  // Without the script a desktop shows every step's scene beside its own words, whole, none of them held still.
  test("the story without the script at the desktop's width", async () => {
    const context = await browser.newContext({ viewport: WIDTHS[0]!.viewport, javaScriptEnabled: false });
    const page = await context.newPage();

    await page.goto(`${site.origin}/`, { waitUntil: "load" });
    const steps = await page.locator("#how .st").evaluateAll((all) =>
      all.map((step) => {
        const text = step.querySelector(".st-text")!.getBoundingClientRect();
        const scene = step.querySelector(".console")!;
        const box = scene.getBoundingClientRect();
        return { position: getComputedStyle(scene).position, shown: getComputedStyle(scene).visibility === "visible", textRight: text.right, sceneLeft: box.left, sceneTop: box.top, sceneBottom: box.bottom };
      }),
    );

    expect(steps.length).toBe(4);
    for (const [at, step] of steps.entries()) {
      expect(step.position).toBe("relative");
      expect(step.shown).toBe(true);
      expect(step.sceneLeft).toBeGreaterThanOrEqual(step.textRight);
      if (at > 0) expect(step.sceneTop).toBeGreaterThanOrEqual(steps[at - 1]!.sceneBottom);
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
      const strikes = await page.locator(".strike").evaluateAll((words) => words.map((word) => getComputedStyle(word).backgroundSize));

      expect(faint).toEqual([]);
      expect(strikes.length).toBe(4);
      for (const size of strikes) expect(size.startsWith("0")).toBe(false);
      await context.close();
    });
  }

  // The drawn screens live while they are idle in view: the hero's console changes within every few seconds and a new
  // TODO row arrives; scrolled out of view it stands still, and it comes back to life once it is in view again.
  async function moving(width: (typeof WIDTHS)[number]) {
    const context = await browser.newContext({ viewport: width.viewport, isMobile: width.mobile, hasTouch: width.mobile, reducedMotion: "no-preference" });
    const page = await context.newPage();

    await page.goto(`${site.origin}/`, { waitUntil: "load" });
    await page.evaluate(() => {
      const counts = new Map<Element, number>();
      (window as unknown as { changes: (selector: string) => number }).changes = (selector: string) => {
        const root = document.querySelector(selector)!;
        if (!counts.has(root)) {
          counts.set(root, 0);
          new MutationObserver((records) => counts.set(root, counts.get(root)! + records.length)).observe(root, { subtree: true, childList: true, attributes: true, characterData: true });
        }
        return counts.get(root)!;
      };
    });
    const changes = (selector: string) => page.evaluate((one) => (window as unknown as { changes: (selector: string) => number }).changes(one), selector);

    return { context, page, changes };
  }

  test("the hero's console lives in view and stands still out of it", async () => {
    const { context, page, changes } = await moving(WIDTHS[0]!);
    const rows = () => page.locator(".hv .todo-row:not(.off)").count();
    const before = await rows();

    await page.evaluate(() => window.scrollTo({ top: 420, behavior: "instant" }));
    let last = await changes(".hv");
    for (let window = 0; window < 4; window++) {
      await page.waitForTimeout(4500);
      const now = await changes(".hv");

      expect(now).toBeGreaterThan(last);
      last = now;
    }
    // By the fifth event this turn's item has unfolded in the queue.
    await page.waitForTimeout(2000);
    expect(await rows()).toBeGreaterThan(before - 1);

    await page.locator("#download").evaluate((section) => section.scrollIntoView({ behavior: "instant" }));
    await page.waitForTimeout(600);
    const away = await changes(".hv");
    await page.waitForTimeout(6000);
    expect(await changes(".hv")).toBe(away);

    await page.evaluate(() => window.scrollTo({ top: 420, behavior: "instant" }));
    await page.waitForTimeout(4600);
    expect(await changes(".hv")).toBeGreaterThan(away);
    await context.close();
  }, 60_000);

  // The scene of the current step plays in the stage and keeps living while the step stays current.
  test("the story's current scene lives in the stage", async () => {
    const { context, page, changes } = await moving(WIDTHS[0]!);

    await page.locator("#how-memory").evaluate((step) => {
      const box = step.getBoundingClientRect();
      window.scrollTo({ top: window.scrollY + box.top + box.height / 2 - window.innerHeight / 2, behavior: "instant" });
    });
    await page.waitForTimeout(300);
    expect(await page.locator(".stage-card .console.is-on").getAttribute("aria-label")).toBe(await page.locator("#how-memory").evaluate(() => document.querySelectorAll("#how .console")[1]!.getAttribute("aria-label")));
    let last = await changes(".stage-card .console.is-on");
    for (let window = 0; window < 3; window++) {
      await page.waitForTimeout(4500);
      const now = await changes(".stage-card .console.is-on");

      expect(now).toBeGreaterThan(last);
      last = now;
    }
    await context.close();
  }, 60_000);

  // Under reduced motion no screen moves: each stands at the moment it is built at.
  test("nothing plays under reduced motion", async () => {
    const page = await opened(WIDTHS[0]!, "/");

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
      await page.evaluate((y) => window.scrollTo({ top: y, behavior: "instant" }), at);
      await page.waitForTimeout(3000);
    }
    expect(await page.evaluate(() => (window as unknown as { moved: number }).moved)).toBe(0);
    await page.context().close();
  }, 30_000);

  // The comparison's head stays under the header while the table scrolls past, and the closing's horizon is the page's
  // own ground rising.
  test("the comparison's head sticks and the closing's horizon is the page", async () => {
    const page = await opened(WIDTHS[0]!, "/");

    await page.locator("table.compare tbody tr").nth(3).evaluate((row) => row.scrollIntoView({ block: "center" }));
    await page.waitForTimeout(200);
    expect(Math.round(await page.locator("table.compare thead th").first().evaluate((cell) => cell.getBoundingClientRect().top))).toBe(64);
    expect(await page.locator("#compare .section-head p:not(.eyebrow)").count()).toBe(0);
    const ground = await page.evaluate(() => [getComputedStyle(document.querySelector(".closing")!, "::after").backgroundColor, getComputedStyle(document.body).backgroundColor]);

    expect(ground[0]).toBe(ground[1]);
    await page.context().close();
  });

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
