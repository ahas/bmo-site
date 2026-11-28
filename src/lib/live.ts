// The live parts of a drawn screen, told as tracks over a timeline's ticks: from which tick a part shows, which state
// it stands in, what it reads, where it stands in its list and what fill it holds. The page is built at one tick of the
// timeline, its last unless the screen names the one that tells its story best, so without the script, and under
// reduced motion, every screen stands whole at that tick; the page's script reads the same tracks off `data-k` and
// plays them from the first tick while the screen is in view.

/** A value by the tick it takes over from: `{ 0: "waiting", 5: "running" }`. */
export type Track<T> = Record<number, T>;

export interface Keys {
  /** Whether the part shows: 1 from a tick on, 0 hidden. */
  s?: Track<0 | 1>;
  /** The part's state, set as `data-st`. */
  a?: Track<string>;
  /** The part's words; a part with the class `roll` turns its changed digits over. */
  t?: Track<string>;
  /** The part's place in its list, set as its flex order. */
  o?: Track<number>;
  /** A fill or a share, set as `--v`. */
  v?: Track<number>;
}

/** The value a track holds at a tick: the last that took over by then, else the first. */
export function valueAt<T>(track: Track<T>, tick: number): T {
  const ticks = Object.keys(track)
    .map(Number)
    .sort((a, b) => a - b);
  let value = track[ticks[0]!]!;

  for (const at of ticks) if (at <= tick) value = track[at]!;

  return value;
}

/** A timeline of ticks up to `last`, whose page is built at tick `at`. */
export function timeline(last: number, at = last) {
  /**
   * The attributes of one live part, its tracks and its final state, `base` among its classes. Its words at the last
   * tick are `text`, which the part is written with.
   */
  function part(keys: Keys, base = "") {
    const encoded: Record<string, [number, unknown][]> = {};

    for (const [kind, track] of Object.entries(keys)) {
      encoded[kind] = Object.entries(track as Track<unknown>)
        .map(([at, value]) => [Number(at), value] as [number, unknown])
        .sort((a, b) => a[0] - b[0]);
    }

    const hidden = keys.s !== undefined && valueAt(keys.s, at) === 0;
    const style = [keys.o !== undefined && `order: ${valueAt(keys.o, at)}`, keys.v !== undefined && `--v: ${valueAt(keys.v, at)}`].filter(Boolean).join("; ");
    const attrs: Record<string, string> = { "data-k": JSON.stringify(encoded) };
    const classes = [base, hidden && "off"].filter(Boolean).join(" ");

    if (classes) attrs.class = classes;
    if (keys.a !== undefined) attrs["data-st"] = valueAt(keys.a, at);
    if (style) attrs.style = style;

    return { attrs, text: keys.t === undefined ? "" : valueAt(keys.t, at) };
  }

  return { last, at, part };
}

/** The ticks' times, in milliseconds from the start, as the script reads them off `data-ticks`. */
export function ticksAttr(times: number[]): string {
  return times.map((time) => Math.round(time)).join(",");
}

/** Words with `{name}` places filled. */
export function fill(words: string, values: Record<string, string | number>): string {
  return words.replace(/\{(\w+)\}/g, (whole, name: string) => (name in values ? String(values[name]) : whole));
}

/** A live part's attributes without its classes, for an element that merges them with its own. */
export function rest(attrs: Record<string, string> = {}): Record<string, string> {
  return Object.fromEntries(Object.entries(attrs).filter(([name]) => name !== "class"));
}
