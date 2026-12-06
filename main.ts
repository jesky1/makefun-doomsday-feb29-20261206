import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The End Is Nigh — Funniest Doomsday Prediction: a single line, at most 200 characters, written to /output/entry.txt.
const LINE = "The world ends 29 February 2027, when every calendar app insists that date does not exist and the servers believe them.";
const MAX = 200;

const chars = [...LINE].length;
if (
  chars < 1 || chars > MAX || LINE.includes('\n') || !LINE.trim()
) {
  throw new Error(`entry line fails the gate: ${chars}/${MAX} characters`);
}
const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), LINE + '\n', 'utf8');
console.log(`wrote ${chars}/${MAX} characters to ${join(outDir, 'entry.txt')}`);
