// Standup Alibi Sprint — program/v1 entry.
// Writes the one-sentence excuse to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// Deterministic, no network, no clock, built-in modules only.
import * as fs from "node:fs";
import * as path from "node:path";

export const ENTRY =
  "I missed standup because my elevator stalled between floors with our CEO, who ran a 40-minute standup in there — no blockers, no laptops, and absolutely no way to mute him.";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, "entry.txt"), ENTRY, "utf8");
}

main();
