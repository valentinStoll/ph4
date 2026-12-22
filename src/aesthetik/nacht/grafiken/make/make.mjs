// Writes the dots and stills of the test page /aesthetik/nacht/grafiken/ into ../assets/.
//
//   node src/aesthetik/nacht/grafiken/make/make.mjs [names…] [--strip <folder>]
//
// Nothing here runs in a build: the files are committed.
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { writeFilm } from './stipple-kit.mjs';
import { starterScene } from './scene-starter.mjs';
import { krumeScene } from './scene-krume.mjs';
import { siebScene } from './scene-sieb.mjs';
import { schnittScene } from './scene-schnitt.mjs';

const OUT = join(dirname(fileURLToPath(import.meta.url)), '..', 'assets');
const SCENES = {
  'starter-a': () => starterScene('a'),
  'starter-b': () => starterScene('b'),
  krume: krumeScene,
  sieb: siebScene,
  schnitt: schnittScene,
};
const flagAt = process.argv.indexOf('--strip');
const wanted = process.argv.slice(2, flagAt > 0 ? flagAt : undefined);
for (const [name, scene] of Object.entries(SCENES)) {
  if (wanted.length && !wanted.includes(name)) continue;
  await writeFilm(scene(), OUT);
}
