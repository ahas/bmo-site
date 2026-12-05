import { valueAt } from "./live";

import type { Track, timeline } from "./live";

// The TODO panel over a timeline: from each item's state at each tick, where it stands in the panel and what each tab
// counts. The panel lists its items in three sections as the console does: awaiting approval, then the queue (what
// deploys, then what runs, then what waits), then done (the last done first); a section with nothing awaiting approval
// says so.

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

const QUEUE_RANK: Record<TodoState, number> = { deploying: 0, deploy: 1, running: 2, waiting: 3, pending: 0, done: 0 };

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
  const counts = { waiting: {} as Track<string>, running: {} as Track<string>, deploy: {} as Track<string> };
  const countShown = { waiting: {} as Track<0 | 1>, running: {} as Track<0 | 1>, deploy: {} as Track<0 | 1> };
  const noPending: Track<0 | 1> = {};
  const doneAt = new Map<number, number>();

  for (const tick of ticks) {
    const standing = items.filter((item) => valueAt(item.shown ?? { 0: 1 }, tick) === 1);
    const state = (item: TodoItem) => valueAt(item.state, tick);

    for (const item of standing) if (state(item) === "done" && !doneAt.has(item.n)) doneAt.set(item.n, tick);
    for (const item of standing) if (state(item) !== "done") doneAt.delete(item.n);

    const pending = standing.filter((item) => state(item) === "pending").sort((a, b) => a.n - b.n);
    const queue = standing
      .filter((item) => !["pending", "done"].includes(state(item)))
      .sort((a, b) => QUEUE_RANK[state(a)] - QUEUE_RANK[state(b)] || a.n - b.n);
    const done = standing.filter((item) => state(item) === "done").sort((a, b) => doneAt.get(b.n)! - doneAt.get(a.n)! || b.n - a.n);

    pending.forEach((item, at) => (order.get(item.n)![tick] = 110 + at));
    queue.forEach((item, at) => (order.get(item.n)![tick] = 210 + at));
    done.forEach((item, at) => (order.get(item.n)![tick] = 310 + at));
    // An item not yet standing keeps the place it will unfold in.
    for (const item of items) if (!standing.includes(item) && order.get(item.n)![tick] === undefined) order.get(item.n)![tick] = 205;

    noPending[tick] = pending.length === 0 ? 1 : 0;
    const count = (states: TodoState[]) => standing.filter((item) => states.includes(state(item))).length;
    const tally = { waiting: count(["waiting"]), running: count(["running"]), deploy: count(["deploy"]) };

    for (const key of ["waiting", "running", "deploy"] as const) {
      counts[key][tick] = String(tally[key]);
      countShown[key][tick] = tally[key] > 0 ? 1 : 0;
    }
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
    noPending: line.part({ s: pruned(noPending) }, "todo-empty"),
    counts: Object.fromEntries(
      (["waiting", "running", "deploy"] as const).map((key) => [key, line.part({ t: pruned(counts[key]), s: pruned(countShown[key]) }, "cnt neutral roll")]),
    ) as Record<"waiting" | "running" | "deploy", ReturnType<Timeline["part"]>>,
  };
}
