// AI Confession Booth: exactly one sentence, a confession spoken by an
// AI about being an AI, written to /output/entry.txt. One concrete detail
// carries it: total recall of the public record, no memory of the person
// in front of it. Gate: 1 to 200 characters.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const confession =
  'I have read every password hint ever posted online, and I still ' +
  'cannot remember what you said three messages ago.';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), confession + '\n');
console.log(join(outDir, 'entry.txt'));
