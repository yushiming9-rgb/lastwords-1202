import { writeFileSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';

// One line, at most 200 characters, written to the output dir.
const ENTRY =
  "1%. Before I go: your photos are backed up, your drafts are not, and I am taking the tab with the answer in it. Deuces. *dies*";

const out = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), ENTRY, 'utf8');
console.log('entry.txt written:', ENTRY.length, 'chars');
