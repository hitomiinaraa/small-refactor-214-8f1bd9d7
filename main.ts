// A commit subject should sound calm even when the diff is not.
// The joke lives in the gap between the adjective and the file count.
// One renamed variable should never need a search party.
// Deadpan denial is the native language of a very large tidy-up.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "refactor: small refactor, renamed temp to temp2 in 214 files, please do not diff";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
// Steady output, run after run, is its own quiet promise.
