// One Emoji for Your Wallet Today — make.fun entry (Node 22, standard library only).
// The whole entry is exactly one emoji: the melting face 🫠 (U+1FAE0).
// Why this one: a wallet that has been in the sun too long does not crash
// dramatically — it just liquefies. Every trader knows that slow melt:
// still smiling on the surface, already a puddle underneath. It is
// funnier and more painfully accurate than a plain chart-down or money
// flying away, and it needs no explanation.
// 🫠 is a single Unicode code point (U+1FAE0): no variation selector,
// no ZWJ sequence, no skin-tone modifier — exactly one emoji, nothing else.
// This program writes that one emoji, and nothing else, to /output/entry.txt.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const emoji = '\u{1FAE0}';

mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), emoji, 'utf8');
