import { cp, mkdir, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const here = dirname(fileURLToPath(import.meta.url));
const output = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? '/output');
const caps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

await mkdir(output, { recursive: true });
await cp(resolve(here, 'game'), resolve(output, 'game'), { recursive: true, force: true });
await cp(resolve(here, 'screenshots'), resolve(output, 'screenshots'), { recursive: true, force: true });
await writeFile(resolve(output, 'dossier.json'), buildDossier(output, caps));
console.log(`REDLINE DELVER hand-in written to ${output}`);
