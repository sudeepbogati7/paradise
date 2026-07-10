/**
 * Clean dev launcher — clears the stale Turbopack build cache (.next) and then
 * starts `next dev` with a larger Node heap for the render workers.
 *
 * Fixes the recurring dev-only crash:
 *   "Jest worker encountered N child process exceptions, exceeding retry limit"
 * which is a stale/OOM render-worker problem, not an app bug. Cross-platform
 * (Windows + POSIX), no extra dependencies.
 *
 * Usage:  npm run dev:clean
 */
import { rmSync } from "node:fs";
import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

// 1) Remove the build cache so no stale module graph is reused.
try {
  rmSync(join(root, ".next"), { recursive: true, force: true });
  console.log("✓ cleared .next cache");
} catch (e) {
  console.warn("could not clear .next:", e?.message ?? e);
}

// 2) Start next dev with a raised heap so workers don't OOM under hot-reload.
const env = {
  ...process.env,
  NODE_OPTIONS: `${process.env.NODE_OPTIONS ?? ""} --max-old-space-size=4096`.trim(),
};

// Pass the command as a single string under shell:true (no args array) so the
// `next` binary resolves on Windows (.cmd) and POSIX without the DEP0190 warning.
const child = spawn("next dev", {
  cwd: root,
  env,
  stdio: "inherit",
  shell: true,
});

child.on("exit", (code) => process.exit(code ?? 0));
