# Conventions of bmo-site

- **A static site.** Astro builds every page into `dist/`; no server code, no client framework. Script stays optional
  and inline, one small module per live area (the first screen, the story's stage, each live fragment, the header):
  the page reads fully without it, and each module only adds motion, plays the drawn screens' live parts while they
  are in view, and lifts the story's scenes into its sticky stage. The one exception is language: the English home page's head moves
  a reader of another language on, and a picked language is kept in the browser.
- **Four languages, one shape.** Every word a page shows lives in `src/i18n/` (`en.ts`, `ko.ts`, `ja.ts`, `zh.ts`),
  which keep the same keys; a section takes its words from there, never inline. The first screen's title is the English
  catchphrase of `src/i18n/catchphrase.ts`, shown as written, capitals and all, in every language and never
  translated. English is at `/`, Korean at `/ko/`, Japanese at `/ja/`, Simplified Chinese at `/zh/`. Product names
  stay as they are in every language. Opened from outside the site by a reader, `/` goes to the picked language, else
  to the first of the device's languages the site has, English or none of them giving Korean in the `Asia/Seoul` time
  zone and English elsewhere. An address under a language code and a search engine's collector are never moved.
- **The home page draws its screens; the guidebook captures its own.** The home page shows no screenshot: every
  screen it shows is drawn in the page by a component under `src/components/console/`, reproducing the console's own
  composition and tokens (the `.ui-console` scope: the console's teal and zinc theme, Pretendard, Material Symbols,
  its radii, bar heights and motion) with the console's own labels from `src/i18n/`, so it stands in the page's own
  language and colour scheme at every width, and it is one picture to a screen reader, read by its words. One
  component draws each console screen, whichever section shows it. The first screen turns
  through the room, projects, notes, mail and the calendar; the story shows what plugs in (AI, voice, messengers,
  computers); what's new stands over the marketplace; the screens section holds pipelines, research, the drive, the
  theater, the brain and the organisation. A guidebook chapter names its screenshots in its front matter,
  the same screens in every language, and each page shows them captured in its own language: a screen not yet
  captured in a language is captured, never swapped for another. Every capture is taken dark and light, a source's
  name ends in `-<en|ko|ja|zh>-<dark|light>`, the page shows the capture of the scheme it stands in, and the tests
  hold every chapter and page to it.
- **Three reading sections beside the home page.** The guidebook (`/guide/`), the API reference (`/api/`) and the
  release notes (`/releases/`) stand in all four languages under `src/pages/[...locale]/`, their surrounding words in
  `src/i18n/docs.ts`. The guidebook's chapters are Markdown, `src/content/guide/<language>/<chapter>.md`, Korean the
  source and every language holding the same chapters; a chapter names its screenshots in its front matter.
- **The API reference renders a snapshot.** `bun run openapi` reads every public unit's `docs/openapi.json` from its
  main branch through the unit's checkout in the workspace (references into another unit's document read the same
  way), bundles each with Swagger Parser and writes it under `src/data/openapi/` with `snapshot.json`; commit the
  refreshed snapshot. At build time Swagger Parser resolves each document and the pages render it statically, a page a
  unit; the search reads `/api/search.json`. Descriptions are the units' own English.
- **Release notes are data.** `src/data/releases.json` holds one entry a stable release or patch, newest first: its
  version (the whole set shares one) and its notes in all four languages with the same sections and items. Whether it
  is released, and its date, are read off the git tags when the site is built: an entry is released from the first
  build after its tag `v<version>` stands, dated the day the tag was made in the platform's time zone, and `upcoming`
  before. A release adds its entry at the head before it is released; the page needs no other change. Nightlies, alphas, betas and release candidates have no
  entry; the page's words state the versioning scheme and the desktop update channels.
- **Public repositories only.** `src/lib/repositories.ts` lists what the site links to; a repository that is not
  public is never named or linked anywhere on the site.
- **Invented, harmless data in pictures, never called a demo.** A drawn screen holds invented, harmless data (no real
  person, room, message or company), every state and event it shows is one BMO's documents describe, and no shown
  word, caption or alternative text calls it a demo, a sample or an illustration. Screenshots are taken on the console bmo-web
  stands up for its browser tests, with demo answers (`scripts/shots/`), are checked by eye for people, rooms, messages, company
  names and personal data, and are committed as WebP under `src/assets/shots/`; the build makes the AVIF and WebP
  sizes.
- **Describe only what the public repositories contain.** No claim the code does not back. The comparison
  (`src/lib/comparison.ts`) sets BMO beside products that, like it, carry work from a chat or an issue toward a
  result, never beside the models or coding agents BMO runs on. A claim about one of them rests on its official
  documentation, named beside the data with the day it was read, and says only what that documentation describes.
- **Dark first, light on request, accessible.** The page stands dark, and light where the reader's system asks for
  it (`prefers-color-scheme`). Colours are the tokens in `src/styles/tokens.css`, set again for the light
  scheme; text keeps at least 4.5:1 contrast in both, every picture has alternative text, every control is reachable
  by keyboard and at least 44px high on a phone.
- **Checks:** `bun run check`, then `bun run build && bun run test`, which opens the four built home pages at 1440,
  1024 and 390 pixels and fails on a section without its heading, a drawn screen's words in another language, a
  footnote of the comparison missing, a language menu that does not reach every version, a horizontal overflow or a
  control lower than 44px on a phone, a drawn screen that is not light in the light scheme, a story whose stage does
  not follow its steps, a part not drawn before it is scrolled to, and a drawn screen that stands still while idle in
  view or moves off-screen or under reduced motion; and
  holds the reading sections to every language, every public unit with a snapshot, the same chapters, screens and
  release shape in every language, every screen captured in every language and scheme, no repository that is not
  public, no host of the domain but the site's own and the package host the install commands name (`pkg.ahas.io`), and
  no em dash. `bun run check`
  leaves out the capture scripts under `scripts/shots/`, which read the units checked out beside this repository, and
  a test holds every file it does read to imports inside this repository.
- **English in code, comments and commits.** Other languages stand only in `src/i18n/`, the role words of
  `src/lib/repositories.ts`, the guidebook's chapters, the release notes' data and the shots' demo data.
