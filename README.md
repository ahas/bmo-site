**English** | [한국어](README.ko.md) | [日本語](README.ja.md) | [简体中文](README.zh-CN.md)

# bmo-site

The BMO project's website, served at https://bmo.ahas.io: one landing page in English at `/`, Korean at `/ko/`,
Japanese at `/ja/` and Simplified Chinese at `/zh/`, with how BMO grows with whatever is plugged into it (AI models, voice services, messengers, computers), what it holds, the console's screens drawn in the page and playing while they are in view, how BMO compares with the agent products that also carry work from a chat toward a result,
what the release adds, the two desktop apps' downloads, how a unit is added, the list of public repositories and the questions people ask. The pages stand dark, and light where the reader's
system asks for light. It is a static site built with [Astro](https://astro.build); nothing runs on a server and the pages
ship no framework to the browser. The faces (Mona Sans, JetBrains Mono, Noto Sans for Korean, Japanese and Chinese,
and the console's Pretendard) are npm packages the build serves from the site itself. The scripts a page carries are
inline and optional: they add motion where the reader allows it, play the drawn screens while they are in view,
lift the story's scenes into its stage and keep the language a reader picks, and every part of the page stands drawn
without them. The first address, `/`, opens in the picked language, else in the device's (Korean also for an English or
unlisted device in the `Asia/Seoul` time zone); the addresses under a language code move nobody.

## Build and preview

```sh
bun install
bun run build      # writes the site to dist/
bun run preview    # serves dist/ at http://localhost:4321
bun run dev        # the development server with reload
```

The download section offers the two desktop apps, the Remote Controller, which opens a BMO server the person already runs, and the All-in-One, which installs and runs BMO itself on their PC. Both are read at build time from the `release.json` of jake's latest GitHub release, the address `src/lib/release.ts` names: the Remote Controller's files under `files`, the All-in-One's under `allInOne.files`, and the builds ahead of the release, where one is published, under `preview`, the newest alpha, beta or release candidate, and `nightly`, the newest nightly, each listed under the release's files with its own version. The Remote Controller asks for the person's own BMO server's address on its first run, so the same installers serve every deployment. Until a release is published the address answers 404, and the section says no release is available yet and links to the release documentation. The testbed deploys the site (「Deploying」 below).

The what's-new section states in plain words what the release adds, each item backed by the public repositories, with the console's marketplace drawn under it; its words stand in `src/i18n/` under `whatsNew`.

The get-started section shows the four commands that install the `bmo` package on a 64-bit Debian or Ubuntu machine with systemd and start its guided install, what the first sign-in to the console asks for, the three kinds of install, and the two other ways in: the line a coding agent is handed, and the All-in-One desktop app. `/install.md` serves that runbook, the index's `INSTALL.md`, read at build time from the index's main branch, the address `src/lib/runbook.ts` names; where the build is offline or the index cannot be read, it serves a short pointer to the runbook instead. The section's words in each language stand in `src/i18n/start.ts`.

## Checks

```sh
bun run check      # astro check: types of the pages and scripts
bun run build && bun run test
```

`bun run check` leaves out the capture scripts under `scripts/shots/`, which import the browser harnesses of the
units checked out beside this one (「Screenshots」) and so type-check only in that workspace. A test holds every file
the check does read to imports inside this repository.

`bun run test` serves the built `dist/` as a static host does and opens the four home pages in Chromium at 1440,
1024 and 390 pixels wide: every key section stands with its heading, every drawn screen's words are in the page's
language, every footnote of the comparison stands under it, the language menu reaches every version, nothing reaches
past the window's right edge and every control on a phone is at least 44 pixels high. It also holds the drawn screens
light in the light scheme; the story's stage to the step crossing the window's middle, and each scene to its own step on
a phone; the hero's console and the current scene to changing while idle in view and standing still out of view, and
nothing to moving under reduced motion; every part to standing opaque before it is scrolled to, with the script and
without it; the reading sections to every language; no page to naming a private repository or showing an em dash; and
every language to the same keys and list lengths. It needs the Chromium build `playwright-core` pins, and skips the
browser tests where it is missing.

## Deploying

The testbed deploys the site by `testbed.toml`, like every other unit, so a commit on main goes live with its
repository's batch deployment. The gate runs `bun run check`, builds `dist/` and runs the tests against it, and the testbed's
setup builds `dist/` as well in every fresh tree the suite runs in, so the nightly suite finds it; the build
step then builds the commit into the release, and the release's `dist/` is copied whole onto the host that serves the
domain with `rsync -a --delete`, before the deploy tree is flipped. Which host and which folder stand in the
machine's settings, one rsync destination in `env/publish-target` under the site's data root, never in this
repository. Once the release is live, `scripts/deploy/served.ts` holds the home page the site's address serves to
the release's own `dist/index.html`. The deployment record, `deployed.json` under the deploy root, names the commit
the host serves.

## Layout

| Path | Holds |
|---|---|
| `src/pages/` | The localized pages under `[...locale]/` (the home page, the guidebook, the API reference and the release notes), the not-found page, the sitemap, the API search index and `/install.md` |
| `src/components/Home.astro` | The landing page in one language: its sections in order, with the features, what's new, the console's screens and the closing words |
| `src/components/Hero.astro`, `Difference.astro`, `Story.astro`, `Compare.astro`, `GetStarted.astro`, `Download.astro`, `Repositories.astro`, `Faq.astro` | The landing page's sections of their own: the hero, the struck-through difference, the four things that plug in with their scenes, the comparison, get started, the downloads, the repositories and the questions people ask |
| `src/components/LiveScript.astro` | The home page's motion script: reveals, the hero's tilt and its turns through screens, the drawn screens' timelines and the story's stage |
| `src/components/FirstLanguage.astro` | The script of `/` that takes a reader of another language to that language's page |
| `src/components/console/` | The console's shell, parts and screens the home page draws, one component a screen |
| `src/layouts/Layout.astro` | The document head, the navigation and the footer |
| `src/i18n/` | The words of the site, `en.ts`, `ko.ts`, `ja.ts` and `zh.ts` in one shape, and the words of the sections that stand apart |
| `src/lib/` | The addresses, the release read, the list of public repositories, and what the drawn screens share and play by |
| `src/assets/shots/` | The screenshots the guidebook shows, as WebP sources the build turns into AVIF and WebP sizes |
| `src/styles/` | The page's stylesheets, loaded in order: `tokens.css` (every token), `base.css`, `home.css`, `frame.css` (footer and not-found), `docs.css`, and `console.css` (the console's shell and parts) |
| `scripts/shots/` | The capture scripts the screenshots were taken with |
| `scripts/deploy/` | The deployment's check that the site's address serves the release's build |
| `testbed.toml` | How the testbed checks, tests, builds and deploys the site |
| `tests/` | The tests of the built pages, in a browser and by reading them, and the messages held to one shape |

