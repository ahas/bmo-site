// The languages and colour schemes a capture is taken in: the locale given on the command line and the names the
// browser and the language packs call it by.

/** The languages every screen is captured in, one capture each, as every page of the site shows its own. */
export const LOCALES = ["en", "ko", "ja", "zh"] as const;

export type Locale = (typeof LOCALES)[number];

/** The colour schemes every screen is captured in, one capture each, as the site shows the one matching its own. */
export const THEMES = ["dark", "light"] as const;

export type Theme = (typeof THEMES)[number];

export function localeOf(argument: string | undefined): Locale {
  if ((LOCALES as readonly string[]).includes(argument ?? "")) return argument as Locale;

  throw new Error(`name the capture's locale: ${LOCALES.join(", ")}`);
}

/** The language a capture's browser speaks, which the console and the units' screens follow for a reader naming none. */
export function browserLocale(locale: Locale): string {
  return { en: "en-US", ko: "ko-KR", ja: "ja-JP", zh: "zh-CN" }[locale];
}

/** The name of the language pack the console and the units keep for the locale. */
export function packName(locale: Locale): string {
  return locale === "zh" ? "zh-CN" : locale;
}
