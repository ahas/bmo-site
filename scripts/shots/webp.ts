import { existsSync, mkdirSync } from "node:fs";

import sharp from "sharp";

import { LOCALES, THEMES } from "./locale";

// Turns the captures in shots-out/ into the WebP sources under src/assets/shots/ the pages are built from. A
// capture's language and colour scheme are the last parts of its name, `<capture>.<locale>.<scheme>.png`, and stay
// the last parts of the source's, `<source>-<locale>-<scheme>.webp`, which the tests read to hold each guidebook
// chapter to its own language's screens in both schemes. Every screen is captured in every language the site is read in.
const from = new URL("../../shots-out/", import.meta.url).pathname;
const to = new URL("../../src/assets/shots/", import.meta.url).pathname;
const NAMES = [
  "console-room", "console-room-phone", "archive-document", "note", "brain", "agents", "cards", "org", "delegation", "catalogue", "personal-apps", "language", "start-guide",
];

mkdirSync(to, { recursive: true });
for (const name of NAMES) {
  for (const locale of LOCALES) {
    for (const theme of THEMES) {
      const source = `${from}${name}.${locale}.${theme}.png`;

      if (!existsSync(source)) continue;

      const written = await sharp(source).webp({ quality: 92 }).toFile(`${to}${name}-${locale}-${theme}.webp`);

      console.log(`${name}-${locale}-${theme}`, written.width, written.height, written.size);
    }
  }
}
