// The Honest Excuse — make.fun program/v1 one-liner entry.
// Writes a single honest excuse line to $MAKEFUN_OUTPUT_DIR/entry.txt
// (falling back to /output/entry.txt).

import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const line =
  "I polished the easy parts all week to avoid the hard part, so I missed the deadline with a beautifully formatted nothing.";

// Gate guard: the entry must be 1-280 UTF-8 characters, not whitespace-only,
// and a single line. Fail loudly instead of writing an invalid entry.
const charCount = [...line].length;
if (charCount < 1 || charCount > 280 || line.trim().length === 0 || /[\r\n]/.test(line)) {
  console.error(`Invalid entry: ${charCount} characters`);
  process.exit(1);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

await mkdir(outputDir, { recursive: true });
// Write the line exactly as-is, with no trailing newline added.
await writeFile(join(outputDir, "entry.txt"), line, "utf8");
