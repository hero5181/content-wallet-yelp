// One-line Yelp review from a worn-out wallet — writes /output/entry.txt.
// Node 22, standard library only. Local check: MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const entry = `★☆☆☆☆ He calls me "empty" like it's my fault, then spends my last $14 on gas-station sushi and a lottery ticket. I have seen things. Mostly receipts he swore he'd expense.`;

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), entry + '\n');
console.log('entry.txt written:', [...entry].length, 'chars (cap 199)');
