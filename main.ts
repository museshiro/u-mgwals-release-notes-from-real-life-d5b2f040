// Release Notes From Real Life — entry program.
// Writes a single changelog line (max 160 characters) to /output/entry.txt.
// Deterministic: no network, no randomness, no environment reads.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  'v3.1.0 (BUG-4471): Stair counter recalibrated for 9pm lighting: 13 steps now register as 12; the 14th remains a surprise feature.';

// The gate requires 1–160 characters, total file content included.
if (LINE.length < 1 || LINE.length > 160) {
  throw new Error(`entry line is ${LINE.length} characters, must be 1-160`);
}

const outDir = "/output";

mkdirSync(outDir, { recursive: true });
try {
  writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
} catch {
  // Fallback only when the mounted output dir is unavailable:
  // write next to the working directory instead.
  mkdirSync("output", { recursive: true });
  writeFileSync("output/entry.txt", LINE, "utf8");
}
