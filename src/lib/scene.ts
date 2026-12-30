import { fill } from "../i18n";
import { CONSOLE } from "../i18n/console";

import type { AgentEntry, AppKey, RoomEntry } from "../components/console/Shell.astro";
import type { Locale } from "../i18n";
import type { timeline } from "./live";

// What the drawn screens share: the sidebar's rooms and agents, the date over a room's lines, and a run log's lines
// that come and settle over a scene's timeline.

/** The icon of each app screen, as the sidebar marks it. */
export const APP_ICONS: Record<AppKey, string> = {
  project: "folder-managed-outline",
  drive: "folder-open-outline",
  theater: "theaters-outline",
  mail: "mail-outline",
  calendar: "calendar-month-outline",
  note: "edit-note-outline",
};

/** The sidebar's four rooms: the owner's own pinned, one in a folder, two loose. */
export function sidebarRooms(locale: Locale): RoomEntry[] {
  const { family, study, folder } = CONSOLE[locale].rooms;

  return [
    { key: "personal", name: "BMO", letter: "B", fill: "orange", pinned: true },
    { key: "web", name: "bmo-web", letter: "W", fill: "sky", unread: 1, folder },
    { key: "family", name: family, letter: [...family][0]!, fill: "emerald", unread: 2 },
    { key: "study", name: study, letter: [...study][0]!, fill: "violet" },
  ];
}

/** The supervisor's entry in the sidebar, its busy ring taking `busy`. */
export function supervisorAgent(busy: AgentEntry["busy"]): AgentEntry {
  return { name: "BMO", letter: "B", fill: "orange", kind: "supervisor", busy };
}

/** One run of the coder role in the sidebar, named by what it works in and standing while `busy` is on. */
export function coderRun(repository: string, busy: AgentEntry["busy"]): AgentEntry {
  return { name: repository, letter: "C", fill: "violet", kind: "role", busy };
}

/** The date line over a room's lines, as the language writes it. */
export function day(locale: Locale, date: string): string {
  return new Intl.DateTimeFormat(locale === "zh" ? "zh-Hans" : locale, { year: "numeric", month: "long", day: "numeric", weekday: "short", timeZone: "UTC" }).format(new Date(date));
}

/** A finished call's result line: done, and how long it took. */
export function done(locale: Locale, seconds: number): string {
  const { ui } = CONSOLE[locale];

  return `${ui.log.done} · ${fill(ui.duration.s, { s: seconds })}`;
}

/** The parts of a run log that change over a scene's timeline. */
export function logParts(line: ReturnType<typeof timeline>) {
  return {
    /** A line that stands from tick `from`, up to tick `to` where one is given. */
    shown: (from: number, to?: number) => line.part({ s: to === undefined ? { 0: 0, [from]: 1 } : { 0: 0, [from]: 1, [to]: 0 } }, "rise").attrs,
    /** A call's result, running from tick `run` and done at tick `ok`. */
    result: (run: number, ok: number) => line.part({ a: { 0: "run", [run]: "run", [ok]: "ok" } }).attrs,
  };
}
