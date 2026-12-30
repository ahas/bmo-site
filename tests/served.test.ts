import { expect, test } from "bun:test";
import { cpSync, mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

// The deploy step `served` runs inside a release, which holds no packages.
test("the served step runs with no package installed", () => {
  const root = new URL("../", import.meta.url).pathname;
  const release = mkdtempSync(join(tmpdir(), "served-"));

  try {
    for (const file of ["astro.config.mjs", "package.json", "tsconfig.json", "scripts/deploy/served.ts"]) {
      cpSync(join(root, file), join(release, file));
    }

    const run = Bun.spawnSync([process.execPath, "--no-install", "scripts/deploy/served.ts"], { cwd: release });

    // It gets as far as reading the build, which this copy lacks, so every import resolved.
    expect(run.stderr.toString()).toContain("dist/index.html");
  } finally {
    rmSync(release, { recursive: true, force: true });
  }
});
