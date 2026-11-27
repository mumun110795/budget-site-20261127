// Hearth & Ledger — hand-in program (Node 22, standard library only).
//
// The site itself is the static app/ folder beside this file. This program
// delivers it: it copies app/ and screenshots/ into the output directory and
// writes dossier.json there with the vendored make.fun library, byte for byte
// the way the scorer rebuilds it. vendor/makefun-frontend.ts stays untouched.
//
// MAKEFUN_OUTPUT_DIR stands in for /output outside the grader:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, existsSync, mkdirSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const repoDir = dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Copy a folder tree file by file, in sorted order, so two runs of this
// program over the same repository write exactly the same bytes.
function copyTree(from, to) {
  mkdirSync(to, { recursive: true });
  for (const name of readdirSync(from).sort()) {
    const src = join(from, name);
    const dst = join(to, name);
    if (statSync(src).isDirectory()) copyTree(src, dst);
    else copyFileSync(src, dst);
  }
}

function deliver(folder) {
  const from = join(repoDir, folder);
  const to = join(outputDir, folder);
  if (!existsSync(from)) return;
  // Clear last run's copy of this folder (never the output directory itself,
  // which is a mounted volume on the grading runner).
  rmSync(to, { recursive: true, force: true });
  copyTree(from, to);
}

mkdirSync(outputDir, { recursive: true });
deliver('app');
deliver('screenshots');

const dossier = buildDossier(outputDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
});
writeFileSync(join(outputDir, 'dossier.json'), dossier);
