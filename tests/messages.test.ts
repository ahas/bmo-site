import { describe, expect, test } from "bun:test";

import { LOCALES, messagesFor } from "../src/i18n";
import { ICON_PATHS } from "../src/lib/icons";
import { CONSOLE } from "../src/i18n/console";
import { FAQ } from "../src/i18n/faq";

// Every language holds the same keys by its type; this holds the lists to the same length too, so a story step, a
// struck phrase, a question or a line of a drawn screen is never missing from one language, the hero's marked word
// stands in its own language's title, and no word the page shows holds an em dash.

const english = messagesFor("en");
const LISTS = {
  "hero.titleLines": (m: typeof english) => m.hero.titleLines,
  "hero.checks": (m: typeof english) => m.hero.checks,
  "difference.struck": (m: typeof english) => m.difference.struck,
  "difference.lines": (m: typeof english) => m.difference.lines,
  "how.steps": (m: typeof english) => m.how.steps,
  "features.items": (m: typeof english) => m.features.items,
  "screens.items": (m: typeof english) => m.screens.items,
  "whatsNew.items": (m: typeof english) => m.whatsNew.items,
};
const CONSOLE_LISTS = {
  "hero.variants": (c: (typeof CONSOLE)["en"]) => c.hero.variants,
  "night.titles": (c: (typeof CONSOLE)["en"]) => Object.keys(c.night.titles),
  "lesson.others": (c: (typeof CONSOLE)["en"]) => c.lesson.others,
  "job.describe": (c: (typeof CONSOLE)["en"]) => c.job.describe,
  "org.apps": (c: (typeof CONSOLE)["en"]) => c.org.apps,
  "artifact.rows": (c: (typeof CONSOLE)["en"]) => c.artifact.rows,
};

describe("the messages", () => {
  for (const { code } of LOCALES) {
    const messages = messagesFor(code);

    test(`${code} holds every list at the English length`, () => {
      for (const [name, list] of Object.entries(LISTS)) expect([name, list(messages).length]).toEqual([name, list(english).length]);
      for (const [name, list] of Object.entries(CONSOLE_LISTS)) expect([name, list(CONSOLE[code]).length]).toEqual([name, list(CONSOLE.en).length]);
      expect(FAQ[code].items.length).toBe(FAQ.en.items.length);
      for (const [index, step] of messages.how.steps.entries()) {
        expect(step.note.trim().length).toBeGreaterThan(0);
        expect(step.id).toBe(english.how.steps[index]!.id);
      }
    });

    test(`${code} names a drawn icon on every feature and every new thing`, () => {
      for (const item of [...messages.features.items, ...messages.whatsNew.items]) expect(Object.keys(ICON_PATHS)).toContain(item.icon);
    });

    test(`${code} marks a word its own title holds`, () => {
      expect(messages.hero.titleLines.some((line) => line.includes(messages.hero.titleMark))).toBe(true);
    });

    test(`${code} shows no em dash`, () => {
      expect(JSON.stringify([messages, CONSOLE[code], FAQ[code]])).not.toContain("—");
    });
  }
});
