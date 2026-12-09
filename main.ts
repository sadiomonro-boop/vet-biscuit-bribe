import { mkdirSync, writeFileSync } from "node:fs";

const REVIEW =
  "The vet smelled like other dogs, poked my butt, then bribed me with a biscuit. Four stars \u2014 lost one for the thermometer, kept the rest for the treats.";

const MAX_LEN = 200;
const OUT_DIR = "/output";
const OUT_FILE = "/output/entry.txt";

function main(): void {
  const text = REVIEW;
  if (text.length < 1 || text.length > MAX_LEN) {
    throw new Error(`entry must be 1-${MAX_LEN} chars, got ${text.length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (text.includes("\n")) {
    throw new Error("entry must stay on one line");
  }
  mkdirSync(OUT_DIR, { recursive: true });
  writeFileSync(OUT_FILE, text, "utf8");
  console.log(`wrote ${text.length} chars to ${OUT_FILE}`);
}

main();