## Screens on the home page

The home page shows no screenshot. Every screen it shows is drawn: the room with its TODO panel, projects, notes,
mail and the calendar, which the first screen turns through; the four scenes of the story (a run that moves to another
AI, a live talk, the rooms of several messengers and the computers joined as nodes); the marketplace under what's new;
and pipelines, research, the drive, the theater, the brain and the organisation in the screens section. It is in the page by a component under `src/components/console/`, in the
console's own composition and tokens (the `.ui-console` scope) and with the console's own labels, held with the rest
of their words in `src/i18n/console.ts`. A screen is laid out on a canvas of the console's size and scaled to its
place, so its sidebar, bars and panels keep their measures, and the canvas answers to its own width as the console
does: the phone's console below 768. A live screen plays a timeline (`src/lib/live.ts`): each part carries its tracks,
the page is built at the tick that tells the screen's story, and the script plays the ticks while the screen is in
view. Each is one picture to a screen reader, read by its words. It holds invented, harmless data, every state and
event in it is one BMO's documents describe, and nothing on the page calls it a demo.

## Screenshots

The guidebook's chapters show screenshots. A chapter names its screens in its front matter, the same in every
language, and each page shows them captured in its own language and in both colour schemes: the dark capture where
the page stands dark, the light one where it stands light, as the reader's system decides (`prefers-color-scheme`,
which the stylesheet follows as well). A source's file name ends in its language and its scheme,
`<screen>-<en|ko|ja|zh>-<dark|light>.webp`, and `src/components/Shot.astro` offers both schemes of one. A test holds
every chapter to a capture in every language and scheme, and every capture to a chapter that shows it; a language
with no capture of a screen yet is captured, never shown another screen in its place.

Every screen is captured at one size: a desktop screen at 1440 by 900 CSS pixels and a phone at 390 by 844,
both at twice the pixels.

The screenshots show demo data only. They are taken from the browser-test harnesses of the units whose screens
they show, with demo answers in place of the harnesses' own, each in the language given (`en`, `ko`, `ja` or `zh`)
and in both schemes:

- `scripts/shots/console-shot.ts <language> <name> <path> [width] [height]`: the console room and its TODO panel,
  against the console `bmo-web` stands up for its browser tests (`client/tests/support/browser-console.ts`, address
  in `BMO_CONSOLE_TEST_URL`); `room /rooms/42` and, with `SKIP=3`, `room-phone /rooms/42 390 844`.
- `scripts/shots/console-screens-shot.ts <language> [agents|cards]`: on the same console, the agency's roles and the
  GPU cards of the monitor's services tab.
- `scripts/shots/console-apps-shot.ts <language> [org|catalogue|personal-apps|language]`: on the same console, with
  a demo company, the organisation screen's agents tab for a team, the marketplace, the reader's personal apps and
  the language menu of the display settings.
- `scripts/shots/brain-shot.ts <language>`: a person's memories and sheet on `bmo-brain`'s browser host.
- `scripts/shots/artifact-shot.ts <language>`: an archive document, on `bmo-artifact`'s browser host.
- `scripts/shots/note-shot.ts [language ...]`: a note, its notes filed in folders and bookmarked, on `bmo-note`'s
  browser stack, in every language where none is named.
- `scripts/shots/webp.ts`: turns the captures in `shots-out/` into the sources under `src/assets/shots/`.

They expect the units checked out beside this one, as the `bmo` folder places them. Every new image is checked by
eye for personal data before it is committed.

## The comparison

The section "Next to other agent teams" sets BMO beside four products that, like it, take work from a chat or an
issue and carry it toward a result: Devin, GitHub Copilot cloud agent, Cursor Cloud Agents and OpenHands, one column
each. The models and coding agents BMO itself runs on are not set beside it. `src/lib/comparison.ts` holds the marks
and, beside each row, the official documents every mark of another product rests on and the day they were read; a
mark says only what those documents describe, and the page says so. The words of the rows and the footnotes are in
`src/i18n/`, under `compare`.

## License

MIT; see `LICENSE`.
