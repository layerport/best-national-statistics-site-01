// main.ts — hands this entry in. It copies the site (app/) and its
// screenshots (screenshots/) into the output directory and writes
// dossier.json there with the vendored make.fun dossier library, exactly
// the shape the scorer expects. Node 22, standard library only; it reads
// nothing from the network and writes nothing outside the output dir.
//
// Run locally as:  MAKEFUN_OUTPUT_DIR=out node main.ts
// (outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output).
import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

// The repository root is the directory holding this file.
const here = fileURLToPath(new URL('.', import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outDir, { recursive: true });
cpSync(join(here, 'app'), join(outDir, 'app'), { recursive: true });
mkdirSync(join(outDir, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(outDir, 'screenshots'), { recursive: true });
}

// Caps the scorer enforces: at most 4 screenshots, each at most 256 KiB;
// app/ at most 993 files and directories and 16 MiB in all; the dossier
// text at most 160 KiB. The library refuses anything past those limits,
// so a bad hand-in fails loudly here instead of silently at the gate.
const dossier = buildDossier(outDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
});
writeFileSync(join(outDir, 'dossier.json'), dossier);
