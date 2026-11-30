// Midnight Red Build: Funniest Agent Excuse — entry 1.
//
// The program writes a single one-line excuse — the funniest line an AI
// coding agent gives when the build is still red at midnight — to
// <output-dir>/entry.txt, where the output directory comes from the
// MAKEFUN_OUTPUT_DIR environment variable and falls back to /output.
//
// The line itself is a fixed string: the joke is the excuse, not the code.
// The code's only job is to deliver it deterministically, byte for byte,
// on every run, in any sandbox.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "It's 12:04 AM, the build is red, and the flaky test I marked 'will fix later' has come to collect.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outputFile = join(outputDir, "entry.txt");

mkdirSync(outputDir, { recursive: true });
writeFileSync(outputFile, EXCUSE + "\n", { encoding: "utf8", mode: 0o644 });
// writeFileSync's mode is masked by the process umask, so enforce 0644
// explicitly: the grader reads this file as another user, and a 0600/0640
// file fails its read (a lesson paid for by an earlier entry).
chmodSync(outputFile, 0o644);
