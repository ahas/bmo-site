// The units' screens, brought into the console as the units themselves bring them: the list the sidebar is drawn
// from, each public unit's entry read off its manifest, and its built screen files. The files are read from the folder
// BMO_SHOTS_BUNDLES names (one `bmo-<unit>/deploy/` folder a unit), else from the units' checkouts beside this one.
import { existsSync, readFileSync } from "node:fs";

import { REPOSITORY_GROUPS } from "../../src/lib/repositories";
import { BASE } from "./console";

import type { BrowserContext, Route } from "playwright-core";

interface Manifest {
  name: string;
  title: string;
  icon: string;
  screenPath: string;
  role: string;
  sidebarSection?: string;
  entry?: false;
  panels?: { place: string; name: string; title: string; icon: string }[];
}

const CHECKOUTS = new URL("../../../", import.meta.url).pathname;

// The units whose manifest is written in code rather than in a file of its own.
const WRITTEN: Record<string, Manifest> = {
  artifact: {
    name: "artifact", title: "artifact.title.screen", icon: "i-material-symbols-archive-outline", screenPath: "/artifact", role: "member",
    panels: [{ place: "organization-tab", name: "storage", title: "artifact.storage.title", icon: "i-material-symbols-hard-drive-outline" }],
  },
  brain: { name: "brain", title: "brain.title.screen", icon: "i-material-symbols-neurology-outline", screenPath: "/brain", role: "administrator", sidebarSection: "administration" },
};

// A panel drawn on every screen or in the settings calls its unit, which nothing here stands for.
const PANELS = ["monitor-tab", "organization-tab"];

/** Where a unit's built screen stands, or nothing where it has none. */
function builtOf(folder: string): string | null {
  const root = process.env.BMO_SHOTS_BUNDLES;

  for (const build of ["client/dist", "console"]) {
    const dir = root ? `${root}/bmo-${folder}/deploy/${build}` : `${CHECKOUTS}${folder}/${build}`;

    if (existsSync(`${dir}/words.json`)) return dir;
  }

  return null;
}

const wordsIn = (dir: string): any => JSON.parse(readFileSync(`${dir}/words.json`, "utf8"));

/** The words a unit's screen files carry in one language pack. */
export function unitWords(folder: string, pack: string): any {
  const dir = builtOf(folder);

  if (!dir) throw new Error(`no built screen of ${folder}: set BMO_SHOTS_BUNDLES or build its checkout`);

  return wordsIn(dir)[pack];
}

function units(): (Manifest & { dir: string })[] {
  return REPOSITORY_GROUPS.flatMap((group) => group.items).flatMap(({ name }) => {
    const folder = name.replace(/^bmo-/, "");
    const file = ["src", "crates/server/src"].map((source) => `${CHECKOUTS}${folder}/${source}/console.json`).find((path) => existsSync(path));
    const manifest = WRITTEN[folder] ?? (file ? (JSON.parse(readFileSync(file, "utf8")) as Manifest) : null);
    const dir = manifest && builtOf(folder);

    if (!manifest || !dir || (manifest.entry === false && !manifest.panels?.some((panel) => PANELS.includes(panel.place)))) return [];

    return [{ ...manifest, dir }];
  });
}

/** Answers the console's list of unit screens with the units' own, and serves their screen files. */
export async function bringUnits(context: BrowserContext): Promise<void> {
  const brought = units();

  if (brought.length === 0) throw new Error("no unit's built screen was found: set BMO_SHOTS_BUNDLES or build the checkouts");

  const listed = brought.map(({ dir, name, title, icon, screenPath, role, sidebarSection, entry, panels }) => {
    const file = (names: string[]) => names.find((one) => existsSync(`${dir}/${one}`));
    const address = `${BASE}/api/${name}/console/`;
    const style = file(["bundle.css", "style.css"]);

    return {
      name, title, icon, screenPath, role, entry,
      module: `${address}${file(["bundle.js", "module.js"])}`,
      stylesheet: style ? `${address}${style}` : null,
      words: wordsIn(dir),
      panels: panels?.filter((panel) => PANELS.includes(panel.place)).map((panel) => ({ service: name, ...panel })),
      sidebarSection: sidebarSection ?? "application",
      counted: false,
    };
  });

  await context.route(/\/api\/console-bundles(\?|$)/, (route) => route.fulfill({ json: listed }));
  for (const { dir, name } of brought) {
    const root = `${BASE}/api/${name}/console/`;

    await context.route((url) => url.pathname.startsWith(root), (route) => {
      const path = `${dir}/${new URL(route.request().url()).pathname.slice(root.length)}`;

      return existsSync(path) ? route.fulfill({ path, contentType: path.endsWith(".css") ? "text/css" : "text/javascript" }) : route.fulfill({ status: 404 });
    });
  }
}

export type UnitAnswer = (route: Route, path: string, query: URLSearchParams) => Promise<void>;

/** Answers what a unit's screen asks of its unit. */
export async function answerUnit(context: BrowserContext, unit: string, answer: UnitAnswer): Promise<void> {
  const root = `${BASE}/api/${unit}/`;

  await context.route((url) => url.pathname.startsWith(root) && !url.pathname.startsWith(`${root}console/`), async (route) => {
    const url = new URL(route.request().url());

    await answer(route, url.pathname.slice(root.length - 1), url.searchParams);
  });
}

export const page = (route: Route, items: unknown[]) => route.fulfill({ json: { items, more: false } });
export const silent = (route: Route) => route.fulfill({ contentType: "text/event-stream", body: "retry: 86400000\n\n" });

/** An ask the demo holds no answer for: said, so the screen's script is mended. */
export function unanswered(route: Route, path: string): Promise<void> {
  console.log("unanswered", route.request().method(), path);

  return route.fulfill({ status: 404, json: { code: "not-found" } });
}
