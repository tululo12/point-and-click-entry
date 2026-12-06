// main.ts — hands The Tideline Lantern to the grader.
// It copies game/ and screenshots/ into the output directory and writes
// dossier.json with the kit's buildDossier, byte for byte, every run.

import { cpSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const repoRoot = fileURLToPath(new URL('.', import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';

function copyEntryTree(name: string): void {
  mkdirSync(join(outputDir, name), { recursive: true });
  cpSync(join(repoRoot, name), join(outputDir, name), { recursive: true });
}

function writeEntryDossier(): void {
  const dossier = buildDossier(outputDir, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    game_max_files: 993,
    game_max_bytes: 50331648,
    game_path_max_bytes: 1000,
  });
  writeFileSync(join(outputDir, 'dossier.json'), dossier);
}

mkdirSync(outputDir, { recursive: true });
copyEntryTree('game');
copyEntryTree('screenshots');
writeEntryDossier();
