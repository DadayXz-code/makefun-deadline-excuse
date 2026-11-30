import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The funniest deadline excuse: one line, at most 120 characters.
// The gate rejects anything over 120, so refuse to write a bad line.
const LINE =
  "My laptop died, my charger was in my other bag, and my other bag was in a taxi heading for the airport.";

if (LINE.length < 1 || LINE.length > 120 || LINE.includes("\n")) {
  throw new Error(`entry line must be 1-120 characters on one line, got ${LINE.length}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Create the output directory (and clear its contents) without
// ever deleting the directory itself.
mkdirSync(outDir, { recursive: true });
for (const name of readdirSync(outDir)) {
  rmSync(join(outDir, name), { recursive: true, force: true });
}

writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
