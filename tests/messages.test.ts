import { describe, expect, test } from "bun:test";

import { LOCALES, messagesFor } from "../src/i18n";

// Every language holds the same keys by its type; this holds the lists to the same length too, so a story step, a
// struck phrase or a line of a drawn screen is never missing from one language, and the hero's marked word stands in its
// own language's title.

const english = messagesFor("en");
const LISTS = {
  "hero.checks": (m: typeof english) => m.hero.checks,
  "difference.struck": (m: typeof english) => m.difference.struck,
  "difference.lines": (m: typeof english) => m.difference.lines,
  "how.steps": (m: typeof english) => m.how.steps,
  "how.mock.log": (m: typeof english) => m.how.mock.log,
  "how.mock.checks": (m: typeof english) => m.how.mock.checks,
  "features.demo.rooms": (m: typeof english) => m.features.demo.rooms,
  "features.demo.gpus": (m: typeof english) => m.features.demo.gpus,
  "features.items": (m: typeof english) => m.features.items,
  "screens.items": (m: typeof english) => m.screens.items,
  "console.rooms": (m: typeof english) => m.console.rooms,
  "console.tasks": (m: typeof english) => m.console.tasks,
  "console.agents.rows": (m: typeof english) => m.console.agents.rows,
  "console.job.steps": (m: typeof english) => m.console.job.steps,
  "console.memory.rows": (m: typeof english) => m.console.memory.rows,
  "console.report.rows": (m: typeof english) => m.console.report.rows,
  "console.settings.rows": (m: typeof english) => m.console.settings.rows,
  "console.settings.appNames": (m: typeof english) => m.console.settings.appNames,
};

describe("the messages", () => {
  for (const { code } of LOCALES) {
    const messages = messagesFor(code);

    test(`${code} holds every list at the English length`, () => {
      for (const [name, list] of Object.entries(LISTS)) expect([name, list(messages).length]).toEqual([name, list(english).length]);
      for (const step of messages.how.steps) expect(step.note.trim().length).toBeGreaterThan(0);
    });

    test(`${code} marks a word its own title holds`, () => {
      expect(messages.hero.titleLines.some((line) => line.includes(messages.hero.titleMark))).toBe(true);
    });
  }
});
