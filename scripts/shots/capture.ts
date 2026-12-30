// Takes the guidebook's screens on the console bmo-web stands up for its browser tests (its
// tests/support/browser-console.ts, address in BMO_CONSOLE_TEST_URL), with the units' own screens inside it and demo
// answers, in both colour schemes, into shots-out/<screen>.<language>.<scheme>.png. A page that shows a test name,
// anything of this machine or an error, or lacks the demo words it is taken for, is not saved and fails the run.
// Usage: `bun scripts/shots/capture.ts <en|ko|ja|zh|all> [screen ...]`, every screen where none is named.
import { mkdirSync, rmSync } from "node:fs";

import { chromium } from "playwright-core";

import { artifactAnswer, artifactWords } from "./artifact-shot";
import { PERSON, brainAnswer, brainWords } from "./brain-shot";
import { APP_SCREENS } from "./console-apps-shot";
import { CONSOLE_SCREENS } from "./console-screens-shot";
import { OUT, demoContext, faultsOf, open, pageWords, signedIn, swapTexts } from "./console";
import { MESSAGES, ROOM_TITLES, TITLES } from "./demo";
import { LOCALES, THEMES, localeOf, packName } from "./locale";
import { NOTE_FOLDERS, OPEN_NOTE, noteAnswer, noteWords } from "./note-shot";
import { answerUnit, bringUnits, unitWords } from "./units";

import type { Screen } from "./console";
import type { Locale } from "./locale";

/** The supervisor the start guide names, a made-up name in each language. */
const SUPERVISOR: Record<Locale, string> = { en: "Mina", ko: "미나", ja: "ミナ", zh: "米娜" };

const guide = (locale: Locale) => ({
  flow: "platform", steps: ["supervisor-name", "supervisor-model", "supervisor-persona", "company", "talk"], step: "supervisor-name", need: "supplied",
  supplyLater: false, road: null, roads: [], finished: false, opens: true, leavable: false, supervisorMissing: true,
  draft: { name: SUPERVISOR[locale], provider: "", model: "", persona: "none", personaText: "" }, answering: ["claude-code"],
});

// The room's first words are what the capture waits for, the last of them and the TODO board's own.
const room = (name: string, over: Partial<Screen> = {}): Screen => ({
  name,
  path: "/rooms/42",
  words: (locale) => [ROOM_TITLES[locale]["42"]!, MESSAGES[locale].at(-1)!.text.slice(0, 6), ...(name === "console-room" ? [TITLES[locale][1288]] : [])],
  ...over,
});

const SCREENS: Screen[] = [
  room("console-room"),
  // Three messages fewer, so every language's conversation fits the phone from the same one on.
  room("console-room-phone", { width: 390, height: 844, skip: 3 }),
  ...CONSOLE_SCREENS,
  ...APP_SCREENS,
  {
    name: "brain",
    path: "/brain/1?subject=1&memory=45",
    prepare: (context, locale) => answerUnit(context, "brain", brainAnswer(locale)),
    // The person's sheet, folded as the screen opens, is unfolded over the memories.
    act: (page, locale) => page.getByText(unitWords("brain", packName(locale)).brain.label.sheet_of.replace("{name}", PERSON)).click(),
    words: brainWords,
  },
  {
    name: "note",
    path: `/note/${OPEN_NOTE}`,
    prepare: (context, locale) => answerUnit(context, "note", noteAnswer(locale)),
    // The folders the open note stands in are unfolded, and the pointer taken off the list so no hover title stands.
    act: async (page) => {
      for (const id of NOTE_FOLDERS) {
        const row = page.locator(`[data-folder="${id}"] button[aria-expanded="false"]`).first();

        await page.locator(`[data-folder="${id}"]`).first().waitFor();
        if ((await row.count()) > 0) await row.click();
      }
      await page.mouse.move(1200, 850);
    },
    words: noteWords,
  },
  {
    name: "archive-document",
    path: "/artifact/31",
    prepare: (context, locale) => answerUnit(context, "artifact", artifactAnswer(locale)),
    words: artifactWords,
  },
  {
    name: "start-guide",
    path: "/start",
    prepare: (context, locale) => context.route(/\/api\/me\/guide$/, (route) => route.fulfill({ json: guide(locale) })),
    words: (locale) => [SUPERVISOR[locale]],
  },
];

const [language, ...asked] = process.argv.slice(2);
const locales: readonly Locale[] = language === "all" ? LOCALES : [localeOf(language)];
const unknown = asked.filter((name) => !SCREENS.some((screen) => screen.name === name));

if (unknown.length > 0) throw new Error(`no screen named ${unknown.join(", ")}`);

const screens = asked.length > 0 ? SCREENS.filter((screen) => asked.includes(screen.name)) : SCREENS;
const failed: string[] = [];

mkdirSync(OUT, { recursive: true });

const session = await signedIn();
const browser = await chromium.launch();

try {
  for (const locale of locales) {
    for (const screen of screens) {
      for (const theme of THEMES) {
        const shot = `${screen.name}.${locale}.${theme}`;

        // A capture that fails leaves no earlier one to be taken for it.
        rmSync(`${OUT}${shot}.png`, { force: true });

        const context = await demoContext(browser, session, theme, locale, screen);

        try {
          await bringUnits(context);
          await screen.prepare?.(context, locale);

          const page = await open(context, screen.path, locale);

          try {
            await screen.act?.(page, locale);

            // Waited for before the check, which says what is missing where they never come.
            const words = screen.words(locale);
            for (let waited = 0; waited < 60_000; waited += 500) {
              const shown = await pageWords(page);
              if (words.every((word) => shown.includes(word))) break;
              await page.waitForTimeout(500);
            }
            await page.evaluate(() => document.fonts.ready);
            await page.waitForTimeout(2500);
            await swapTexts(page, locale);

            const faults = await faultsOf(page, screen, locale);

            if (faults.length > 0) throw new Error(faults.join("; "));
            await page.screenshot({ path: `${OUT}${shot}.png` });
            console.log("saved", shot);
          } catch (error) {
            console.log("at", page.url(), (await pageWords(page)).replace(/\s+/g, " ").slice(0, 600));
            throw error;
          }
        } catch (error) {
          failed.push(shot);
          console.log("failed", shot, String(error).slice(0, 600));
        } finally {
          await context.close();
        }
      }
    }
  }
} finally {
  await browser.close();
}

if (failed.length > 0) {
  console.log(`${failed.length} captures failed: ${failed.join(", ")}`);
  process.exit(1);
}
