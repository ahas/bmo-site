// The console bmo-web stands up for its browser tests (its tests/support/browser-console.ts, address in
// BMO_CONSOLE_TEST_URL), signed in as one of its fixture accounts and answered with demo data in place of what its
// stand-ins hold, and the check every page passes before it is captured: no test name, nothing of this machine, no
// error, and the made-up words the screen is there to show.
import { homedir, hostname, userInfo } from "node:os";

import { MESSAGES, TEXT_SWAPS, doneOf, queueOf, roomsOf } from "./demo";
import { browserLocale, packName } from "./locale";

import type { Browser, BrowserContext, Page } from "playwright-core";
import type { Locale, Theme } from "./locale";

/** One capture: where the console is taken, what answers it there, and what must stand on it. */
export interface Screen {
  name: string;
  /** The console path the capture is taken at, below the console's base path. */
  path: string;
  width?: number;
  height?: number;
  /** How many of the room's first messages are left out, so a smaller screen opens on the same one in every language. */
  skip?: number;
  prepare?(context: BrowserContext, locale: Locale): Promise<unknown>;
  act?(page: Page, locale: Locale): Promise<void>;
  /** The made-up words the capture is taken for: it waits for them and is refused without them. */
  words(locale: Locale): string[];
}

export const ORIGIN = (() => {
  const origin = process.env.BMO_CONSOLE_TEST_URL;

  if (!origin) throw new Error("set BMO_CONSOLE_TEST_URL to the console bmo-web stands up for its browser tests");

  return origin.replace(/\/$/, "");
})();

/** The console's base path, as its address gives it. */
export const BASE = new URL(ORIGIN).pathname.replace(/\/$/, "");

export const OUT = new URL("../../shots-out/", import.meta.url).pathname;

const escaped = (text: string): string => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

// The stand-ins' own names, and whatever would name the machine the capture is taken on.
const FORBIDDEN: RegExp[] = [
  /\bAgent [AC]\b/, /agent-topbar/, /\bscreen-/, /Repository A\b/, /Look into a thing/, /claude-02/, /\.service\b/,
  ...[hostname(), userInfo().username, homedir()].map((name) => new RegExp(`(?<![A-Za-z0-9])${escaped(name)}(?![A-Za-z0-9])`, "i")),
];

/** The session cookie of the fixture account the captures sign in with. */
export async function signedIn(): Promise<{ name: string; value: string }> {
  const login = await fetch(`${ORIGIN}/api/auth/login`, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ name: "agent-topbar", password: "fixture-password-1558" }) });
  const cookie = login.headers.get("set-cookie")?.split(";")[0];

  if (!login.ok || !cookie) throw new Error(`the fixture account could not sign in: ${login.status}`);

  const at = cookie.indexOf("=");

  return { name: cookie.slice(0, at), value: cookie.slice(at + 1) };
}

/**
 * A context signed in for one screen, in the scheme and the language given, with the demo rooms, board and avatar
 * answered. The console speaks the browser's language where the account names none, so the language is the
 * browser's. A route a screen adds afterwards is tried before these.
 */
export async function demoContext(browser: Browser, session: { name: string; value: string }, theme: Theme, locale: Locale, screen: Screen): Promise<BrowserContext> {
  const width = screen.width ?? 1440;
  const phone = width < 600;
  const context = await browser.newContext({
    viewport: { width, height: screen.height ?? 900 }, deviceScaleFactor: 2, isMobile: phone, hasTouch: phone, serviceWorkers: "block", reducedMotion: "reduce", colorScheme: theme,
    locale: browserLocale(locale),
  });

  // A loaded machine serves the console slowly; a capture waits for it rather than failing.
  context.setDefaultNavigationTimeout(120_000);
  context.setDefaultTimeout(60_000);
  await context.addCookies([{ ...session, url: ORIGIN }, { name: "nuxt-color-mode", value: theme, url: ORIGIN }]);
  await context.route(/\/api\/rooms(\?|$)/, (route) => (route.request().method() === "GET" ? route.fulfill({ json: roomsOf(locale) }) : route.continue()));
  await context.route(/\/api\/pinned-rooms$/, (route) => (route.request().method() === "GET" ? route.fulfill({ json: { rooms: [42] } }) : route.continue()));
  await context.route(/\/api\/control$/, (route) => route.fulfill({ json: { reachable: true, ownerChatId: 42 } }));
  await context.route(/\/api\/rooms\/42\/messages/, (route) => route.fulfill({ json: { messages: MESSAGES[locale].slice(screen.skip ?? 0), judgements: [], hasMore: false } }));
  await context.route(/\/api\/todos(\?|$)/, async (route) => {
    if (route.request().method() !== "GET") return route.continue();
    const board = (await (await route.fetch()).json()) as any;
    const [queue, done] = [queueOf(locale), doneOf(locale)];
    await route.fulfill({ json: { ...board, queue, done, doneTotal: 128, standing: { ...board.standing, queue: queue.length, running: 1 } } });
  });
  // The stand-ins' usage sources stand nearly spent, which the meter's icon says in red.
  await context.route(/\/api\/usage-sources$/, (route) => route.fulfill({ json: [] }));
  // The demo words already stand in the language read, so the translator answers each as it was asked.
  await context.route(/\/api\/gate\/translations$/, (route) => route.fulfill({ json: { readings: (route.request().postDataJSON() as { originals: string[] }).originals.map((text) => ({ text, whole: true })) } }));
  // The stand-ins' monitor reads this machine's own logs, so they are answered empty whatever asks.
  await context.route(/\/api\/monitor\/log(s|-sources)/, (route) => route.fulfill({ json: [] }));

  const icon = await Bun.file(new URL("../../public/icon.svg", import.meta.url)).text();

  await context.route(/\/api\/avatars(\?|$)/, async (route) => {
    const list = (await (await route.fetch()).json()) as any[];
    await route.fulfill({ json: [...list.filter((a) => !(a.kind === "person" && a.id === 501)), { kind: "person", id: 501, url: `${BASE}/api/avatars/person/501?v=demo` }] });
  });
  await context.route(/\/api\/avatars\/person\/501/, (route) => route.fulfill({ body: icon, contentType: "image/svg+xml" }));

  return context;
}

