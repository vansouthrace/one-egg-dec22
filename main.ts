import { mkdirSync, writeFileSync } from 'node:fs';

// Plain text under the 180-character cap, one technique only: the whipped
// cloud egg, finished with flaky salt and lemon zest.
const entry =
  'Separate it: whip the white to soft peaks, fold the yolk back in, pan-steam the cloud, and finish with flaky salt and lemon zest.';

function writeEntry(): void {
  try {
    mkdirSync('/output', { recursive: true });
    writeFileSync('/output/entry.txt', entry + '\n');
  } catch {
    mkdirSync('./output', { recursive: true });
    writeFileSync('./output/entry.txt', entry + '\n');
  }
}

writeEntry();
