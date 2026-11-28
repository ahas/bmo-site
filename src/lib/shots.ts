import type { Locale } from "../i18n";

// The screenshots the guidebook's chapters show, each captured in the page's own language and in both colour schemes. A
// capture's file name ends in both, `<screen>-<language>-<scheme>.webp`: the page shows the dark capture where it stands
// dark and the light one where it stands light. Which screens a chapter shows is its front matter's.

export interface Themed {
  dark: ImageMetadata;
  light: ImageMetadata;
}

const FILES = import.meta.glob<{ default: ImageMetadata }>("../assets/shots/*.webp", { eager: true });

/** One screen's captures in a language, in both colour schemes. */
export function shot(screen: string, locale: Locale): Themed {
  const one = (scheme: "dark" | "light") => {
    const file = FILES[`../assets/shots/${screen}-${locale}-${scheme}.webp`];

    if (!file) throw new Error(`no capture ${screen}-${locale}-${scheme}.webp under src/assets/shots/`);

    return file.default;
  };

  return { dark: one("dark"), light: one("light") };
}
