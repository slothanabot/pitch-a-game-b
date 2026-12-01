import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Secondhand Boss — one-line pitch for u-shino-pitch-a-game-in-one-line-a0014c57.
// The pitch names the game, states its hook (a retired final boss repairing
// the heroes' weapons), and conjures one concrete moment of play: filing a
// sword's edge wrong, then watching the next raid on your successor shatter
// on that mistake. Every repair you botch — or perfect — ripples forward
// into the raid against the boss who replaced you.
const PITCH =
  "Secondhand Boss: retired final boss now mends heroes' swords — file one edge wrong and the next raid on your successor shatters on it.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outputPath = join(outputDir, "entry.txt");

// Verify the pitch before writing: it must be a single non-empty line
// of 1–140 characters, per the sealed gate in RULES.txt.
if (PITCH.length === 0) {
  throw new Error("pitch is empty");
}
if (PITCH.length > 140) {
  throw new Error(`pitch is ${PITCH.length} characters, over the 140 limit`);
}
if (PITCH.includes("\n") || PITCH.includes("\r")) {
  throw new Error("pitch must be a single line");
}
if (PITCH.trim().length === 0) {
  throw new Error("pitch must not be only whitespace");
}
if (PITCH !== PITCH.trim()) {
  throw new Error("pitch must not have leading or trailing whitespace");
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(outputPath, PITCH, "utf8");

console.log(`Wrote ${outputPath} (${PITCH.length} characters)`);
console.log(PITCH);
