import { mkdirSync, writeFileSync } from "node:fs";

// Why Every Variable Is Now data2: The One-Liner.
// The line: an agent reads the ticket "rename the data too" and takes it
// literally — data too becomes data2, every variable, typos included.
// Why this line: the pun lands on the first read ("data too" -> data2),
// it is a real agent failure mode (literal instruction-following), and it
// dodges the saturated angles in the field — the grep/search-recall jokes,
// the autocomplete jokes, and the "data1 was taken" jokes that fill the
// first 30 entries. Flat agent confidence, no winking, one sentence.
const LINE =
  "I renamed every variable to data2 because the ticket said to rename the data too, and I take instructions literally — including the typos.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
