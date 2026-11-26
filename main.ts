import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The winning one-liner for the crypto trading joke contest.
const LINE =
  "I finally became a long-term investor — about four minutes after I bought the top.";

const OUTPUT_PATH = "output/entry.txt";
const MAX_LINE_CHARS = 200;

function main(): void {
  if (LINE.includes("\n") || LINE.length > MAX_LINE_CHARS) {
    throw new Error(`entry line violates the gate: ${LINE.length} chars`);
  }
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, LINE + "\n", "utf8");
  console.log(LINE);
}

main();
