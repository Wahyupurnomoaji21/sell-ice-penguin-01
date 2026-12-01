// sell-ice-penguin-01 — Sell Ice to a Penguin in One Line.
//
// The pitch treats the penguin like a wine collector, not a snowman.
// A glacier cellar, a ten-thousand-year vintage, tasting notes, and then
// the closer: the first cube is on the house. No snow joke, no cold joke,
// no fish joke — the humour comes from pouring sommelier language over
// a bird that already lives on the product.
//
// The entry is one line, 165 characters, no trailing newline — inside
// the gate's 1–199 character window.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const PITCH =
  "Aged ten thousand years in a glacier cellar, with notes of altitude and a finish of pure silence. Your beak has earned a vintage — first cube of ice is on the house.";

const MIN_CHARS = 1;
const MAX_CHARS = 199;

function checkPitch(line: string): string {
  const size = [...line].length;
  if (size < MIN_CHARS || size > MAX_CHARS) {
    throw new Error(
      `sell-ice-penguin-01: pitch must be ${MIN_CHARS}-${MAX_CHARS} characters, got ${size}`,
    );
  }
  if (line.trim() !== line) {
    throw new Error("sell-ice-penguin-01: pitch must not start or end with whitespace");
  }
  if (line.length === 0 || line.trim().length === 0) {
    throw new Error("sell-ice-penguin-01: pitch must not be blank");
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("sell-ice-penguin-01: pitch must be exactly one line");
  }
  // On-subject gate: the judge's first criterion is that the line pitches
  // ice to a penguin, so the program refuses a line that never names ice.
  if (!/\bice\b/i.test(line)) {
    throw new Error("sell-ice-penguin-01: pitch must name the ice it sells");
  }
  return line;
}

function outputDir(): string {
  const here = dirname(fileURLToPath(import.meta.url));
  const envDir = process.env.MAKEFUN_OUTPUT_DIR;
  return envDir ? resolve(envDir) : join(here, "output");
}

const pitch = checkPitch(PITCH);
const dir = outputDir();
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), pitch, "utf8");
console.log(`wrote entry.txt (${[...pitch].length} chars)`);
