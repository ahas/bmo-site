import { valueAt } from "./live";

import type { Track, timeline } from "./live";

// The TODO panel over a timeline: from each item's state at each tick, where it stands in the panel and what each tab
// counts. The panel lists its items a section to a state as the console does: awaiting approval, waiting, in progress,
// deploying (what deploys, then what waits for it), then what is held, merged or discarded, then done (the last done
// first); a section with nothing in it says so.

export type TodoState = "waiting" | "running" | "pending" | "deploy" | "deploying" | "done";

export interface TodoItem {
  n: number;
  title: string;
  area: string;
  state: Track<TodoState>;
  /** From which tick the item stands in the panel; an item that arrives unfolds in its place. */
  shown?: Track<0 | 1>;
  /** Words the hero's script rewrites each turn of its loop, as `data-cy`. */
  cy?: { num?: string; title?: string; area?: string };
}

type Section = "pending" | "waiting" | "running" | "deploying" | "done";

const SECTION_OF: Record<TodoState, Section> = { pending: "pending", waiting: "waiting", running: "running", deploy: "deploying", deploying: "deploying", done: "done" };
// A section's head stands at its number, its rows after it; held, merged and discarded stand between deploying and done.
export const SECTION_ORDER = { pending: 100, waiting: 200, running: 300, deploying: 400, held: 500, merged: 600, dropped: 700, done: 800 } as const;
const SECTIONS: Section[] = ["pending", "waiting", "running", "deploying", "done"];

type Timeline = ReturnType<typeof timeline>;

/** Every tick at which some track of the items changes, the first among them. */
function ticksOf(items: TodoItem[]): number[] {
  const all = new Set<number>([0]);

  for (const item of items) {
    for (const at of Object.keys(item.state)) all.add(Number(at));
    for (const at of Object.keys(item.shown ?? {})) all.add(Number(at));
  }

  return [...all].sort((a, b) => a - b);
}

export function todoParts(line: Timeline, items: TodoItem[]) {
  const ticks = ticksOf(items);
  const order = new Map<number, Track<number>>(items.map((item) => [item.n, {}]));
  const counts = Object.fromEntries(SECTIONS.map((key) => [key, {} as Track<string>])) as Record<Section, Track<string>>;
  const countShown = Object.fromEntries(SECTIONS.map((key) => [key, {} as Track<0 | 1>])) as Record<Section, Track<0 | 1>>;
  const bare = Object.fromEntries(SECTIONS.map((key) => [key, {} as Track<0 | 1>])) as Record<Section, Track<0 | 1>>;
  const doneAt = new Map<number, number>();

  for (const tick of ticks) {
    const standing = items.filter((item) => valueAt(item.shown ?? { 0: 1 }, tick) === 1);
    const state = (item: TodoItem) => valueAt(item.state, tick);

    for (const item of standing) if (state(item) === "done" && !doneAt.has(item.n)) doneAt.set(item.n, tick);
    for (const item of standing) if (state(item) !== "done") doneAt.delete(item.n);

    for (const key of SECTIONS) {
      const held = standing
        .filter((item) => SECTION_OF[state(item)] === key)
        .sort((a, b) =>
          key === "done" ? doneAt.get(b.n)! - doneAt.get(a.n)! || b.n - a.n : Number(state(a) === "deploy") - Number(state(b) === "deploy") || a.n - b.n,
        );

      held.forEach((item, at) => (order.get(item.n)![tick] = SECTION_ORDER[key] + 10 + at));
      counts[key][tick] = String(held.length);
      countShown[key][tick] = held.length > 0 ? 1 : 0;
      bare[key][tick] = held.length > 0 ? 0 : 1;
    }

    // An item not yet standing keeps the place it will unfold in.
    for (const item of items) if (!standing.includes(item) && order.get(item.n)![tick] === undefined) order.get(item.n)![tick] = SECTION_ORDER.waiting + 5;
  }

  // A track keeps only the ticks at which its value changes.
  const pruned = <T>(track: Track<T>): Track<T> => {
    const out: Track<T> = {};
    let last: T | undefined;

    for (const at of Object.keys(track)
      .map(Number)
      .sort((a, b) => a - b)) {
      if (track[at] !== last) out[at] = track[at]!;
      last = track[at];
    }

    return out;
  };

  return {
    rows: items.map((item) => ({
      item,
      row: line.part({ o: pruned(order.get(item.n)!), ...(item.shown ? { s: item.shown } : {}) }, "todo-row fold mv").attrs,
      badge: line.part({ a: item.state }).attrs,
    })),
    empty: Object.fromEntries(SECTIONS.map((key) => [key, line.part({ s: pruned(bare[key]) }, "todo-empty")])) as Record<Section, ReturnType<Timeline["part"]>>,
    counts: Object.fromEntries(SECTIONS.map((key) => [key, line.part({ t: pruned(counts[key]), s: pruned(countShown[key]) }, "cnt neutral roll")])) as Record<Section, ReturnType<Timeline["part"]>>,
  };
}
