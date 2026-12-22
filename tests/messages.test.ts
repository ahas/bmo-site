import { expect, test } from "bun:test";

import { LOCALES, messagesFor } from "../src/i18n";
import { CONSOLE } from "../src/i18n/console";
import { DOCS } from "../src/i18n/docs";
import { FAQ } from "../src/i18n/faq";
import { START } from "../src/i18n/start";

import type { Locale } from "../src/i18n";

// The types hold the keys, not the lengths of the lists: a story step, a question or a line of a drawn screen is never
// missing from one language.

/** The keys and list lengths of a value, its words left out. */
function shape(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(shape);
  if (value && typeof value === "object") return Object.fromEntries(Object.entries(value).map(([key, one]) => [key, shape(one)]));

  return typeof value;
}

const words = (code: Locale) => [messagesFor(code), CONSOLE[code], FAQ[code], DOCS[code], START[code]];

test("every language holds the keys and list lengths of English", () => {
  for (const { code } of LOCALES) expect([code, shape(words(code))]).toEqual([code, shape(words("en"))]);
});