/**
 * Opens a screen from BMO's room through the console's own router. The first page is drawn by the console's server,
 * with its own list of unit screens out of reach of what the context answers, so the browser is made to read that list
 * again before the screen is gone to.
 */
export async function open(context: BrowserContext, path: string, locale: Locale): Promise<Page> {
  const page = await context.newPage();

  page.on("pageerror", (error) => console.log("page error", String(error).slice(0, 300)));
  page.on("response", (response) => {
    if (response.status() >= 400) console.log(response.status(), new URL(response.url()).pathname);
  });
  await page.goto(`${ORIGIN}/rooms/42`);
  await page.getByText(MESSAGES[locale].at(-1)!.text.slice(0, 6)).first().waitFor({ state: "visible" });

  const screens = page.waitForResponse((response) => new URL(response.url()).pathname === `${BASE}/api/console-bundles`);

  await page.evaluate(() => document.dispatchEvent(new Event("visibilitychange")));
  await screens;
  await page.waitForTimeout(1500);
  if (path !== "/rooms/42") {
    await page.evaluate((to) => (document.querySelector("#__nuxt") as any).__vue_app__.config.globalProperties.$router.push(to), path);
  }

  return page;
}

/** The stand-ins' names still on the page, swapped for demo names in the language given. */
export async function swapTexts(page: Page, locale: Locale): Promise<void> {
  const swaps = TEXT_SWAPS[locale].map(([from, to]) => [`${escaped(from)}${/\w$/.test(from) ? "(?![A-Za-z0-9])" : ""}`, to] as const);

  await page.evaluate((all) => {
    const swapped = (text: string) => all.reduce((out, [from, to]) => out.replace(new RegExp(from, "g"), () => to), text);
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
      const text = swapped(node.nodeValue ?? "");
      if (text !== node.nodeValue) node.nodeValue = text;
    }
    for (const attribute of ["placeholder", "title", "aria-label"]) {
      for (const element of document.querySelectorAll(`[${attribute}]`)) {
        const text = swapped(element.getAttribute(attribute)!);
        if (text !== element.getAttribute(attribute)) element.setAttribute(attribute, text);
      }
    }
  }, swaps);
}

/** Every word a reader could meet on the page: what it shows, its attributes' words and its fields' values. */
export function pageWords(page: Page): Promise<string> {
  return page.evaluate(() => {
    const words = [document.body.innerText];
    for (const element of document.querySelectorAll("[placeholder], [title], [aria-label]")) {
      words.push(element.getAttribute("placeholder") ?? "", element.getAttribute("title") ?? "", element.getAttribute("aria-label") ?? "");
    }
    for (const field of document.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>("input, textarea")) words.push(field.value);

    return words.join("\n");
  });
}

/** Why the page as it stands may not be captured; nothing where it may. */
export async function faultsOf(page: Page, screen: Screen, locale: Locale): Promise<string[]> {
  const pack = (await import(`../../../web/client/apps/web/i18n/locales/${packName(locale)}.yaml`)).default;
  const words = await pageWords(page);
  const faults = FORBIDDEN.filter((name) => name.test(words)).map((name) => `shows ${words.match(name)![0]}`);
  // An error stands as an alert line or on the console's notice island; a demo screen has neither.
  const errors = await page.locator('[role="alert"], .bmo-island').evaluateAll((all) => all.filter((one) => one.checkVisibility()).map((one) => (one as HTMLElement).innerText.trim()).filter(Boolean));

  faults.push(...errors.map((text) => `shows an error: ${text.slice(0, 200)}`));
  if (words.includes(pack.control.error.unreachable)) faults.push("says the bot cannot be reached");
  faults.push(...screen.words(locale).filter((text) => !words.includes(text)).map((text) => `lacks ${text}`));

  return faults;
}
