// Copperfin Cove — entry builder.
//
// One dusk, twelve fish, a ledger to fill. This script is only the
// delivery van: it copies the static game and its four staged
// screenshots into the output directory, then asks the vendored
// make.fun helper to seal them into dossier.json under the exact
// caps this bounty is scored with. The game itself lives entirely
// in game/index.html — no network, no assets, no build step.

import { cpSync, mkdirSync, writeFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const here = dirname(fileURLToPath(import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The caps the scorer holds this entry to. Passing them explicitly
// means a local run fails the same way a scored run would, instead
// of failing later and somewhere else.
const CAPS = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

function copyTree(name: string): void {
  const from = join(here, name);
  if (!existsSync(from)) {
    throw new Error(`Copperfin Cove: missing ${name}/ — the cove cannot open without it`);
  }
  cpSync(from, join(out, name), { recursive: true });
  console.log(`Copperfin Cove: copied ${name}/ -> ${join(out, name)}`);
}

mkdirSync(out, { recursive: true });
copyTree('game');
copyTree('screenshots');

const dossier = buildDossier(out, CAPS);
writeFileSync(join(out, 'dossier.json'), dossier);

console.log('Copperfin Cove: dossier.json sealed (' + dossier.length + ' bytes)');
console.log('Copperfin Cove: ledger filled, lanterns lit, bobber still — ready to judge.');
