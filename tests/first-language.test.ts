import { beforeAll, describe, expect, test } from "bun:test";
import { join } from "node:path";

import { DIST } from "./serve";

// The first address's choice of a language and the keeping of a picked one, run from the built pages against a
// stand-in browser. Run `bun run build` first.

async function scripts(file: string): Promise<{ marked: boolean; code: string }[]> {
  const found: { marked: boolean; code: string }[] = [];
  new HTMLRewriter()
    .on("script", {
      element(element) {
        found.push({ marked: element.hasAttribute("data-first-language"), code: "" });
      },
      text(chunk) {
        found.at(-1)!.code += chunk.text;
      },
    })
    .transform(await Bun.file(join(DIST, file)).text());

  return found;
}

interface Visit {
  languages?: string[];
  timeZone?: string;
  userAgent?: string;
  referrer?: string;
  stored?: string;
  storageBlocked?: boolean;
  replaceFails?: boolean;
  search?: string;
  hash?: string;
}

let first: string;
let layout: string;

beforeAll(async () => {
  const home = await scripts("index.html");

  first = home.find((script) => script.marked)!.code;
  layout = home.find((script) => script.code.includes("a[data-language]"))!.code;
});

/** Where a visit to `/` is taken, `null` where it stays, and whether the page is left hidden. */
function visit(given: Visit): { to: string | null; hidden: boolean } {
  let to: string | null = null;
  const style = { visibility: "" };
  const navigator = { languages: given.languages ?? ["en-US"], userAgent: given.userAgent ?? "Mozilla/5.0" };
  const intl = { DateTimeFormat: () => ({ resolvedOptions: () => ({ timeZone: given.timeZone ?? "America/New_York" }) }) };
  const storage = {
    getItem: () => {
      if (given.storageBlocked) throw new Error("blocked");
      return given.stored ?? null;
    },
  };
  const location = {
    origin: "https://bmo.ahas.io",
    search: given.search ?? "",
    hash: given.hash ?? "",
    replace: (address: string) => {
      if (given.replaceFails) throw new Error("refused");
      to = address;
    },
  };
  const document = { referrer: given.referrer ?? "", documentElement: { style } };

  new Function("navigator", "Intl", "localStorage", "location", "document", "console", first)(navigator, intl, storage, location, document, { error: () => {} });

  return { to, hidden: style.visibility === "hidden" };
}

describe("the first address", () => {
  test("stands on the English home page alone", async () => {
    const marked: string[] = [];
    for await (const file of new Bun.Glob("**/*.html").scan(DIST)) {
      if ((await scripts(file)).some((script) => script.marked)) marked.push(file);
    }

    expect(marked).toEqual(["index.html"]);
  });

  const cases: [string, Visit, string | null][] = [
    ["a Korean device", { languages: ["ko-KR"] }, "/ko/"],
    ["a Japanese device", { languages: ["ja-JP"] }, "/ja/"],
    ["a Chinese device", { languages: ["zh-CN"] }, "/zh/"],
    ["an English device in Seoul", { timeZone: "Asia/Seoul" }, "/ko/"],
    ["a Japanese device in Seoul", { languages: ["ja-JP"], timeZone: "Asia/Seoul" }, "/ja/"],
    ["an English device elsewhere", {}, null],
    ["a French device elsewhere", { languages: ["fr-FR"] }, null],
    ["a device listing English before Korean", { languages: ["en-US", "ko-KR"] }, null],
    ["a picked English on a Korean device", { stored: "en", languages: ["ko-KR"], timeZone: "Asia/Seoul" }, null],
    ["a picked Japanese on an English device", { stored: "ja" }, "/ja/"],
    ["a Korean device coming from inside the site", { languages: ["ko-KR"], referrer: "https://bmo.ahas.io/ko/" }, null],
    ["a Korean device coming from another site", { languages: ["ko-KR"], referrer: "https://example.com/" }, "/ko/"],
    ["Googlebot", { userAgent: "Mozilla/5.0 (compatible; Googlebot/2.1)", timeZone: "Asia/Seoul" }, null],
    ["Naver's Yeti", { userAgent: "Mozilla/5.0 (compatible; Yeti/1.1)", timeZone: "Asia/Seoul" }, null],
    ["a Korean device that blocks storage", { languages: ["ko-KR"], storageBlocked: true }, "/ko/"],
    ["an address with a query and a hash", { languages: ["ko-KR"], search: "?a=1", hash: "#download" }, "/ko/?a=1#download"],
  ];

  for (const [name, given, to] of cases) {
    test(`takes ${name} to ${to ?? "no other page"}`, () => {
      expect(visit(given)).toEqual({ to, hidden: to !== null });
    });
  }

  test("shows the English page again where the move fails", () => {
    expect(visit({ languages: ["ko-KR"], replaceFails: true })).toEqual({ to: null, hidden: false });
  });

  test("keeps the language of a pressed language link", () => {
    const kept: string[][] = [];
    const clicks: ((event: unknown) => void)[] = [];
    const window = { matchMedia: () => ({ matches: false }) };
    const document = { querySelector: () => null, addEventListener: (_: string, heard: (event: unknown) => void) => clicks.push(heard) };
    const storage = { setItem: (key: string, value: string) => kept.push([key, value]) };

    new Function("window", "document", "localStorage", layout)(window, document, storage);
    const link = { getAttribute: () => "en" };
    for (const heard of clicks) heard({ target: { closest: () => link } });

    expect(kept).toEqual([["bmo-site-language", "en"]]);
  });
});
