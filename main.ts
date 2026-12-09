import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Three candidate debugging rules considered:
// 1. Shrink before you fix: cut the repro from 200 lines to 12, delete
//    until it stops failing; the last block removed is the culprit.
// 2. Works here, fails there? Print the input, env, and version the code
//    actually loaded - not the file you edited. Intended is not running.
// 3. Change one thing, rerun the failing case: fix two suspects at once
//    and a pass teaches you nothing; the other bug still ships.
//
// Chosen: candidate 2. It names a real same-day trap (stale config, env,
// or build silently running instead of the code you think you deployed),
// gives one concrete move (print three loaded values at the failure
// point), and closes with paired receipt numbers plus a verdict that is
// easy to recall mid-debug: intended is not running.

const rule =
  "Works here, fails there? Print the input, env, and version the code actually loaded - not the file you edited. Intended is not running: 3 prints beat 3 hours guessing.";

// Guard the contest limit so an over-long edit fails loudly instead of
// silently submitting an entry the judge would reject for length.
if (rule.length > 200 || rule.includes("\n")) {
  throw new Error(`rule must be one line of at most 200 chars, got ${rule.length}`);
}

const outputDir = "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), rule + "\n", "utf8");

console.log(rule);
console.log(`${rule.length} chars`);
