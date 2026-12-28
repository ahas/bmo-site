import { en } from "./en";
import { ja } from "./ja";
import { ko } from "./ko";
import { zh } from "./zh";

import type { Messages } from "./en";

export type Locale = "en" | "ko" | "ja" | "zh";
export type { Messages };

/** The languages the site is read in, in the order the language menu lists them, each by its own name. */
export const LOCALES: { code: Locale; name: string }[] = [
  { code: "en", name: "English" },
  { code: "ko", name: "한국어" },
  { code: "ja", name: "日本語" },
  { code: "zh", name: "简体中文" },
];

/** Where the browser keeps the language a reader picked on the page. */
export const LANGUAGE_KEY = "bmo-site-language";

const MESSAGES: Record<Locale, Messages> = { en, ko, ja, zh };

export function messagesFor(locale: Locale): Messages {
  return MESSAGES[locale];
}

/**
 * Where a page that stands in every language is built: English at the root and every other language under its code,
 * the way the home page stands. A page under src/pages/[...locale]/ takes these as its static paths.
 */
export function localePaths(): { params: { locale: string | undefined }; props: { locale: Locale } }[] {
  return LOCALES.map(({ code }) => ({ params: { locale: code === "en" ? undefined : code }, props: { locale: code } }));
}

/** Words with their `{name}` places filled. */
export function fill(words: string, values: Record<string, string | number>): string {
  return words.replace(/\{(\w+)\}/g, (place, name: string) => (name in values ? String(values[name]) : place));
}
