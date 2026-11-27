// Dompet Santoso — hand-in program for the make.fun household budget bounty.
//
// It copies the site (app/) and its screenshots (screenshots/) into the
// output directory and writes dossier.json with the kit's buildDossier, the
// same way the starter does. It writes ONLY to $MAKEFUN_OUTPUT_DIR (or
// /output in the grader): nothing is ever written to the working directory
// or any relative path, because the grader mounts the repository read-only.
// Run it twice from different working directories and the bytes are identical.

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'app'), join(out, 'app'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

writeFileSync(
  join(out, 'dossier.json'),
  buildDossier(out, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);
