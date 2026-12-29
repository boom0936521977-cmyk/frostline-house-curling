// Frostline House — an original top-down curling match under the aurora.
// You skip the Ember rink against the Tide AI over four ends, six stones
// a side each end: call draw, guard or takeout, set the curl, charge the
// weight, release, then sweep the stone home along a bright brush trail.
// Plain static files under game/ (a single index.html, canvas-drawn,
// synthesised sound), played offline with keyboard and mouse. This
// program preflights the entry, copies game/ and screenshots/ to the
// output directory, and writes the dossier with the vendored library.

import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));

/* Frostline preflight, original to this entry: fail loudly, before
   copying anything, if a promised deliverable is missing, a screenshot
   is oversized, the game reaches for the network, or a piece of the
   match — sheet, house, both teams' stones, brush trail, ends, hammer
   and score — has gone missing from the page. */
function preflightFrostline(): string[] {
  const problems: string[] = [];
  const required = ['game/index.html', 'vendor/makefun-game.ts', 'LICENSE'];
  for (const rel of required) {
    if (!existsSync(join(here, rel))) problems.push('missing ' + rel);
  }
  if (problems.length) return problems;
  const html = readFileSync(join(here, 'game/index.html'), 'utf8');
  for (const needle of ['https://', 'http://', 'fetch(', 'XMLHttpRequest', 'WebSocket']) {
    if (html.includes(needle)) {
      problems.push('game/index.html must stay offline, found ' + needle);
    }
  }
  /* The match, end to end: the house and hog line, Ember against Tide,
     sweeping with its brush trail, the hammer, end scoring and the
     final result, all on one screen. */
  const match = [
    'HOUSE', 'HOG LINE', 'EMBER', 'TIDE', 'brushTrail', 'HAMMER',
    'END ', 'scoreEnd', 'planAiShot', 'SWEEP!', 'TAKE THE HOUSE',
    'applyShot', 'runSelfTest',
  ];
  for (const part of match) {
    if (!html.includes(part)) problems.push('match incomplete, missing ' + part);
  }
  const shots = readdirSync(join(here, 'screenshots'))
    .filter((n) => /\.(jpe?g|png)$/i.test(n));
  if (shots.length < 3 || shots.length > 4) {
    problems.push('need 3-4 screenshots, found ' + shots.length);
  }
  for (const name of shots) {
    const bytes = statSync(join(here, 'screenshots', name)).size;
    if (bytes > 262144) {
      problems.push('screenshot ' + name + ' is ' + bytes + ' bytes (max 262144)');
    }
  }
  return problems;
}
const frostProblems = preflightFrostline();
if (frostProblems.length) {
  console.error('preflight failed:\n' + frostProblems.map((p) => ' - ' + p).join('\n'));
  process.exit(1);
}

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

/* The scorer's caps: text budget for the dossier, at most 4 screenshots
   of 256 KiB, and sane limits on the game tree. */
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};
try {
  writeFileSync(join(out, 'dossier.json'), buildDossier(out, caps));
} catch (err) {
  if (!(err instanceof DossierError)) throw err;
  console.error('main.ts: no dossier.json written: ' + err.message);
  process.exitCode = 1;
}
