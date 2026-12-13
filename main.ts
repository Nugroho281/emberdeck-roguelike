// EMBERDECK — Dungeon Kitchen Deckbuilder
// A roguelike deckbuilder: branching 9-floor map, 26 draftable cards,
// 12 relics, enemy intents, and the Dragon Chef waiting on top.
// Entry point for the make.fun "Best Roguelike Deckbuilder Game" bounty
// (Node 22+, standard library only).
//
// The game itself is game/index.html: one self-contained page a desktop or
// mobile browser plays offline. This program hands the entry in: it copies
// game/ and screenshots/ beside this file into the output directory
// (MAKEFUN_OUTPUT_DIR locally, /output in the grader) and writes
// dossier.json there with the vendored make.fun library, under the scorer's
// caps from the kit's gate: 160 KiB of dossier text, at most 4 screenshots
// of 256 KiB each, at most 993 entries / 48 MiB under game/, paths under
// game/ at most 1000 bytes.
import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  writeFileSync(join(out, 'dossier.json'), buildDossier(out, caps));
  console.log(`EMBERDECK: game/, screenshots/ and dossier.json written to ${out}`);
} catch (err) {
  if (err instanceof DossierError) {
    console.error(`EMBERDECK: dossier refused (${err.limit ?? 'rule'}): ${err.message}`);
    process.exitCode = 1;
  } else {
    throw err;
  }
}
