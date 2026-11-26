// The Best Advice I Ever Got — make.fun entry
// Writes one sentence (<= 200 chars) to /output/entry.txt.
// The line below is the whole entry: advice my father gave me as a kid,
// quoted in his words, kept because twenty years of watching people
// proved him right every single time.
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "My father told me, \"Never trust a man who is rude to waiters,\" and in twenty years I have never once seen him proven wrong.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(`Wrote ${entry.length} chars to /output/entry.txt`);
