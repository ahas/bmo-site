// The console's agent roles, as its stand-in serves them, and the GPU cards bmo-arbiter brings to the monitor's
// services tab, answered with a demo cluster. The cluster's events are what the units write, in English in every
// language.
import { answerUnit, silent, unanswered } from "./units";

import type { Screen } from "./console";

const GiB = 1024;
const HOUR = 3600_000;

/** The GPU cards: two nodes of a demo cluster and the engines placed on their cards, as the master serves them. */
function cluster() {
  const now = Date.now();
  const unit = (name: string, serviceName: string, vramGiB: number, kind: "resident" | "on-demand" | "fill", state: "resident" | "ram" = "resident") => ({
    name, serviceName, part: "", vramMiB: vramGiB * GiB, state, ramMiB: state === "ram" ? vramGiB * GiB : 0, sinceAt: now - 2 * HOUR, evictable: kind !== "resident",
    reason: null, loadMs: 2400, unloadMs: 600, kind, detail: null,
  });
  const card = (index: number, name: string, totalGiB: number, units: ReturnType<typeof unit>[], turn: string | null = null) => {
    const used = units.filter((one) => one.state === "resident").reduce((sum, one) => sum + one.vramMiB, 0);

    return {
      index, name, totalMiB: totalGiB * GiB, usedMiB: used, freeMiB: totalGiB * GiB - used, units,
      turn: turn ? { serviceName: turn, ticketId: "t-1", waitedMs: 2000, inUse: true } : null,
      queue: [], claim: null, ram: { dumpsMiB: 0, availableMiB: 48 * GiB, maxMiB: 64 * GiB, floorMiB: 8 * GiB, dump: null },
      stage: { waiting: false, waitingMs: 0 }, store: null, processes: [],
    };
  };
  const node = (name: string, cards: ReturnType<typeof card>[]) => ({
    name, role: "gpu", desktop: false, link: { state: "connected", sinceAt: now - 24 * HOUR, readAt: now - 2000, lastReadMs: 14, error: null }, version: "0.1.0",
    rules: { loadedAt: now - HOUR, error: null }, occupants: [...new Set(cards.flatMap((one) => one.units.map((u) => u.serviceName)))], cards,
  });
  const service = (serviceName: string, tier: number, priority: number, nodeName: string, cardGiB: number) => ({ serviceName, tier, priority, nodeNames: [nodeName], cardMiB: cardGiB * GiB, spread: null, alone: false });

  return {
    master: { version: "0.1.0", startedAt: now - 72 * HOUR, rulesFile: "rules.toml", rulesLoadedAt: now - HOUR, rulesError: null, readEveryMs: 5000 },
    groups: [{ name: "gpu", pool: true, nodeNames: ["gpu-node-1", "gpu-node-2"], totalMiB: 72 * GiB, freeMiB: 21 * GiB }],
    nodes: [
      node("gpu-node-1", [card(0, "NVIDIA GeForce RTX 4090", 24, [unit("chat-model", "llm", 18, "resident"), unit("embedding", "brain", 2, "resident")], "llm")]),
      node("gpu-node-2", [
        card(0, "NVIDIA GeForce RTX 3090", 24, [unit("voice", "voice", 6, "resident"), unit("vision", "eye", 9, "on-demand")], "voice"),
        card(1, "NVIDIA GeForce RTX 3090", 24, [unit("speech-to-text", "voice", 4, "on-demand"), unit("research-model", "research", 14, "fill", "ram")]),
      ]),
    ],
    declared: [],
    events: [
      { at: now - 40_000, nodeName: "gpu-node-2", code: "loaded", text: "vision loaded on card 0 for eye" },
      { at: now - 300_000, nodeName: "gpu-node-2", code: "moved", text: "research-model moved to host memory for speech-to-text" },
      { at: now - 900_000, nodeName: "gpu-node-1", code: "resident", text: "chat-model resident on card 0" },
    ],
    tiers: [{ name: "llm", tier: 0 }, { name: "voice", tier: 1 }, { name: "eye", tier: 1 }, { name: "research", tier: 2 }],
    services: [service("llm", 0, 1, "gpu-node-1", 18), service("voice", 1, 2, "gpu-node-2", 10), service("eye", 1, 3, "gpu-node-2", 9), service("research", 2, 4, "gpu-node-2", 14)],
  };
}

export const CONSOLE_SCREENS: Screen[] = [
  { name: "agents", path: "/agents?tab=roles", words: () => ["voyager"] },
  {
    name: "cards",
    path: "/monitor?tab=services",
    prepare: (context) =>
      answerUnit(context, "arbiter", (route, path) => {
        if (path === "/cluster") return route.fulfill({ json: cluster() });
        if (path === "/events") return silent(route);
        if (path === "/machines") return route.fulfill({ json: { service: null } });

        return unanswered(route, path);
      }),
    words: () => ["gpu-node-1", "gpu-node-2", "research-model"],
  },
];
