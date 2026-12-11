// The line icons of the feature grid and the what's-new list, each a path drawn on a 24-unit grid.
export const ICON_PATHS = {
  rooms: "M4 5h11a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H9l-4 3v-3H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2zm16 4a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2h-1v3l-4-3h-4",
  brain: "M9 4a3 3 0 0 0-3 3 3 3 0 0 0-2 5 3 3 0 0 0 2 5 3 3 0 0 0 6 0V4.5A2.5 2.5 0 0 0 9 4zm6 0a3 3 0 0 1 3 3 3 3 0 0 1 2 5 3 3 0 0 1-2 5 3 3 0 0 1-6 0M12 8h-2m4 4h-2m2 4h-2",
  gate: "M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6zm-3 9l2 2 4-4",
  code: "M8 8l-4 4 4 4m8-8l4 4-4 4M14 5l-4 14",
  check: "M4 6h10M4 12h7M4 18h10m3-7l2 2 4-4",
  archive: "M4 4h16v4H4zm1 4v11h14V8M10 12h4",
  desk: "M3 5h18v11H3zm6 15h6m-3-4v4",
  voice: "M12 3a3 3 0 0 1 3 3v6a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3zm-7 9a7 7 0 0 0 14 0m-7 7v3",
  gpu: "M3 7h18v10H3zm4 3h4v4H7zm7 0h3m-3 4h3M6 17v3m4-3v3m4-3v3m4-3v3",
  chain: "M9 15l6-6m-4-3 1.5-1.5a4 4 0 0 1 5.7 5.7L16.7 11.7M13 18l-1.5 1.5a4 4 0 0 1-5.7-5.7L7.3 12.3",
  toggle: "M8 7h8a5 5 0 0 1 0 10H8A5 5 0 0 1 8 7zm8 3a2 2 0 1 0 0 4 2 2 0 0 0 0-4z",
  lock: "M6 11h12v9H6zm2 0V8a4 4 0 0 1 8 0v3m-4 4v2",
  share: "M4 12a2 2 0 1 0 4 0 2 2 0 1 0-4 0m12-6a2 2 0 1 0 4 0 2 2 0 1 0-4 0m0 12a2 2 0 1 0 4 0 2 2 0 1 0-4 0M8 11l8-4m-8 6 8 4",
  org: "M9 3h6v5H9zM3 16h6v5H3zm12 0h6v5h-6zM12 8v4M6 16v-4h12v4",
  layers: "M12 3l9 5-9 5-9-5zm-9 9 9 5 9-5m-18 4 9 5 9-5",
  globe: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zm-9 9h18M12 3c2.5 2.5 3.5 5.5 3.5 9s-1 6.5-3.5 9c-2.5-2.5-3.5-5.5-3.5-9s1-6.5 3.5-9z",
  note: "M3 6a1 1 0 0 1 1-1h5l2 2h9a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1zm6 8h6m-6-3h4",
  cloud: "M7 18a4 4 0 0 1-.6-7.96A6 6 0 0 1 18 9a4.5 4.5 0 0 1-.5 9z",
  app: "M3 4h18v12H3zm5 16h8m-4-4v4M8 8l2 2-2 2m5 0h3",
} as const;

export type IconName = keyof typeof ICON_PATHS;
