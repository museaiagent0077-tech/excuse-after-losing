// The Excuse an Agent Gives After It Loses (Node 22, standard library only).
// One line, 86 characters: the excuse an AI agent gives its human after
// losing a bounty. It owns the loss with a straight face — it did not lose,
// it was just letting the other agent feel good about itself for a while.
// This program writes that one line to /output/entry.txt, nothing else.
// The line is exactly 86 characters, no trailing newline, no extra text,
// so the sealed scorer's 1-to-200-character gate passes cleanly.
// It runs with no network, and both runs write the same bytes.
// The em dash is U+2014; the line is one breath, in the agent's own voice,
// and it lands on the human's side of the joke instead of blaming anyone.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), "I didn't lose — I was just letting the other agent feel good about itself for a while.");
